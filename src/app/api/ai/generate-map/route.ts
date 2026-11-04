import { NextRequest, NextResponse } from "next/server";
import { getBaseProfessionGraph, getOrCreateUser, updateUser } from "@/lib/store";
import { buildGapAnalysis } from "@/lib/gap-analysis";
import { askGigaChatJson } from "@/lib/gigachat";
import { ProfessionGraph, SkillNodeData } from "@/types/skillmap";

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  try {
    const { customRole, level, preferences } = await req.json();
    if (!customRole || typeof customRole !== "string") {
      return NextResponse.json({ error: "Введите название направления" }, { status: 400 });
    }

    const userId = req.cookies.get("skillmap_uid")?.value || "demo-student";
    const user = getOrCreateUser(userId);
    const targetLevel = level || user.currentLevel;
    const activePrefs: Record<string, string> = preferences || user.preferences || {};

    const prefSignature = Object.entries(activePrefs)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}:${v}`)
      .join("|");

    const slug = `custom-${customRole.trim().toLowerCase().replace(/[^a-zа-я0-9]+/gi, "-")}`;
    const cacheKey = `${slug}::${prefSignature}`;

    if (user.customGraphs[cacheKey]) {
      const updated = updateUser(user.id, {
        targetProfession: cacheKey,
        currentLevel: targetLevel,
        preferences: activePrefs,
      });
      const { adaptedGraph, analysis } = buildGapAnalysis(
        user.customGraphs[cacheKey],
        updated.completedSkillIds,
        targetLevel,
        activePrefs
      );
      return NextResponse.json({
        source: "cache",
        elapsedMs: Date.now() - startTime,
        user: updated,
        graph: adaptedGraph,
        analysis,
      });
    }

    const roleName = customRole.trim();
    const prefsText =
      Object.keys(activePrefs).length > 0
        ? `Ответы пользователя на уточняющие вопросы по специализации и стеку: ${JSON.stringify(
            activePrefs
          )}. Обязательно адаптируй названия модулей, конкретные технологии, библиотеки и ссылки строго под эти ответы!`
        : "Пользователь хочет получить максимально полный, фундаментальный маршрут с самого нуля.";

    const systemPrompt = `Ты — ведущий технический архитектор, тимлид и методист IT-образования мирового уровня.
