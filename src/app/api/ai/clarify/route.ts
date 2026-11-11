import { NextRequest, NextResponse } from "next/server";
import { askGigaChatJson } from "@/lib/gigachat";
import { ClarifyingQuestion } from "@/types/skillmap";

export async function POST(req: NextRequest) {
  try {
    const { topic } = await req.json();
    if (!topic || typeof topic !== "string") {
      return NextResponse.json({ error: "Укажите тему или профессию" }, { status: 400 });
    }

    const cleanTopic = topic.trim();

    const systemPrompt =
      "Ты ведущий технический методолог и карьерный архитектор в ИТ. Твоя задача — составлять глубокие уточняющие вопросы, чтобы максимально точно персонализировать карту компетенций. Отвечай СТРОГО валидным JSON без markdown.";

    const userPrompt = `Пользователь хочет изучить направление: «${cleanTopic}».
Составь 3–4 точных уточняющих вопроса, чтобы понять:
1) Конкретную специализацию или поднаправление внутри «${cleanTopic}»;
2) Предпочитаемый технологический стек, язык или основной инструмент;
3) Формат практических задач или целевую платформу.

В каждом вопросе сделай 4 конкретных варианта ответа с понятным пояснением, на что этот выбор повлияет.

Верни строго JSON в формате:
{
  "questions": [
    {
      "id": "q_specialization",
      "question": "Текст вопроса?",
      "hint": "Короткое пояснение, на что повлияет этот выбор",
      "allowCustomAnswer": true,
      "customPlaceholder": "Или напишите свой вариант...",
      "options": [
        {
          "id": "opt_1",
          "label": "Название варианта",
          "description": "Краткое пояснение стека или задач"
        }
      ]
    }
  ]
}`;

    const aiData = await askGigaChatJson<{ questions: ClarifyingQuestion[] }>(
      systemPrompt,
      userPrompt,
      25000,
      2600
    );

    if (aiData && Array.isArray(aiData.questions) && aiData.questions.length > 0) {
      const normalized = aiData.questions.map((q, idx) => ({
        ...q,
        id: q.id || `q_${idx + 1}`,
        allowCustomAnswer: true,
        customPlaceholder:
          q.customPlaceholder || "Напишите свой вариант, если нужного нет в списке...",
      }));
      return NextResponse.json({ source: "gigachat", questions: normalized });
    }

    const fallbackQuestions: ClarifyingQuestion[] = [
      {
        id: "q_vector",
        question: `Какой вектор в направлении «${cleanTopic}» вам наиболее интересен?`,
        hint: "Выбор определит ключевые модули и практические проекты в вашей карте.",
        allowCustomAnswer: true,
        customPlaceholder: "Опишите интересующую область своими словами...",
        options: [
          {
            id: "applied_dev",
            label: "Прикладная разработка продуктов и сервисов",
            description: "Создание рабочих решений, интеграция библиотек и инструментов."
          },
          {
            id: "architecture_core",
            label: "Глубокая инженерия, алгоритмы и архитектура",
            description: "Внутреннее устройство систем, оптимизация и проектирование с нуля."
          },
          {
            id: "ai_automation",
            label: "Интеграция ИИ, LLM и автоматизация процессов",
            description: "Использование нейросетей, агентов и современных инструментов."
          },
          {
            id: "fullstack_universal",
            label: "Универсальный профиль (End-to-End)",
            description: "Комплексное освоение от фундамента до запуска готового проекта."
          }
        ]
      },
      {
        id: "q_ecosystem",
        question: "Какая технологическая экосистема или инструмент вам ближе?",
        hint: "Подберем документацию, статьи и видеоуроки под выбранный стек.",
        allowCustomAnswer: true,
        customPlaceholder: "Укажите конкретный язык, фреймворк или инструмент...",
        options: [
          {
            id: "python_eco",
            label: "Python-экосистема",
            description: "Богатый набор библиотек для бэкенда, ИИ, данных и скриптинга."
          },
          {
            id: "js_ts_eco",
            label: "JavaScript / TypeScript",
            description: "Современная веб-разработка, интерфейсы и серверный Node.js."
          },
          {
            id: "system_langs",
            label: "C# / C++ / Go / Rust",
            description: "Строгая типизация, высокая производительность и системный уровень."
          },
          {
            id: "cloud_devops",
            label: "Облачная инфраструктура, Linux и контейнеры",
            description: "Docker, Kubernetes, CI/CD и отказоустойчивые системы."
          }
        ]
      },
      {
        id: "q_goal",
        question: "Какая главная практическая цель на ближайшие 2–3 месяца?",
        hint: "Сформируем итоговые практические задания под вашу задачу.",
        allowCustomAnswer: true,
        customPlaceholder: "Например: дипломный проект, стажировка или свой стартап...",
        options: [
          {
            id: "internship",
            label: "Подготовка к первой стажировке / Junior-позиции",
            description: "Упор на востребованный рынком стек и типовые задачи."
          },
          {
            id: "pet_project",
            label: "Создание сильного пет-проекта в портфолио",
            description: "Пошаговая сборка законченного сервиса от идеи до релиза."
          },
          {
            id: "university_diploma",
            label: "Учебный или дипломный проект",
            description: "Системная теория, архитектура и грамотная техническая база."
          },
          {
            id: "skill_upgrade",
            label: "Систематизация знаний и закрытие пробелов",
            description: "Структурирование разрозненного опыта в единую картину."
          }
        ]
      }
    ];

    return NextResponse.json({ source: "structured", questions: fallbackQuestions });
  } catch {
    return NextResponse.json({ error: "Ошибка формирования вопросов" }, { status: 500 });
  }
}