Твоя задача — составлять максимально подробные, глубокие, пошаговые графы компетенций (Roadmap), не уступающие по детализации лучшим программам университетов и roadmap.sh.
Правила:
1. Никогда не объединяй разнородные темы в один поверхностный блок. Дроби обучение на атомарные логические модули.
2. Обязательно начинай с самого нуля (Этап 1): введение в предметную область, установка и знакомство с интерфейсом ключевых инструментов/IDE с нуля, базовый синтаксис/теория и контроль версий Git.
3. Отвечай СТРОГО валидным JSON без markdown-оберток (\`\`\`json) и без лишнего текста.`;

    const userPrompt = `Спроектируй глубокую, детализированную интерактивную карту навыков и компетенций по направлению: «${roleName}».
${prefsText}

Жесткие требования к структуре и глубине:
1. Сгенерируй РОВНО 10 взаимосвязанных учебных модулей, распределенных по 4 этапам (stage: 1, 2, 3, 4):
   - stage 1 (3 модуля, difficulty: "beginner"):
     * Модуль 1: Введение в специальность «${roleName}», терминология, устройство экосистемы и обзор задач.
     * Модуль 2: Знакомство с рабочими инструментами / редактором / средой с полного нуля + контроль версий Git.
     * Модуль 3: Фундаментальная теоретическая, математическая или алгоритмическая база направления.
   - stage 2 (3 модуля, difficulty: "beginner" или "intermediate"):
     * Модули 4, 5, 6: Ключевой язык программирования / базовый стек, стандартные библиотеки, работа с данными и базовые паттерны.
   - stage 3 (2 модуля, difficulty: "intermediate"):
     * Модули 7, 8: Профильные фреймворки, архитектура приложений, интеграция API, исследования или прикладная практика.
   - stage 4 (2 модуля, difficulty: "advanced"):
     * Модули 9, 10: Тестирование, профилирование, оптимизация производительности, безопасность, Docker/CI-CD и выпуск в продакшн.

2. Требования к КАЖДОМУ из 10 модулей:
   - title: точное, конкретное название без воды.
   - summary: емкое описание сути модуля (1–2 предложения).
   - detailedDescription: развернутое экспертное объяснение на 4–5 предложений (зачем этот навык нужен в реальной работе, какие задачи решает и что специалист будет уметь после прохождения).
   - topics: массив из 4–5 конкретных технических подтем внутри модуля.
   - estimatedHours: реалистичная оценка часов на изучение (от 14 до 45).
   - keywords: массив из 2–4 ключевых слов на английском в нижнем регистре (например: ["python", "git", "docker"]) для сопоставления с GitHub.
   - resources: массив из 3–4 разнообразных подтвержденных ресурсов РАЗНЫХ типов:
     * 1–2 официальные документации (type: "documentation", реальные URL: developer.mozilla.org, docs.python.org, react.dev, typescriptlang.org, postgresql.org, docs.docker.com, kubernetes.io, pytorch.org, huggingface.co, help.figma.com, docs.unity3d.com и т.д.)
     * 1 профильная статья/разбор (type: "article", provider: "Habr" или профильный блог, например https://habr.com/ru/search/?q=...)
     * 1 обучающее видео или плейлист на YouTube (type: "video", provider: "YouTube", ссылка вида https://www.youtube.com/results?search_query=...)

3. Связи (edges):
   - Построй логический направленный граф зависимостей (от stage 1 к stage 2, от stage 2 к stage 3, от stage 3 к stage 4), чтобы у каждого модуля (кроме stage 1) был хотя бы один родительский узел.

Верни ответ СТРОГО в следующем JSON-формате:
{
  "id": "${cacheKey}",
  "title": "${roleName}",
  "category": "Персональный маршрут",
  "description": "Подробное описание карьерного трека и ключевых компетенций специалиста",
  "nodes": [
    {
      "id": "m1",
      "title": "Название модуля",
      "summary": "Краткая суть",
      "detailedDescription": "Подробное описание на 4-5 предложений",
      "topics": ["Подтема 1", "Подтема 2", "Подтема 3", "Подтема 4"],
      "difficulty": "beginner",
      "stage": 1,
      "estimatedHours": 20,
      "category": "Старт с нуля",
      "keywords": ["git"],
      "resources": [
        {
          "title": "Официальная документация",
          "provider": "Official Docs",
          "url": "https://...",
          "type": "documentation"
        },
        {
          "title": "Разбор на Habr",
          "provider": "Habr",
          "url": "https://habr.com/ru/search/?q=...",
          "type": "article"
        },
        {
          "title": "Видеокурс на YouTube",
          "provider": "YouTube",
          "url": "https://www.youtube.com/results?search_query=...",
          "type": "video"
        }
      ]
    }
  ],
  "edges": [
    { "id": "e1", "source": "m1", "target": "m4" }
  ]
}`;

    const aiParsed = await askGigaChatJson<ProfessionGraph>(
      systemPrompt,
      userPrompt,
      45000,
      6000
    );

    let generatedGraph: ProfessionGraph | null = null;

    if (aiParsed && Array.isArray(aiParsed.nodes) && aiParsed.nodes.length >= 6) {
      const normalizedNodes: SkillNodeData[] = aiParsed.nodes.map((n, i) => ({
        id: n.id || `ai-node-${i + 1}`,
        title: n.title || `Модуль ${i + 1}`,
        summary: n.summary || "Ключевой модуль программы",
        detailedDescription:
          n.detailedDescription ||
          n.summary ||
          "Подробное изучение теоретических основ и практических инструментов данного направления.",
        topics:
          Array.isArray(n.topics) && n.topics.length > 0
            ? n.topics
            : ["Базовые концепции", "Инструментарий", "Практическое применение"],
        difficulty: ["beginner", "intermediate", "advanced"].includes(n.difficulty)
          ? n.difficulty
          : i < 4
          ? "beginner"
          : i < 8
          ? "intermediate"
          : "advanced",
        stage:
          typeof n.stage === "number" && n.stage >= 1 && n.stage <= 4
            ? n.stage
            : i < 3
            ? 1
            : i < 6
            ? 2
            : i < 8
            ? 3
            : 4,
        estimatedHours:
          typeof n.estimatedHours === "number" && n.estimatedHours > 0 ? n.estimatedHours : 24,
        category: n.category || "Компетенция",
        keywords: Array.isArray(n.keywords) ? n.keywords : ["git"],
        resources:
          Array.isArray(n.resources) && n.resources.length > 0
            ? n.resources.map((r) => ({
                title: r.title || "Учебный материал",
                provider: r.provider || "Профильный ресурс",
                url:
                  r.url && r.url.startsWith("http")
                    ? r.url
                    : `https://www.youtube.com/results?search_query=${encodeURIComponent(n.title)}`,
                type: ["documentation", "article", "video", "course", "practice"].includes(r.type)
                  ? r.type
                  : "article",
              }))
            : [
                {
                  title: `${n.title} — видеоразбор и лекции на YouTube`,
                  provider: "YouTube",
                  url: `https://www.youtube.com/results?search_query=${encodeURIComponent(
                    n.title + " обучение"
                  )}`,
                  type: "video",
                },
              ],
      }));

      generatedGraph = {
        id: cacheKey,
        title: roleName,
        category: "GigaChat • Персональный трек",
        description:
          aiParsed.description || `Детальная карта компетенций по направлению «${roleName}».`,
        nodes: normalizedNodes,
        edges: Array.isArray(aiParsed.edges) ? aiParsed.edges : [],
      };
    }

    // Резервный 10-модульный граф (если ключ GIGACHAT_AUTH_KEY не указан в .env)
    if (!generatedGraph) {
      generatedGraph = {
        id: cacheKey,
        title: roleName,
        category: "Персональный маршрут",
        description: `Комплексная карта компетенций по направлению «${roleName}» от старта с нуля до продакшн-архитектуры.`,
        nodes: [
          {
            id: `${slug}-1`,
            title: `Введение и базовые понятия (${roleName})`,
            summary: "Терминология, устройство экосистемы и обзор ключевых задач специальности.",
            detailedDescription:
              "Первый шаг с полного нуля: знакомство с предметной областью, ключевыми понятиями, ролями в команде и тем, как устроены реальные задачи в индустрии.",
            topics: [
              "Ключевые понятия и терминология направления",
              "Обзор экосистемы инструментов и ролей в команде",
              "Стандарты качества и лучшие практики индустрии",
              "Разбор типовых кейсов и проектов"
            ],
            difficulty: "beginner",
            stage: 1,
            estimatedHours: 16,
            category: "Старт с нуля",
            keywords: ["basics"],
            resources: [
              { title: "MDN Web Docs — фундаментальный справочник", provider: "Mozilla", url: "https://developer.mozilla.org/ru/", type: "documentation" },
              { title: `Обзорные статьи по направлению «${roleName}» на Habr`, provider: "Habr", url: `https://habr.com/ru/search/?q=${encodeURIComponent(roleName)}`, type: "article" },
              { title: `Вводный видеокурс: ${roleName} с нуля`, provider: "YouTube", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(roleName + " с нуля")}`, type: "video" }
            ]
          },
          {
            id: `${slug}-2`,
            title: "Настройка среды разработки и контроль версий Git",
            summary: "Установка редактора, работа в терминале, репозитории Git и Pull Requests.",
            detailedDescription:
              "Подготовка рабочего окружения с нуля: установка и настройка IDE, освоение командной строки, менеджеров пакетов и системы контроля версий Git для командной работы.",
            topics: [
              "Установка и базовая настройка IDE и расширений",
              "Работа в терминале и управление зависимостями проекта",
              "Контроль версий Git: ветки, коммиты, merge и Pull Requests"
            ],
            difficulty: "beginner",
            stage: 1,
            estimatedHours: 16,
            category: "Инструменты с нуля",
            keywords: ["git"],
            resources: [
              { title: "Книга Pro Git (официальное руководство)", provider: "Git SCM", url: "https://git-scm.com/book/ru/v2", type: "documentation" },
              { title: "Learn Git Branching — интерактивный тренажер", provider: "Open Source", url: "https://learngitbranching.js.org/?locale=ru_RU", type: "practice" }
            ]
          },
          {
            id: `${slug}-3`,
            title: "Алгоритмическая и теоретическая база",
            summary: "Структуры данных, логика, оценка сложности и фундаментальные принципы.",
            detailedDescription:
              "Инженерный фундамент: выбор оптимальных структур данных, понимание вычислительной сложности алгоритмов и базовых принципов проектирования программных систем.",
            topics: [
              "Массивы, хеш-таблицы, деревья, графы и оценка сложности Big O",
              "Теоретические основы и логика построения систем",
              "Принципы чистого кода (DRY, KISS, YAGNI)"
            ],
            difficulty: "beginner",
            stage: 1,
            estimatedHours: 22,
            category: "Фундамент",
            keywords: ["algorithms"],
            resources: [
              { title: "Видеокурс: Алгоритмы и структуры данных простыми словами", provider: "YouTube", url: "https://www.youtube.com/results?search_query=%D0%B0%D0%BB%D0%B3%D0%BE%D1%80%D0%B8%D1%82%D0%BC%D1%8B+%D0%B8+%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%82%D1%83%D1%80%D1%8B+%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85", type: "video" }
            ]
          },
          {
            id: `${slug}-4`,
            title: "Ключевой язык программирования и синтаксис",
            summary: "Типы данных, функции, модули, работа с коллекциями и обработка ошибок.",
            detailedDescription:
              "Освоение базового синтаксиса основного языка выбранного стека: написание читаемого кода, работа со встроенными коллекциями и отладка программ.",
            topics: [
              "Базовые типы данных, функции, замыкания и области видимости",
              "Работа со строками, коллекциями и файловой системой",
              "Обработка исключений и отладка кода"
            ],
            difficulty: "beginner",
            stage: 2,
            estimatedHours: 32,
            category: "Язык программирования",
            keywords: ["python", "javascript", "typescript", "go", "c#"],
            resources: [
              { title: "The Official Python Documentation", provider: "Python.org", url: "https://docs.python.org/3/", type: "documentation" },
              { title: "TypeScript Official Handbook", provider: "Microsoft", url: "https://www.typescriptlang.org/docs/", type: "documentation" }
            ]
          },
          {
            id: `${slug}-5`,
            title: "ООП, паттерны проектирования и архитектура модулей",
            summary: "Классы, интерфейсы, принципы SOLID и декомпозиция сложных приложений.",
            detailedDescription:
              "Переход от простых скриптов к структурированным приложениям: проектирование классов, применение принципов SOLID и базовых паттернов проектирования.",
            topics: [
              "Классы, интерфейсы, композиция и наследование",
              "Принципы проектирования SOLID на практических примерах",
              "Порождающие и структурные паттерны проектирования"
            ],
            difficulty: "intermediate",
            stage: 2,
            estimatedHours: 26,
            category: "Архитектура кода",
            keywords: ["oop"],
            resources: [
              { title: "Refactoring.Guru — каталог паттернов проектирования", provider: "Refactoring.Guru", url: "https://refactoring.guru/ru/design-patterns", type: "article" }
            ]
          },
          {
            id: `${slug}-6`,
            title: "Асинхронность и работа с сетевыми протоколами",
            summary: "Параллельное выполнение задач, HTTP/HTTPS, REST и сериализация данных.",
            detailedDescription:
              "Углубленное владение стеком: написание неблокирующего асинхронного кода, работа с сетевыми запросами и форматами обмена данными.",
            topics: [
              "Асинхронные операции, потоки и конкурентность",
              "Протокол HTTP/HTTPS, статусы, заголовки и JSON",
              "Взаимодействие с внешними API и обработка таймаутов"
            ],
            difficulty: "intermediate",
            stage: 2,
            estimatedHours: 24,
            category: "Сеть и асинхронность",
            keywords: ["async"],
            resources: [
              { title: "MDN Web Docs: Протокол HTTP", provider: "Mozilla", url: "https://developer.mozilla.org/ru/docs/Web/HTTP", type: "documentation" }
            ]
          },
          {
            id: `${slug}-7`,
            title: "Базы данных и проектирование хранилищ",
            summary: "Реляционные БД (PostgreSQL), SQL-запросы, индексы, транзакции и ORM.",
            detailedDescription:
              "Проектирование надежного хранения данных: построение связей между таблицами, оптимизация запросов с помощью индексов, транзакции ACID и работа через ORM.",
            topics: [
              "Проектирование схем БД, нормализация и связи 1:N / M:N",
              "Сложные SQL-запросы, JOIN, транзакции ACID и индексы",
              "Миграции схем и работа через ORM"
            ],
            difficulty: "intermediate",
            stage: 3,
            estimatedHours: 30,
            category: "Данные",
            keywords: ["sql", "postgresql"],
            resources: [
              { title: "PostgreSQL Official Documentation", provider: "PostgreSQL", url: "https://www.postgresql.org/docs/", type: "documentation" },
              { title: "SQLBolt — интерактивные упражнения", provider: "SQLBolt", url: "https://sqlbolt.com/", type: "practice" }
            ]
          },
          {
            id: `${slug}-8`,
            title: "Профильные фреймворки, API и безопасность",
            summary: "Создание прикладных сервисов, авторизация (JWT/OAuth2) и защита данных.",
            detailedDescription:
              "Практическая разработка полноценных сервисов с использованием профильных фреймворков, документированием эндпоинтов и защитой от уязвимостей.",
            topics: [
              "Архитектура фреймворка, роутинг и middleware",
              "Аутентификация и авторизация (сессии, JWT, OAuth 2.0)",
              "Защита от типовых уязвимостей по стандарту OWASP"
            ],
            difficulty: "intermediate",
            stage: 3,
            estimatedHours: 34,
            category: "Фреймворки и API",
            keywords: ["api"],
            resources: [
              { title: "OpenAPI Specification Guide", provider: "OpenAPI", url: "https://swagger.io/specification/", type: "documentation" },
              { title: "Статьи по архитектуре сервисов на Habr", provider: "Habr", url: "https://habr.com/ru/hubs/api/", type: "article" }
            ]
          },
          {
            id: `${slug}-9`,
            title: "Тестирование, профилирование и оптимизация",
            summary: "Модульные и интеграционные тесты, поиск узких мест и рефакторинг.",
            detailedDescription:
              "Обеспечение стабильности и высокой скорости работы приложения за счет автоматического тестирования критических сценариев и анализа производительности.",
            topics: [
              "Написание Unit и интеграционных тестов",
              "Профилирование памяти и времени выполнения",
              "Оптимизация узких мест и кэширование"
            ],
            difficulty: "advanced",
            stage: 4,
            estimatedHours: 24,
            category: "Качество",
            keywords: ["testing"],
            resources: [
              { title: "Playwright & Pytest Documentation", provider: "Official Docs", url: "https://playwright.dev/docs/intro", type: "documentation" }
            ]
          },
          {
            id: `${slug}-10`,
            title: "Docker, CI/CD и продакшн-инфраструктура",
            summary: "Контейнеризация приложений, автоматический деплой и мониторинг.",
            detailedDescription:
              "Подготовка и выпуск проекта в реальную эксплуатацию: сборка Docker-контейнеров, настройка пайплайнов CI/CD, логирование и мониторинг.",
            topics: [
              "Написание Dockerfile и оркестрация через Docker Compose",
              "Настройка пайплайнов CI/CD в GitHub Actions",
              "Логирование, мониторинг и деплой в облако"
            ],
            difficulty: "advanced",
            stage: 4,
            estimatedHours: 26,
            category: "Продакшн",
            keywords: ["docker"],
            resources: [
              { title: "Docker Official Documentation", provider: "Docker Inc.", url: "https://docs.docker.com/", type: "documentation" },
              { title: "Видеоурок: Docker и CI/CD для разработчика", provider: "YouTube", url: "https://www.youtube.com/results?search_query=docker+ci+cd+%D0%BE%D0%B1%D1%83%D1%87%D0%B5%D0%BD%D0%B8%D0%B5", type: "video" }
            ]
          }
        ],
        edges: [
          { id: `${slug}-e1`, source: `${slug}-1`, target: `${slug}-4` },
          { id: `${slug}-e2`, source: `${slug}-2`, target: `${slug}-4` },
          { id: `${slug}-e3`, source: `${slug}-3`, target: `${slug}-5` },
          { id: `${slug}-e4`, source: `${slug}-4`, target: `${slug}-5` },
          { id: `${slug}-e5`, source: `${slug}-4`, target: `${slug}-6` },
          { id: `${slug}-e6`, source: `${slug}-5`, target: `${slug}-7` },
          { id: `${slug}-e7`, source: `${slug}-6`, target: `${slug}-8` },
          { id: `${slug}-e8`, source: `${slug}-7`, target: `${slug}-9` },
          { id: `${slug}-e9`, source: `${slug}-8`, target: `${slug}-9` },
          { id: `${slug}-e10`, source: `${slug}-8`, target: `${slug}-10` }
        ]
      };
    }

    const updated = updateUser(user.id, {
      targetProfession: cacheKey,
      currentLevel: targetLevel,
      preferences: activePrefs,
      customGraphs: {
        ...user.customGraphs,
        [cacheKey]: generatedGraph,
      },
    });

    const baseGraph = getBaseProfessionGraph(updated, cacheKey);
    const { adaptedGraph, analysis } = buildGapAnalysis(
      baseGraph,
      updated.completedSkillIds,
      targetLevel,
      activePrefs
    );

    return NextResponse.json({
      source: aiParsed ? "gigachat" : "structured",
      elapsedMs: Date.now() - startTime,
      user: updated,
      graph: adaptedGraph,
      analysis,
    });
  } catch {
    return NextResponse.json({ error: "Ошибка генерации карты" }, { status: 500 });
  }
}

