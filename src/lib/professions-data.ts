import { ProfessionGraph } from "@/types/skillmap";

export const PROFESSIONS_DATA: ProfessionGraph[] = [
  {
    id: "ux-ui",
    title: "UX/UI-дизайнер",
    category: "Дизайн продуктов",
    description: "Проектирование интуитивных пользовательских сценариев, прототипов и масштабируемых дизайн-систем.",
    clarifyingQuestions: [
      {
        id: "ux_platform",
        question: "Для каких платформ вы хотите проектировать интерфейсы?",
        hint: "Определит набор гайдлайнов (Web адаптив vs iOS/Android) и структуру адаптивных сеток.",
        allowCustomAnswer: true,
        customPlaceholder: "Или впишите свой вариант (например: SaaS-админки, e-commerce, Smart TV)...",
        options: [
          { id: "web_saas", label: "Веб-сервисы и сложные дашборды", description: "Адаптивные сетки, таблицы, фильтры и десктопные сценарии." },
          { id: "mobile_apps", label: "Мобильные приложения (iOS и Android)", description: "Гайдлайны Apple HIG и Material Design, навигация одной рукой." },
          { id: "cross_product", label: "Кроссплатформенные продукты (Web + Mobile)", description: "Единая дизайн-система под все типы экранов." },
          { id: "landing_promo", label: "Промо-сайты, лендинги и дизайн-системы", description: "Выразительная типографика, сетки, анимации и UI-киты." }
        ]
      },
      {
        id: "ux_focus",
        question: "Что для вас в приоритете на старте?",
        hint: "Поможет расставить акценты между визуальной частью (UI) и проектированием логики (UX).",
        allowCustomAnswer: true,
        customPlaceholder: "Или напишите свой акцент...",
        options: [
          { id: "ui_visual", label: "Визуальный дизайн, композиция и Figma", description: "Упор на аккуратный UI, типографику, цвет и компоненты." },
          { id: "ux_logic", label: "UX-аналитика, исследования и прототипы", description: "Интервью с пользователями, CJM, User Flow и тестирование." },
          { id: "full_product", label: "Полный цикл продуктового дизайна (UX + UI)", description: "Сбалансированное освоение исследований, Figma и дизайн-систем." }
        ]
      }
    ],
    nodes: [
      {
        id: "ux-comp-grid",
        title: "Композиция, визуальная иерархия и сетки",
        summary: "Правила близости, модульные сетки (4pt/8pt), акценты и управление вниманием пользователя.",
        detailedDescription: "Первый шаг в дизайне: понимание того, как глаз человека считывает экран. Вы научитесь выстраивать логическую иерархию элементов, использовать модульные сетки и отступы, чтобы интерфейс выглядел аккуратно и не перегружал пользователя.",
        topics: ["Правила близости, контраста, выравнивания и повторения", "Модульные колоночные сетки и система отступов 4pt / 8pt", "Управление вниманием: F-паттерн и Z-паттерн чтения"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 16,
        category: "Визуальная база",
        keywords: ["design"],
        resources: [
          { title: "Material Design 3: Layout & Spacing Guidelines", provider: "Google", url: "https://m3.material.io/foundations/layout/understanding-layout/overview", type: "documentation" },
          { title: "Laws of UX — психологические законы восприятия интерфейсов", provider: "Jon Yablonski", url: "https://lawsofux.com/", type: "article" },
          { title: "Видеоразбор: Как работают сетки и отступы в веб-дизайне", provider: "YouTube", url: "https://www.youtube.com/results?search_query=%D1%81%D0%B5%D1%82%D0%BA%D0%B8+%D0%B8+%D0%BE%D1%82%D1%81%D1%82%D1%83%D0%BF%D1%8B+%D0%B2+ux+ui+%D0%B4%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD%D0%B5", type: "video" }
        ]
      },
      {
        id: "ux-typo-color",
        title: "Типографика и работа с цветом в UI",
        summary: "Подбор шрифтовых пар, масштаб заголовков, цветовые палитры и контрастность WCAG.",
        detailedDescription: "Интерфейс на 80% состоит из текста и управляющих элементов. Модуль учит настраивать читаемую типографическую шкалу, подбирать гармоничные цветовые акценты и проверять доступность контраста.",
        topics: ["Типографическая шкала, интерлиньяж и подбор шрифтов", "Построение цветовой палитры: фоны, поверхности, акценты и статусы", "Проверка доступности контраста текста по стандарту WCAG"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 16,
        category: "Визуальная база",
        keywords: ["typography"],
        resources: [
          { title: "Material Design 3: Typography & Color System", provider: "Google", url: "https://m3.material.io/styles/typography/overview", type: "documentation" },
          { title: "Статья на Habr: Типографика и цвет в интерфейсах", provider: "Habr", url: "https://habr.com/ru/hubs/ui/", type: "article" }
        ]
      },
      {
        id: "ux-figma-start",
        title: "Знакомство с Figma: интерфейс, фреймы и базовые инструменты",
        summary: "Работа с холстом, фреймами, слоями, векторными фигурами, масками и экспортом.",
        detailedDescription: "Модуль специально для тех, кто открывает Figma впервые. Вы с нуля разберетесь в рабочем пространстве редактора, научитесь работать со слоями, фреймами, привязками (Constraints), векторным пером и базовыми стилями.",
        topics: ["Рабочее пространство Figma, горячие клавиши, слои и группы", "Отличие Frame от Group, настройка привязок (Constraints) и сеток", "Векторные фигуры, булевы операции, маски и работа с изображениями"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 20,
        category: "Инструменты с нуля",
        keywords: ["figma"],
        resources: [
          { title: "Figma Learn: Начало работы в Figma для новичков", provider: "Figma Official", url: "https://help.figma.com/hc/en-us/categories/360002051613", type: "documentation" },
          { title: "Видеокурс: Figma с нуля для начинающих — полный разбор интерфейса", provider: "YouTube", url: "https://www.youtube.com/results?search_query=figma+%D1%81+%D0%BD%D1%83%D0%BB%D1%8F+%D0%B4%D0%BB%D1%8F+%D0%BD%D0%B0%D1%87%D0%B8%D0%BD%D0%B0%D1%8E%D1%89%D0%B8%D1%85", type: "video" },
          { title: "Статья: 30 горячих клавиш и приемов Figma для быстрого старта", provider: "Habr", url: "https://habr.com/ru/search/?q=figma+%D0%B4%D0%BB%D1%8F+%D0%BD%D0%B0%D1%87%D0%B8%D0%BD%D0%B0%D1%8E%D1%89%D0%B8%D1%85", type: "article" }
        ]
      },
      {
        id: "ux-ia-flow",
        title: "Информационная архитектура и User Flow",
        summary: "Проектирование структуры экранов, навигации, сценариев и быстрых вайрфреймов.",
        detailedDescription: "Перед чистовой отрисовкой дизайнер продумывает логику продукта: какие экраны нужны, как человек переходит между ними и как сделать путь до целевого действия максимально коротким.",
        topics: ["Построение схемы экранов и пользовательских сценариев (User Flow)", "Черно-белое прототипирование (Wireframing) структуры страницы", "Проектирование навигации, форм, фильтров и экранов онбординга"],
        difficulty: "beginner",
        stage: 2,
        estimatedHours: 22,
        category: "UX-проектирование",
        keywords: ["ux"],
        resources: [
          { title: "Nielsen Norman Group: Information Architecture & User Flows", provider: "NN/g", url: "https://www.nngroup.com/articles/", type: "article" },
          { title: "Видео: Как проектировать User Flow и вайрфреймы перед дизайном", provider: "YouTube", url: "https://www.youtube.com/results?search_query=user+flow+%D0%B8+%D0%B2%D0%B0%D0%B9%D1%80%D1%84%D1%80%D0%B5%D0%B9%D0%BC%D1%8B+ux", type: "video" }
        ]
      },
      {
        id: "ux-figma-pro",
        title: "Figma Pro: Auto Layout и умные компоненты",
        summary: "Адаптивные контейнеры Auto Layout, варианты (Variants) и свойства компонентов.",
        detailedDescription: "Переход на профессиональный уровень работы в Figma: создание резиновых блоков, которые автоматически подстраиваются под длину текста и размер экрана, как в реальной CSS-верстке.",
        topics: ["Вложенные контейнеры Auto Layout (Hug, Fill, Fixed) и адаптивность", "Создание переиспользуемых компонентов и наборов вариантов (Variants)", "Настройка Component Properties (Boolean, Text, Instance Swap)"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 26,
        category: "Инструменты Pro",
        keywords: ["autolayout"],
        resources: [
          { title: "Figma Docs: Guide to Auto Layout & Components", provider: "Figma Official", url: "https://help.figma.com/hc/en-us/articles/5731482952599-Using-auto-layout", type: "documentation" },
          { title: "Видеоурок: Полное руководство по Auto Layout и Variants в Figma", provider: "YouTube • Figma", url: "https://www.youtube.com/@Figma", type: "video" }
        ]
      },
      {
        id: "ux-prototyping",
        title: "Интерактивное прототипирование и микроанимации",
        summary: "Кликабельные прототипы, Smart Animate, переходы состояний и тестирование потоков.",
        detailedDescription: "Оживление статичных макетов: настройка переходов между экранами, выпадающих меню, модальных окон и плавных микроанимаций для презентации и проверки на пользователях.",
        topics: ["Связывание экранов, оверлеи, скролл-контейнеры и фиксация элементов", "Анимация переходов с помощью Smart Animate и кривых Безье", "Интерактивные состояния кнопок, инпутов и карточек"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 18,
        category: "Интерактив",
        keywords: ["prototype"],
        resources: [
          { title: "Figma Docs: Prototyping & Smart Animate", provider: "Figma Official", url: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma", type: "documentation" }
        ]
      },
      {
        id: "ux-research",
        title: "UX-исследования, CJM и юзабилити-тестирование",
        summary: "Глубинные интервью, методика JTBD, карты пути клиента и анализ ошибок.",
        detailedDescription: "Умение проверять дизайн-решения на реальных людях: формулировать гипотезы, проводить интервью и находить проблемы в интерфейсе до того, как разработчики напишут код.",
        topics: ["Проведение проблемных интервью и фреймворк Jobs To Be Done (JTBD)", "Составление Customer Journey Map (CJM) и поиск точек боли", "Проведение коридорного и модерируемого юзабилити-тестирования"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 26,
        category: "Исследования",
        keywords: ["research"],
        resources: [
          { title: "Nielsen Norman Group: Usability Testing Guide", provider: "NN/g", url: "https://www.nngroup.com/topic/usability-testing/", type: "article" },
          { title: "Видеоразбор: Как проводить UX-исследования и юзабилити-тесты", provider: "YouTube", url: "https://www.youtube.com/results?search_query=ux+%D0%B8%D1%81%D1%81%D0%BB%D0%B5%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F+%D0%B8+cjm", type: "video" }
        ]
      },
      {
        id: "ux-design-systems",
        title: "Дизайн-токены (Variables) и дизайн-системы",
        summary: "Архитектура дизайн-системы, переменные, темная/светлая тема и документация UI-кита.",
        detailedDescription: "Систематизация визуального языка продукта: настройка дизайн-токенов для цветов и отступов, поддержка темной темы и ведение единой библиотеки компонентов.",
        topics: ["Многоуровневые дизайн-токены в Figma Variables (Primitive & Semantic)", "Переключение тем (Light / Dark mode) и адаптивных режимов", "Документирование правил использования компонентов UI-кита"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 26,
        category: "Системный дизайн",
        keywords: ["tokens"],
        resources: [
          { title: "Figma Best Practices: Creating Design Systems", provider: "Figma", url: "https://www.figma.com/best-practices/", type: "documentation" },
          { title: "Design Systems Repo — база знаний по дизайн-системам", provider: "Design Systems", url: "https://designsystemsrepo.com/", type: "article" }
        ]
      },
      {
        id: "ux-handoff",
        title: "Гайдлайны платформ и передача в разработку (Dev Mode)",
        summary: "Apple HIG, Material Design, крайние состояния экранов и дизайн-ревью верстки.",
        detailedDescription: "Профессиональная подготовка макетов для фронтенд- и мобильных разработчиков: проработка пустых состояний, ошибок загрузки и проверка готового продукта.",
        topics: ["Проектирование крайних состояний: Empty, Loading, Error, длинные тексты", "Нативные паттерны Apple Human Interface Guidelines и Material Design", "Подготовка спецификаций в Figma Dev Mode и проведение UI-ревью"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 22,
        category: "Продакшн",
        keywords: ["ui"],
        resources: [
          { title: "Apple Human Interface Guidelines", provider: "Apple", url: "https://developer.apple.com/design/human-interface-guidelines/", type: "documentation" },
          { title: "Статья на Habr: Как правильно передавать макеты разработчикам", provider: "Habr", url: "https://habr.com/ru/search/?q=%D0%BF%D0%B5%D1%80%D0%B5%D0%B4%D0%B0%D1%87%D0%B0+%D0%BC%D0%B0%D0%BA%D0%B5%D1%82%D0%BE%D0%B2+%D1%80%D0%B0%D0%B7%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%87%D0%B8%D0%BA%D0%B0%D0%BC+figma", type: "article" }
        ]
      }
    ],
    edges: [
      { id: "e-ux-1", source: "ux-comp-grid", target: "ux-ia-flow" },
      { id: "e-ux-2", source: "ux-typo-color", target: "ux-figma-pro" },
      { id: "e-ux-3", source: "ux-figma-start", target: "ux-figma-pro" },
      { id: "e-ux-4", source: "ux-ia-flow", target: "ux-prototyping" },
      { id: "e-ux-5", source: "ux-figma-pro", target: "ux-prototyping" },
      { id: "e-ux-6", source: "ux-ia-flow", target: "ux-research" },
      { id: "e-ux-7", source: "ux-figma-pro", target: "ux-design-systems" },
      { id: "e-ux-8", source: "ux-prototyping", target: "ux-handoff" },
      { id: "e-ux-9", source: "ux-research", target: "ux-handoff" },
      { id: "e-ux-10", source: "ux-design-systems", target: "ux-handoff" }
    ]
  },
  {
    id: "gamedev",
    title: "GameDev-разработчик",
    category: "Разработка игр",
    description: "Проектирование игровых механик, физики, искусственного интеллекта, графики и оптимизация игр.",
    clarifyingQuestions: [
      {
        id: "engine",
        question: "Какой игровой движок вам ближе?",
        hint: "Выбор движка определит основной язык программирования и набор инструментов в программе.",
        allowCustomAnswer: true,
        customPlaceholder: "Или напишите свой вариант (например: Godot 4, Cocos, свой движок)...",
        options: [
          { id: "unity", label: "Unity (C#)", description: "Универсальный движок для 2D/3D-игр, мобильных и инди-проектов." },
          { id: "unreal", label: "Unreal Engine (C++ / Blueprints)", description: "Мощный движок для фотореалистичной 3D-графики и крупных ПК/консольных игр." },
          { id: "godot", label: "Godot Engine (GDScript / C#)", description: "Легковесный движок с открытым исходным кодом, отличный старт для 2D и 3D." },
          { id: "web_games", label: "Браузерные игры (Phaser / Three.js)", description: "Разработка игр на TypeScript прямо в браузере." }
        ]
      },
      {
        id: "dimension",
        question: "В каком формате планируете создавать игры?",
        hint: "От этого зависит акцент на 2D-физику и спрайты либо на 3D-математику, шейдеры и освещение.",
        allowCustomAnswer: true,
        customPlaceholder: "Например: изометрия, VR/AR или мультиплеер...",
        options: [
          { id: "2d", label: "2D-игры (платформеры, рогалики, стратегии)", description: "Работа со спрайтами, тайлмапами, 2D-физикой и камерой." },
          { id: "3d", label: "3D-игры (экшн, симуляторы, от 1-го/3-го лица)", description: "Трехмерные векторы, меши, освещение, коллайдеры и NavMesh." },
          { id: "mobile_hyper", label: "Мобильные и казуальные игры", description: "Оптимизация под сенсорное управление, UI и монетизацию." },
          { id: "multiplayer", label: "Сетевые и кооперативные игры", description: "Синхронизация состояния, клиент-сервер и неткод." }
        ]
      }
    ],
    nodes: [
      {
        id: "gd-basics",
        title: "Основы геймдизайна и игровой цикл (Game Loop)",
        summary: "Как устроена игра изнутри: кадры, deltaTime, базовые механики и прототипирование.",
        detailedDescription: "Фундаментальные принципы разработки игр: как работает главный игровой цикл (Input → Update → Render), зачем нужна независимость от частоты кадров (deltaTime), как строится core-геймплей и как проверять идеи на прототипах.",
        topics: ["Архитектура игрового цикла (Game Loop) и deltaTime", "Декомпозиция игры на Core Loop, правила и награды", "Прототипирование уровней (Greyboxing) и GDD"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 20,
        category: "Основы геймдева",
        keywords: ["gamedev"],
        resources: [
          { title: "Game Programming Patterns: Game Loop", provider: "Robert Nystrom", url: "https://gameprogrammingpatterns.com/game-loop.html", type: "documentation" },
          { title: "Статья на Habr: Как устроен игровой цикл и зачем нужен deltaTime", provider: "Habr", url: "https://habr.com/ru/hubs/gdev/", type: "article" },
          { title: "Видеоэссе GMTK: Что делает игровой процесс увлекательным", provider: "YouTube • GMTK", url: "https://www.youtube.com/@GMTK", type: "video" }
        ]
      },
      {
        id: "gd-math",
        title: "Математика для разработки игр",
        summary: "Векторы, скалярное и векторное произведение, тригонометрия, матрицы и интерполяция.",
        detailedDescription: "Прикладная геометрия и линейная алгебра, без которых невозможно рассчитать движение персонажа, угол обзора врага, отскок снаряда или поворот камеры.",
        topics: ["Векторы в 2D и 3D: сложение, нормализация, дистанция", "Dot Product и Cross Product в игровой логике", "Матрицы трансформаций и плавная интерполяция (Lerp)"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 24,
        category: "Математика",
        keywords: ["math"],
        resources: [
          { title: "Godot Docs: Vector Math (наглядное руководство)", provider: "Godot Foundation", url: "https://docs.godotengine.org/en/stable/tutorials/math/vector_math.html", type: "documentation" },
          { title: "3Blue1Brown: Сущность линейной алгебры", provider: "YouTube • 3Blue1Brown", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", type: "video" }
        ]
      },
      {
        id: "gd-editor-start",
        title: "Знакомство с интерфейсом движка и Git LFS",
        summary: "Установка среды, окна сцены и иерархии, импорт ассетов и контроль версий игр.",
        detailedDescription: "Модуль для старта с полного нуля: установка игрового движка и IDE, изучение окон редактора, настройка системы координат и правильный Git-репозиторий для игровых ассетов.",
        topics: ["Интерфейс редактора: Scene, Hierarchy, Inspector, Project", "Импорт спрайтов, 3D-моделей, материалов и настройка префабов", "Настройка Git и Git LFS для хранения игровых проектов"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 16,
        category: "Старт с нуля",
        keywords: ["git"],
        resources: [
          { title: "Unity Learn: Essentials Pathway (знакомство с редактором)", provider: "Unity Technologies", url: "https://learn.unity.com/", type: "course" },
          { title: "Видеоурок: Разбор интерфейса движка и первый проект за час", provider: "YouTube", url: "https://www.youtube.com/results?search_query=unity+%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D1%84%D0%B5%D0%B9%D1%81+%D0%B4%D0%BB%D1%8F+%D0%BD%D0%B0%D1%87%D0%B8%D0%BD%D0%B0%D1%8E%D1%89%D0%B8%D1%85", type: "video" }
        ]
      },
      {
        id: "gd-lang",
        title: "Язык программирования (C# / C++ / GDScript)",
        summary: "Объектно-ориентированное программирование, события, делегаты, коллекции и память.",
        detailedDescription: "Уверенное владение языком выбранного движка: проектирование классов игровых сущностей, система событий и контроль выделения памяти.",
        topics: ["Классы, структуры, интерфейсы и композиция компонентов", "Делегаты, события (Events / Signals) и коллекции", "Корутины (Coroutines) и управление памятью без фризов"],
        difficulty: "beginner",
        stage: 2,
        estimatedHours: 36,
        category: "Программирование",
        keywords: ["c#", "c++", "gdscript"],
        resources: [
          { title: "Microsoft Learn: Руководство по языку C#", provider: "Microsoft", url: "https://learn.microsoft.com/ru-ru/dotnet/csharp/", type: "documentation" },
          { title: "Статья на Habr: События, делегаты и чистый код в C#", provider: "Habr", url: "https://habr.com/ru/hubs/unity/", type: "article" }
        ]
      },
      {
        id: "gd-engine",
        title: "Архитектура сцен, скрипты и система ввода",
        summary: "Жизненный цикл скриптов, инстанцирование объектов, Input System и управление камерой.",
        detailedDescription: "Освоение программного API движка: как объекты появляются на сцене, взаимодействуют друг с другом и реагируют на управление игрока.",
        topics: ["Жизненный цикл скриптов (Awake, Start, Update, FixedUpdate)", "Шаблоны объектов (Prefabs / Blueprints) и пулы спавна", "Современная система ввода (Input System) и следование камеры"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 30,
        category: "Движок",
        keywords: ["unity", "unreal", "godot"],
        resources: [
          { title: "Unity Scripting Reference", provider: "Unity Technologies", url: "https://docs.unity3d.com/ScriptReference/", type: "documentation" },
          { title: "Unreal Engine 5 Official Documentation", provider: "Epic Games", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/", type: "documentation" }
        ]
      },
      {
        id: "gd-physics",
        title: "Физика, столкновения и анимации",
        summary: "Твердые тела, коллайдеры, Raycast, контроллер персонажа и машины состояний анимаций.",
        detailedDescription: "Реализация отзывчивого управления персонажем, обработка попаданий и столкновений, а также плавное переключение анимаций.",
        topics: ["Физические тела (Rigidbody), силы, импульсы и коллайдеры", "Трассировка лучей (Raycast) для стрельбы и проверки земли", "Конечный автомат анимаций (Animator) и Blend Trees"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 30,
        category: "Геймплей",
        keywords: ["physics"],
        resources: [
          { title: "Unity Manual: Physics & Character Control", provider: "Unity Technologies", url: "https://docs.unity3d.com/Manual/PhysicsSection.html", type: "documentation" },
          { title: "Статья: Как сделать отзывчивый контроллер персонажа", provider: "Habr", url: "https://habr.com/ru/search/?q=%D0%BA%D0%BE%D0%BD%D1%82%D1%80%D0%BE%D0%BB%D0%BB%D0%B5%D1%80+%D0%BF%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%B6%D0%B0+unity", type: "article" }
        ]
      },
      {
        id: "gd-ui-audio",
        title: "Игровой интерфейс (HUD), звук и сохранения",
        summary: "Адаптивный игровой UI, инвентарь, система сохранения прогресса и аудио.",
        detailedDescription: "Связывание игровой логики с интерфейсом игрока (здоровье, инвентарь, диалоги), подключение звуковых эффектов и сохранение прогресса.",
        topics: ["Адаптивный игровой HUD, меню настроек и инвентарь", "Аудиомикшеры, пространственный звук (3D Audio) и эффекты", "Сериализация данных и система сохранений прогресса"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 22,
        category: "Контент и UI",
        keywords: ["ui"],
        resources: [
          { title: "Unity Manual: User Interface & Audio", provider: "Unity Technologies", url: "https://docs.unity3d.com/Manual/UIToolkits.html", type: "documentation" }
        ]
      },
      {
        id: "gd-ai",
        title: "Искусственный интеллект противников и паттерны",
        summary: "Поиск пути (NavMesh / A*), конечные автоматы (FSM) и игровые паттерны.",
        detailedDescription: "Создание умных противников и NPC, которые обходят препятствия, патрулируют территорию и принимают решения.",
        topics: ["Алгоритм поиска пути A* и навигационные сетки (NavMesh)", "Поведение врагов на базе Finite State Machine (FSM)", "Игровые паттерны: Command, Observer, Object Pool"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 30,
        category: "Архитектура и AI",
        keywords: ["ai"],
        resources: [
          { title: "Red Blob Games: Интерактивное руководство по поиску пути A*", provider: "Amit Patel", url: "https://www.redblobgames.com/pathfinding/a-star/introduction.html", type: "practice" },
          { title: "Game Programming Patterns (полная книга)", provider: "Robert Nystrom", url: "https://gameprogrammingpatterns.com/", type: "documentation" }
        ]
      },
      {
        id: "gd-opt",
        title: "Оптимизация производительности, шейдеры и билд",
        summary: "Профилирование CPU/GPU, батчинг, базовые шейдеры и сборка релиза.",
        detailedDescription: "Поиск узких мест с помощью профайлера, снижение количества Draw Calls, устранение фризов и подготовка стабильной сборки.",
        topics: ["Профилирование кадров: CPU, GPU и оперативная память", "Оптимизация рендеринга: атласы спрайтов, батчинг и LOD", "Основы графа шейдеров (Shader Graph) и сборка релизного билда"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 28,
        category: "Продакшн",
        keywords: ["hlsl", "shaderlab"],
        resources: [
          { title: "Unity Manual: Optimizing Graphics & CPU Performance", provider: "Unity Technologies", url: "https://docs.unity3d.com/Manual/OptimizingGraphicsPerformance.html", type: "documentation" },
          { title: "Статья на Habr: Оптимизация игр — чек-лист работы с Profiler", provider: "Habr", url: "https://habr.com/ru/search/?q=%D0%BE%D0%BF%D1%82%D0%B8%D0%BC%D0%B8%D0%B7%D0%B0%D1%86%D0%B8%D1%8F+unity+profiler", type: "article" }
        ]
      }
    ],
    edges: [
      { id: "e-gd-1", source: "gd-basics", target: "gd-lang" },
      { id: "e-gd-2", source: "gd-math", target: "gd-lang" },
      { id: "e-gd-3", source: "gd-editor-start", target: "gd-engine" },
      { id: "e-gd-4", source: "gd-lang", target: "gd-engine" },
      { id: "e-gd-5", source: "gd-engine", target: "gd-physics" },
      { id: "e-gd-6", source: "gd-engine", target: "gd-ui-audio" },
      { id: "e-gd-7", source: "gd-physics", target: "gd-ai" },
      { id: "e-gd-8", source: "gd-ui-audio", target: "gd-opt" },
      { id: "e-gd-9", source: "gd-ai", target: "gd-opt" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend-разработчик",
    category: "Веб-разработка",
    description: "Создание современных пользовательских интерфейсов, веб-приложений и интерактивной клиентской логики.",
    clarifyingQuestions: [
      {
        id: "fe_focus",
        question: "Какое направление во фронтенде вам интереснее?",
        hint: "Поможет расставить акценты между клиентскими SPA-интерфейсами и фуллстак-разработкой на Next.js.",
        allowCustomAnswer: true,
        customPlaceholder: "Или укажите свой фреймворк (например: Vue 3, Angular, Svelte)...",
        options: [
          { id: "spa", label: "Сложные клиентские интерфейсы (React + TypeScript)", description: "Акцент на управление состоянием, производительность UI и дизайн-системы." },
          { id: "ssr", label: "Полноценные веб-приложения и SSR (Next.js)", description: "Серверный рендеринг, SEO, работа с API и оптимизация скорости загрузки." },
          { id: "vue_eco", label: "Экосистема Vue 3 / Nuxt", description: "Композиционный API, Pinia и быстрая разработка интерфейсов." },
          { id: "creative_ui", label: "Интерактивная графика и анимации (Canvas / WebGL)", description: "Сложные анимации, GSAP, Three.js и визуализация данных." }
        ]
      },
      {
        id: "fe_ui",
        question: "Какой подход к стилизации предпочитаете?",
        hint: "Определит набор инструментов для верстки компонентов в учебном плане.",
        allowCustomAnswer: true,
        customPlaceholder: "Например: Styled Components, Ant Design, Material UI...",
        options: [
          { id: "tailwind", label: "Tailwind CSS и готовые примитивы (shadcn/ui)", description: "Быстрая сборка современных адаптивных интерфейсов." },
          { id: "css_arch", label: "CSS Modules, SCSS и сложные анимации", description: "Глубокая работа с каскадом, переменными и кастомной графикой." },
          { id: "ui_kits", label: "Корпоративные UI-библиотеки (Ant Design / MUI)", description: "Готовые сложные таблицы, формы и компоненты для админок." }
        ]
      }
    ],
    nodes: [
      {
        id: "fe-web-basics",
        title: "Устройство интернета, браузера и настройка VS Code",
        summary: "DNS, HTTP/HTTPS, рендеринг страниц (DOM, CSSOM) и настройка среды разработки.",
        detailedDescription: "Старт с полного нуля: настройка редактора кода VS Code, понимание того, как браузер загружает и отрисовывает страницы, и знакомство с Chrome DevTools.",
        topics: ["Настройка редактора VS Code, расширений и терминала", "Протоколы HTTP/HTTPS, DNS и запросы клиента", "Критический путь рендеринга страницы в браузере"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 14,
        category: "Старт с нуля",
        keywords: ["http"],
        resources: [
          { title: "MDN: Как работает интернет и веб-браузеры", provider: "Mozilla", url: "https://developer.mozilla.org/ru/docs/Learn/Common_questions/Web_mechanics", type: "documentation" },
          { title: "Статья на Habr: Что происходит при вводе адреса сайта в браузере", provider: "Habr", url: "https://habr.com/ru/articles/533638/", type: "article" }
        ]
      },
      {
        id: "fe-html-css",
        title: "HTML5, семантика и современный CSS (Flexbox / Grid)",
        summary: "Семантическая разметка, адаптивные сетки, CSS-переменные и доступность.",
        detailedDescription: "База верстки любого веб-приложения: построение сложных адаптивных сеток под десктоп и смартфоны, работа с типографикой и формами.",
        topics: ["Семантическая разметка HTML5 и доступность (a11y)", "Блочная модель, каскадность и CSS-переменные", "Адаптивные сетки на Flexbox и CSS Grid"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 26,
        category: "Верстка",
        keywords: ["html", "css"],
        resources: [
          { title: "MDN Web Docs: HTML и CSS", provider: "Mozilla", url: "https://developer.mozilla.org/ru/docs/Learn", type: "documentation" },
          { title: "web.dev: Полный курс по современному CSS", provider: "Google Developers", url: "https://web.dev/learn/css", type: "course" },
          { title: "Шпаргалка по Flexbox и CSS Grid", provider: "CSS-Tricks", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", type: "article" }
        ]
      },
      {
        id: "fe-git",
        title: "Контроль версий Git, GitHub и npm",
        summary: "Ветвление, Pull Requests, разрешение конфликтов и управление пакетами.",
        detailedDescription: "Обязательный инженерный фундамент: хранение истории кода в Git, работа в команде через GitHub и установка библиотек через npm.",
        topics: ["Базовые команды Git: clone, commit, push, pull, branch", "Слияние веток, rebase и оформление Pull Requests", "Менеджеры пакетов npm / pnpm и сборщик Vite"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 14,
        category: "Инструменты",
        keywords: ["git"],
        resources: [
          { title: "Книга Pro Git (официальное руководство)", provider: "Git SCM", url: "https://git-scm.com/book/ru/v2", type: "documentation" },
          { title: "Learn Git Branching — интерактивный тренажер", provider: "Open Source", url: "https://learngitbranching.js.org/?locale=ru_RU", type: "practice" }
        ]
      },
      {
        id: "fe-js-core",
        title: "JavaScript Core: синтаксис, DOM и события",
        summary: "Типы данных, замыкания, прототипы, манипуляции с DOM-деревом и формы.",
        detailedDescription: "Первый этап изучения JavaScript: как оживлять статичные страницы, обрабатывать клики и ввод пользователя, работать с массивами и объектами.",
        topics: ["Переменные, функции, замыкания и контекст вызова this", "Методы массивов, деструктуризация и работа с объектами", "Поиск элементов в DOM, изменение стилей и делегирование событий"],
        difficulty: "beginner",
        stage: 2,
        estimatedHours: 30,
        category: "Язык программирования",
        keywords: ["javascript", "js"],
        resources: [
          { title: "Современный учебник JavaScript (Часть 1 и 2)", provider: "learn.javascript.ru", url: "https://learn.javascript.ru/", type: "article" },
          { title: "MDN Web Docs: Справочник по JavaScript", provider: "Mozilla", url: "https://developer.mozilla.org/ru/docs/Web/JavaScript", type: "documentation" }
        ]
      },
      {
        id: "fe-js-async",
        title: "Асинхронный JavaScript и работа с сетью",
        summary: "Event Loop, Promise, async/await, Fetch API, REST и хранение данных в браузере.",
        detailedDescription: "Взаимодействие фронтенда с сервером: отправка и получение JSON-данных, обработка сетевых ошибок, понимание Event Loop и авторизация через токены.",
        topics: ["Устройство цикла событий (Event Loop), микротаски и макротаски", "Promise, цепочки вызовов и синтаксис async / await", "Fetch API, CORS, LocalStorage и Cookies"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 22,
        category: "Сеть и асинхронность",
        keywords: ["async"],
        resources: [
          { title: "Видео: Как устроен Event Loop в JavaScript (Филип Робертс)", provider: "YouTube • JSConf", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ", type: "video" },
          { title: "MDN: Использование Fetch API", provider: "Mozilla", url: "https://developer.mozilla.org/ru/docs/Web/API/Fetch_API/Using_Fetch", type: "documentation" }
        ]
      },
      {
        id: "fe-ts",
        title: "TypeScript",
        summary: "Статическая типизация, интерфейсы, дженерики и безопасный рефакторинг.",
        detailedDescription: "Стандарт современной фронтенд-разработки, позволяющий находить ошибки типов до запуска кода и строго описывать контракты API.",
        topics: ["Базовые типы, Union/Intersection и Type Guards", "Интерфейсы, дженерики (Generics) и Utility Types", "Типизация компонентов, событий и ответов сервера"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 24,
        category: "Язык программирования",
        keywords: ["typescript", "ts"],
        resources: [
          { title: "The TypeScript Handbook", provider: "Microsoft", url: "https://www.typescriptlang.org/docs/handbook/intro.html", type: "documentation" },
          { title: "Type Challenges — практические задачи по типизации", provider: "GitHub Community", url: "https://github.com/type-challenges/type-challenges", type: "practice" }
        ]
      },
      {
        id: "fe-react",
        title: "React и управление состоянием",
        summary: "Компонентная архитектура, хуки, клиентский роутинг и глобальный стейт.",
        detailedDescription: "Создание сложных реактивных интерфейсов из переиспользуемых компонентов, работа с хуками и синхронизация данных с сервером.",
        topics: ["JSX, пропсы, композиция компонентов и жизненный цикл", "Хуки: useState, useEffect, useRef, useMemo, useCallback", "Управление состоянием (Zustand / Redux Toolkit) и работа с формами"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 40,
        category: "Фреймворк",
        keywords: ["react", "jsx", "tsx"],
        resources: [
          { title: "React.dev — Официальная документация", provider: "Meta Open Source", url: "https://react.dev/learn", type: "documentation" },
          { title: "Patterns.dev — Паттерны проектирования в React", provider: "Patterns.dev", url: "https://www.patterns.dev/", type: "article" },
          { title: "Видеокурс: React с нуля до продакшена", provider: "YouTube", url: "https://www.youtube.com/results?search_query=react+%D0%BF%D0%BE%D0%BB%D0%BD%D1%8B%D0%B9+%D0%BA%D1%83%D1%80%D1%81", type: "video" }
        ]
      },
      {
        id: "fe-nextjs",
        title: "Next.js, SSR и оптимизация скорости",
        summary: "Серверный рендеринг, App Router, кэширование и метрики Core Web Vitals.",
        detailedDescription: "Построение быстрых продакшн-приложений с серверным рендерингом, роутингом и оптимизацией загрузки ресурсов.",
        topics: ["App Router, Server Components и стратегии рендеринга (SSR / SSG)", "Server Actions, API Routes и защита маршрутов", "Оптимизация бандла, изображений и Core Web Vitals"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 35,
        category: "Архитектура",
        keywords: ["nextjs", "next"],
        resources: [
          { title: "Next.js Official Learn Course", provider: "Vercel", url: "https://nextjs.org/learn", type: "course" },
          { title: "web.dev: Оптимизация Core Web Vitals", provider: "Google Developers", url: "https://web.dev/explore/fast", type: "article" }
        ]
      },
      {
        id: "fe-testing",
        title: "Тестирование и инженерия качества",
        summary: "Unit-тесты (Vitest), компонентные и E2E-тесты (Playwright), настройка CI.",
        detailedDescription: "Автоматическая проверка ключевых пользовательских сценариев и контроль качества кода перед выкаткой в продакшн.",
        topics: ["Unit-тестирование бизнес-логики на Vitest / Jest", "Тестирование компонентов через React Testing Library", "Сквозные E2E-тесты в браузере с помощью Playwright"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 20,
        category: "Качество",
        keywords: ["jest", "vitest", "playwright"],
        resources: [
          { title: "Playwright Official Documentation", provider: "Microsoft", url: "https://playwright.dev/docs/intro", type: "documentation" },
          { title: "Testing Library Official Docs", provider: "Testing Library", url: "https://testing-library.com/docs/", type: "documentation" }
        ]
      }
    ],
    edges: [
      { id: "e-fe-1", source: "fe-web-basics", target: "fe-js-core" },
      { id: "e-fe-2", source: "fe-html-css", target: "fe-js-core" },
      { id: "e-fe-3", source: "fe-git", target: "fe-js-async" },
      { id: "e-fe-4", source: "fe-js-core", target: "fe-js-async" },
      { id: "e-fe-5", source: "fe-js-async", target: "fe-react" },
      { id: "e-fe-6", source: "fe-js-async", target: "fe-ts" },
      { id: "e-fe-7", source: "fe-react", target: "fe-nextjs" },
      { id: "e-fe-8", source: "fe-ts", target: "fe-nextjs" },
      { id: "e-fe-9", source: "fe-nextjs", target: "fe-testing" }
    ]
  },
  {
    id: "backend",
    title: "Backend-разработчик",
    category: "Серверная разработка",
    description: "Проектирование серверной логики, архитектуры баз данных, отказоустойчивых API и микросервисов.",
    clarifyingQuestions: [
      {
        id: "be_lang",
        question: "Какой основной язык бэкенда вы выбираете?",
        hint: "Определит ключевой стек фреймворков и библиотек в вашей карте.",
        allowCustomAnswer: true,
        customPlaceholder: "Например: Java (Spring Boot), C# (.NET), PHP (Laravel)...",
        options: [
          { id: "node", label: "Node.js / TypeScript", description: "Единый язык с фронтендом, высокая скорость разработки веб-сервисов." },
          { id: "python", label: "Python (FastAPI / Django)", description: "Удобен для REST API, аналитики и интеграции с ML-моделями." },
          { id: "go", label: "Go (Golang)", description: "Высокая производительность, строгая типизация и микросервисы." },
          { id: "csharp", label: "C# (.NET Core)", description: "Строгая корпоративная разработка и высоконагруженные сервисы." }
        ]
      },
      {
        id: "be_domain",
        question: "Какие задачи вам интереснее решать на сервере?",
        hint: "Поможет расставить акценты между API, базами данных и высоконагруженными очередями.",
        allowCustomAnswer: true,
        customPlaceholder: "Или впишите свой вариант...",
        options: [
          { id: "web_api", label: "Продуктовые веб-сервисы и REST/GraphQL API", description: "Авторизация, бизнес-логика, платежи и интеграции." },
          { id: "highload", label: "Высоконагруженные системы и микросервисы", description: "Кэширование, брокеры сообщений, оптимизация SQL." },
          { id: "ai_backend", label: "Бэкенд для ИИ-сервисов и обработки данных", description: "Потоковая передача ответов, очереди задач и векторный поиск." }
        ]
      }
    ],
    nodes: [
      {
        id: "be-linux-cli",
        title: "Знакомство с Linux, терминалом и средой разработки",
        summary: "Командная строка, файловая система, права доступа, процессы и переменные окружения.",
        detailedDescription: "Первый шаг в серверную разработку с нуля: умение работать в терминале без графического интерфейса, управлять процессами и настраивать рабочее окружение.",
        topics: ["Навигация в терминале Linux, права доступа и управление файлами", "Процессы, системные службы и переменные окружения (.env)", "Настройка IDE и отладчика для серверного кода"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 18,
        category: "Старт с нуля",
        keywords: ["shell", "linux"],
        resources: [
          { title: "The Linux Command Line (официальное пособие)", provider: "William Shotts", url: "https://linuxcommand.org/tlcl.php", type: "article" },
          { title: "Видеокурс: Основы Linux и командной строки с нуля", provider: "YouTube", url: "https://www.youtube.com/results?search_query=linux+%D0%BA%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%BD%D0%B0%D1%8F+%D1%81%D1%82%D1%80%D0%BE%D0%BA%D0%B0+%D1%81+%D0%BD%D1%83%D0%BB%D1%8F", type: "video" }
        ]
      },
      {
        id: "be-net-algo",
        title: "Компьютерные сети, алгоритмы и структуры данных",
        summary: "Модель TCP/IP, DNS, HTTP/HTTPS, базовые алгоритмы и оценка сложности (Big O).",
        detailedDescription: "Инженерный фундамент: понимание того, как данные передаются по сети и как выбирать оптимальные структуры данных для быстрой работы сервера.",
        topics: ["Сетевой стек: IP, DNS, TCP/UDP, TLS и протокол HTTP/HTTPS", "Массивы, хеш-таблицы, деревья, очереди и оценка сложности Big O"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 24,
        category: "Фундамент",
        keywords: ["network"],
        resources: [
          { title: "MDN Web Docs: Протокол HTTP", provider: "Mozilla", url: "https://developer.mozilla.org/ru/docs/Web/HTTP", type: "documentation" },
          { title: "Видеокурс: Как работают сети и интернет", provider: "YouTube", url: "https://www.youtube.com/results?search_query=%D0%BA%D0%BE%D0%BC%D0%BF%D1%8C%D1%8E%D1%82%D0%B5%D1%80%D0%BD%D1%8B%D0%B5+%D1%81%D0%B5%D1%82%D0%B8+%D0%B4%D0%BB%D1%8F+%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%D0%B8%D1%81%D1%82%D0%BE%D0%B2", type: "video" }
        ]
      },
      {
        id: "be-git",
        title: "Git и командная разработка",
        summary: "Контроль версий, ветвление, разрешение конфликтов и ревью кода.",
        detailedDescription: "Работа с историей изменений проекта, ведение веток разработки и безопасное слияние кода в команде.",
        topics: ["Базовый цикл работы в Git, ветвление и разрешение конфликтов", "Pull Requests, Code Review и семантическое версионирование"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 12,
        category: "Инструменты",
        keywords: ["git"],
        resources: [
          { title: "Книга Pro Git", provider: "Git SCM", url: "https://git-scm.com/book/ru/v2", type: "documentation" }
        ]
      },
      {
        id: "be-lang",
        title: "Серверный язык программирования и ООП",
        summary: "Синтаксис, асинхронное программирование, обработка ошибок и принципы SOLID.",
        detailedDescription: "Глубокое изучение выбранного языка сервера: работа с асинхронными операциями ввода-вывода, модульная структура проекта и чистая архитектура.",
        topics: ["Синтаксис, система типов, ООП и принципы проектирования SOLID", "Асинхронность, конкурентность и работа с потоками данных", "Логирование и обработка исключений"],
        difficulty: "beginner",
        stage: 2,
        estimatedHours: 38,
        category: "Язык программирования",
        keywords: ["javascript", "typescript", "python", "go", "c#"],
        resources: [
          { title: "Node.js Official Learn Portal", provider: "OpenJS Foundation", url: "https://nodejs.org/en/learn", type: "documentation" },
          { title: "A Tour of Go", provider: "Google", url: "https://go.dev/tour/", type: "practice" }
        ]
      },
      {
        id: "be-api",
        title: "Проектирование REST API и документация",
        summary: "Архитектура эндпоинтов, валидация запросов, статус-коды и OpenAPI / Swagger.",
        detailedDescription: "Создание понятных и предсказуемых программных интерфейсов для клиентских приложений и внешних интеграций.",
        topics: ["Принципы RESTful API, статус-коды, фильтрация и пагинация", "Валидация входных данных и стандартизация ответов об ошибках", "Документирование API в OpenAPI / Swagger"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 24,
        category: "API",
        keywords: ["api", "rest"],
        resources: [
          { title: "OpenAPI Specification Guide", provider: "OpenAPI Initiative", url: "https://swagger.io/specification/", type: "documentation" },
          { title: "Статья на Habr: Лучшие практики проектирования REST API", provider: "Habr", url: "https://habr.com/ru/hubs/api/", type: "article" }
        ]
      },
      {
        id: "be-sql",
        title: "Реляционные базы данных (PostgreSQL и ORM)",
        summary: "Проектирование схем, нормализация, индексы, транзакции ACID и оптимизация запросов.",
        detailedDescription: "Проектирование надежного хранилища данных: связи между таблицами, транзакции, ускорение выборок через индексы и работа через ORM.",
        topics: ["Проектирование схем, нормализация и связи 1:N / M:N", "Транзакции, свойства ACID и уровни изоляции", "Индексы (B-Tree, GIN), анализ планов запросов (EXPLAIN) и миграции"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 35,
        category: "Базы данных",
        keywords: ["sql", "plpgsql"],
        resources: [
          { title: "PostgreSQL Official Documentation", provider: "PostgreSQL", url: "https://www.postgresql.org/docs/", type: "documentation" },
          { title: "Use The Index, Luke — руководство по индексам SQL", provider: "Markus Winand", url: "https://use-the-index-luke.com/", type: "article" }
        ]
      },
      {
        id: "be-security",
        title: "Аутентификация, авторизация и безопасность API",
        summary: "Сессии, JWT, OAuth 2.0, ролевая модель (RBAC) и защита по OWASP Top 10.",
        detailedDescription: "Защита пользовательских данных и серверных маршрутов от несанкционированного доступа, инъекций и перебора.",
        topics: ["Хеширование паролей, сессии, JWT (Access/Refresh) и OAuth 2.0", "Разграничение прав доступа (RBAC) и защита от CSRF/XSS/SQLi", "Ограничение частоты запросов (Rate Limiting)"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 22,
        category: "Безопасность",
        keywords: ["auth", "jwt"],
        resources: [
          { title: "OWASP API Security Top 10", provider: "OWASP Foundation", url: "https://owasp.org/www-project-api-security/", type: "documentation" }
        ]
      },
      {
        id: "be-redis",
        title: "Кэширование (Redis) и брокеры сообщений",
        summary: "Ускорение ответов API с помощью Redis и асинхронные очереди (RabbitMQ / Kafka).",
        detailedDescription: "Масштабирование серверной части: снижение нагрузки на основную БД через кэширование и вынос тяжелых фоновых операций в очереди.",
        topics: ["Стратегии кэширования в Redis, TTL и инвалидация кэша", "Асинхронная обработка задач через брокеры сообщений (RabbitMQ / Kafka)"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 25,
        category: "Масштабирование",
        keywords: ["redis"],
        resources: [
          { title: "Redis Official Documentation", provider: "Redis", url: "https://redis.io/docs/latest/", type: "documentation" },
          { title: "RabbitMQ Official Tutorials", provider: "RabbitMQ", url: "https://www.rabbitmq.com/tutorials", type: "course" }
        ]
      },
      {
        id: "be-docker",
        title: "Docker, тестирование и CI/CD",
        summary: "Контейнеризация сервисов, Docker Compose, интеграционные тесты и автодеплой.",
        detailedDescription: "Упаковка бэкенд-сервиса и базы данных в контейнеры, автоматический прогон тестов и выкатка на сервер.",
        topics: ["Написание оптимизированных Dockerfile и сборка стека в Docker Compose", "Интеграционное тестирование API и базы данных", "Автоматизация сборки и деплоя через GitHub Actions"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 25,
        category: "Продакшн",
        keywords: ["dockerfile"],
        resources: [
          { title: "Docker Official Documentation", provider: "Docker Inc.", url: "https://docs.docker.com/", type: "documentation" },
          { title: "The Twelve-Factor App", provider: "12factor.net", url: "https://12factor.net/ru/", type: "article" }
        ]
      }
    ],
    edges: [
      { id: "e-be-1", source: "be-linux-cli", target: "be-lang" },
      { id: "e-be-2", source: "be-net-algo", target: "be-lang" },
      { id: "e-be-3", source: "be-git", target: "be-lang" },
      { id: "e-be-4", source: "be-lang", target: "be-api" },
      { id: "e-be-5", source: "be-api", target: "be-sql" },
      { id: "e-be-6", source: "be-api", target: "be-security" },
      { id: "e-be-7", source: "be-sql", target: "be-redis" },
      { id: "e-be-8", source: "be-security", target: "be-docker" },
      { id: "e-be-9", source: "be-redis", target: "be-docker" }
    ]
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    category: "ИИ и анализ данных",
    description: "Исследование данных, проверка статистических гипотез, обучение моделей машинного обучения и нейросетей.",
    clarifyingQuestions: [
      {
        id: "ds_track",
        question: "Какой профиль задач вам ближе?",
        hint: "Позволяет сфокусироваться либо на табличном ML и аналитике, либо на нейронных сетях и LLM.",
        allowCustomAnswer: true,
        customPlaceholder: "Например: компьютерное зрение, рекомендательные системы...",
        options: [
          { id: "classic_ml", label: "Классический ML и аналитика (табличные данные, скоринг)", description: "Pandas, SQL, градиентный бустинг (CatBoost/LightGBM) и A/B-тесты." },
          { id: "deep_learning", label: "Deep Learning, NLP и языковые модели (LLM)", description: "PyTorch, трансформеры, RAG, работа с текстами и изображениями." },
          { id: "cv", label: "Компьютерное зрение (Computer Vision)", description: "Детекция объектов, сегментация, YOLO и обработка видео." }
        ]
      }
    ],
    nodes: [
      {
        id: "ds-env-git",
        title: "Среда DS с нуля: Jupyter, Conda/Poetry и Git",
        summary: "Установка Python, работа в Jupyter Lab / Google Colab, виртуальные окружения и Git.",
        detailedDescription: "Старт с полного нуля: настройка удобного рабочего пространства для экспериментов с данными, управление пакетами и сохранение версий ноутбуков.",
        topics: ["Работа в Jupyter Notebook / JupyterLab и Google Colab", "Управление окружениями (venv, Conda, Poetry)", "Контроль версий кода и экспериментов в Git"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 14,
        category: "Старт с нуля",
        keywords: ["jupyter", "git"],
        resources: [
          { title: "JupyterLab Official Documentation", provider: "Project Jupyter", url: "https://jupyterlab.readthedocs.io/en/latest/", type: "documentation" }
        ]
      },
      {
        id: "ds-python",
        title: "Python для анализа данных и алгоритмы",
        summary: "Синтаксис Python, структуры данных, ООП, генераторы и оптимизация кода.",
        detailedDescription: "Главный язык для работы с данными. Включает уверенное владение структурами данных, написание чистого модульного кода и базовые алгоритмы.",
        topics: ["Списки, словари, множества, кортежи и сложность операций", "Генераторы, декораторы, ООП и обработка исключений"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 28,
        category: "Язык программирования",
        keywords: ["python"],
        resources: [
          { title: "The Official Python Tutorial", provider: "Python Software Foundation", url: "https://docs.python.org/3/tutorial/", type: "documentation" },
          { title: "Kaggle: Python Micro-Course", provider: "Kaggle", url: "https://www.kaggle.com/learn/python", type: "practice" }
        ]
      },
      {
        id: "ds-math",
        title: "Линейная алгебра, матанализ и статистика",
        summary: "Векторы, матрицы, градиенты, распределения вероятностей и проверка гипотез.",
        detailedDescription: "Математический фундамент машинного обучения: понимание работы оптимизаторов и статистической значимости экспериментов.",
        topics: ["Векторы, матрицы, скалярное произведение и разложения матриц", "Производные, градиент и метод градиентного спуска", "Теория вероятностей, распределения, p-value и A/B-тесты"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 36,
        category: "Математика",
        keywords: ["statistics", "math"],
        resources: [
          { title: "3Blue1Brown: Сущность линейной алгебры", provider: "YouTube • 3Blue1Brown", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", type: "video" },
          { title: "Seeing Theory — визуальное введение в статистику", provider: "Brown University", url: "https://seeing-theory.brown.edu/", type: "practice" }
        ]
      },
      {
        id: "ds-pandas",
        title: "NumPy, Pandas и разведочный анализ (EDA)",
        summary: "Векторные вычисления, очистка таблиц, агрегация и визуализация данных.",
        detailedDescription: "Подготовка и исследование реальных наборов данных: поиск аномалий, заполнение пропусков и генерация признаков.",
        topics: ["Массивы и векторизация вычислений в NumPy", "Фильтрация, группировка (groupby), объединение таблиц в Pandas", "Визуализация распределений и зависимостей в Matplotlib и Seaborn"],
        difficulty: "beginner",
        stage: 2,
        estimatedHours: 26,
        category: "Анализ данных",
        keywords: ["pandas", "numpy"],
        resources: [
          { title: "Pandas Official User Guide", provider: "PyData", url: "https://pandas.pydata.org/docs/user_guide/index.html", type: "documentation" },
          { title: "Python Data Science Handbook", provider: "Jake VanderPlas", url: "https://jakevdp.github.io/PythonDataScienceHandbook/", type: "article" }
        ]
      },
      {
        id: "ds-sql",
        title: "SQL и аналитические выборки",
        summary: "Извлечение данных из хранилищ, сложные JOIN, CTE и оконные функции.",
        detailedDescription: "Самостоятельная выгрузка и агрегация данных из реляционных баз данных для обучения моделей.",
        topics: ["Агрегация (GROUP BY, HAVING), подзапросы и все виды JOIN", "Оконные функции (ROW_NUMBER, RANK, LAG/LEAD)", "Оптимизация аналитических запросов в PostgreSQL"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 22,
        category: "Базы данных",
        keywords: ["sql", "postgresql"],
        resources: [
          { title: "Select Star SQL — интерактивный учебник", provider: "Select Star SQL", url: "https://selectstarsql.com/", type: "practice" }
        ]
      },
      {
        id: "ds-ml",
        title: "Классический Machine Learning (Scikit-learn)",
        summary: "Линейные модели, решающие деревья, градиентный бустинг и кросс-валидация.",
        detailedDescription: "Построение и валидация предсказательных моделей для табличных данных с подбором гиперпараметров.",
        topics: ["Линейная и логистическая регрессия, регуляризация L1/L2", "Random Forest и градиентный бустинг (CatBoost, LightGBM)", "Кросс-валидация, Feature Engineering и метрики (ROC-AUC, F1, RMSE)"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 45,
        category: "Машинное обучение",
        keywords: ["scikit-learn", "ml"],
        resources: [
          { title: "Scikit-learn User Guide", provider: "Scikit-learn", url: "https://scikit-learn.org/stable/user_guide.html", type: "documentation" },
          { title: "Открытый курс машинного обучения mlcourse.ai", provider: "Open Data Science", url: "https://mlcourse.ai/", type: "course" }
        ]
      },
      {
        id: "ds-dl",
        title: "Глубокое обучение и нейросети (PyTorch)",
        summary: "Архитектуры нейросетей, CNN, обучение на GPU и регуляризация.",
        detailedDescription: "Работа с неструктурированными данными на базе фреймворка PyTorch: написание слоев, циклов обучения и настройка оптимизаторов.",
        topics: ["Тензоры, Autograd и построение цикла обучения в PyTorch", "Сверточные нейросети (CNN) и Transfer Learning", "Регуляризация нейросетей: Dropout, BatchNorm и планировщики LR"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 42,
        category: "Deep Learning",
        keywords: ["pytorch", "tensorflow"],
        resources: [
          { title: "PyTorch Official Tutorials", provider: "PyTorch Foundation", url: "https://pytorch.org/tutorials/", type: "documentation" },
          { title: "Andrej Karpathy: Neural Networks — Zero to Hero", provider: "YouTube • Andrej Karpathy", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", type: "video" }
        ]
      },
      {
        id: "ds-nlp-llm",
        title: "NLP, Трансформеры и большие языковые модели (LLM)",
        summary: "Механизм Self-Attention, Hugging Face, векторный поиск (RAG) и LoRA.",
        detailedDescription: "Современные модели обработки естественного языка: работа с эмбеддингами, библиотекой Hugging Face и построение RAG-систем.",
        topics: ["Архитектура Transformer и механизм Self-Attention", "Библиотека Hugging Face Transformers и эмбеддинги", "Построение RAG-пайплайнов и дообучение через LoRA"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 36,
        category: "GenAI & NLP",
        keywords: ["transformers", "llm"],
        resources: [
          { title: "Hugging Face NLP & LLM Course", provider: "Hugging Face", url: "https://huggingface.co/learn/nlp-course", type: "course" }
        ]
      },
      {
        id: "ds-mlops",
        title: "Внедрение моделей в продакшн (MLOps)",
        summary: "Обертывание модели в REST API на FastAPI, Docker и трекинг экспериментов.",
        detailedDescription: "Вывод обученной модели в сервис с воспроизводимым окружением и контролем качества.",
        topics: ["Создание микросервиса инференса на FastAPI", "Контейнеризация ML-сервиса в Docker", "Версионирование экспериментов и моделей (MLflow)"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 24,
        category: "MLOps",
        keywords: ["docker", "fastapi"],
        resources: [
          { title: "Made With ML — курс по MLOps", provider: "Goku Mohandas", url: "https://madewithml.com/", type: "course" }
        ]
      }
    ],
    edges: [
      { id: "e-ds-1", source: "ds-env-git", target: "ds-pandas" },
      { id: "e-ds-2", source: "ds-python", target: "ds-pandas" },
      { id: "e-ds-3", source: "ds-math", target: "ds-ml" },
      { id: "e-ds-4", source: "ds-pandas", target: "ds-ml" },
      { id: "e-ds-5", source: "ds-sql", target: "ds-ml" },
      { id: "e-ds-6", source: "ds-ml", target: "ds-dl" },
      { id: "e-ds-7", source: "ds-dl", target: "ds-nlp-llm" },
      { id: "e-ds-8", source: "ds-dl", target: "ds-mlops" }
    ]
  },
  {
    id: "fullstack",
    title: "Fullstack-разработчик",
    category: "Веб-разработка",
    description: "Полный цикл создания веб-продукта: от проектирования базы данных и API до адаптивного интерфейса.",
    clarifyingQuestions: [
      {
        id: "fs_stack",
        question: "Какой подход к архитектуре приложения вам ближе?",
        hint: "Влияет на организацию клиент-серверного взаимодействия в проекте.",
        allowCustomAnswer: true,
        customPlaceholder: "Или опишите свой стек...",
        options: [
          { id: "monolith_next", label: "Единый фреймворк (Next.js App Router + Prisma)", description: "Быстрая разработка MVP с общими типами между фронтом и бэком." },
          { id: "split_api", label: "Раздельный клиент и сервер (React + REST API)", description: "Четкое разделение фронтенда и независимого серверного API." }
        ]
      }
    ],
    nodes: [
      {
        id: "fs-tools-web",
        title: "Среда разработки, Git и устройство веба",
        summary: "Настройка VS Code, терминала, Git/GitHub и основы протокола HTTP.",
        detailedDescription: "Старт с полного нуля: установка инструментов разработки, работа с репозиториями Git и понимание клиент-серверной модели.",
        topics: ["Настройка VS Code, npm/pnpm и терминала", "Контроль версий Git, ветки и Pull Requests", "Протокол HTTP/HTTPS и работа браузера"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 16,
        category: "Старт с нуля",
        keywords: ["git"],
        resources: [{ title: "Книга Pro Git", provider: "Git SCM", url: "https://git-scm.com/book/ru/v2", type: "documentation" }]
      },
      {
        id: "fs-html-css",
        title: "HTML5, CSS3 и адаптивная верстка (Tailwind CSS)",
        summary: "Семантическая разметка, Flexbox, CSS Grid и проектирование отзывчивых экранов.",
        detailedDescription: "Базовый слой клиентской разработки, позволяющий создавать аккуратные интерфейсы под любые устройства.",
        topics: ["Семантический HTML5 и доступность форм", "Адаптивные сетки на Flexbox и CSS Grid", "Утилитарная стилизация на Tailwind CSS"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 24,
        category: "Верстка",
        keywords: ["html", "css"],
        resources: [
          { title: "MDN Web Docs: HTML и CSS", provider: "Mozilla", url: "https://developer.mozilla.org/ru/docs/Learn", type: "documentation" },
          { title: "Tailwind CSS Documentation", provider: "Tailwind Labs", url: "https://tailwindcss.com/docs", type: "documentation" }
        ]
      },
      {
        id: "fs-js",
        title: "JavaScript (ES6+ и асинхронность)",
        summary: "Замыкания, Event Loop, Promise, async/await и работа с DOM.",
        detailedDescription: "Освоение базового языка веб-разработки для создания клиентской и серверной логики.",
        topics: ["ES6+, замыкания и работа с массивами/объектами", "Event Loop, Promise, async/await и Fetch API"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 34,
        category: "Язык программирования",
        keywords: ["javascript"],
        resources: [{ title: "Современный учебник JavaScript", provider: "learn.javascript.ru", url: "https://learn.javascript.ru/", type: "article" }]
      },
      {
        id: "fs-ts",
        title: "TypeScript (общие типы фронта и бэка)",
        summary: "Статическая типизация, интерфейсы, дженерики и валидация схем через Zod.",
        detailedDescription: "Единая система типов между базой данных, серверным API и клиентскими компонентами.",
        topics: ["Интерфейсы, дженерики (Generics) и Utility Types", "Валидация входных данных на сервере с помощью Zod"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 22,
        category: "Типизация",
        keywords: ["typescript"],
        resources: [{ title: "TypeScript Official Handbook", provider: "Microsoft", url: "https://www.typescriptlang.org/docs/", type: "documentation" }]
      },
      {
        id: "fs-react",
        title: "React и интерактивный UI",
        summary: "Компонентная архитектура, хуки, управление состоянием и клиентская логика.",
        detailedDescription: "Разработка динамических пользовательских интерфейсов и дашбордов.",
        topics: ["Компоненты, хуки и работа с формами", "Управление клиентским и серверным состоянием"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 36,
        category: "Frontend",
        keywords: ["react", "tsx"],
        resources: [{ title: "React.dev: Официальная документация", provider: "Meta Open Source", url: "https://react.dev/learn", type: "documentation" }]
      },
      {
        id: "fs-api-auth",
        title: "Серверное API и аутентификация",
        summary: "Проектирование REST API, сессии, JWT, OAuth и защита данных.",
        detailedDescription: "Реализация серверной бизнес-логики и разграничения прав доступа.",
        topics: ["Протокол HTTP, REST API и обработка ошибок", "Аутентификация (сессии, JWT, OAuth)"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 28,
        category: "Backend",
        keywords: ["api"],
        resources: [{ title: "OWASP Authentication Cheat Sheet", provider: "OWASP", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", type: "article" }]
      },
      {
        id: "fs-db",
        title: "PostgreSQL и Prisma ORM",
        summary: "Проектирование реляционной базы данных, миграции, индексы и транзакции.",
        detailedDescription: "Надежное хранение данных приложения в PostgreSQL с типобезопасными запросами.",
        topics: ["Проектирование таблиц, связей и индексов", "Миграции схем и транзакции в Prisma ORM"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 30,
        category: "Базы данных",
        keywords: ["sql", "prisma"],
        resources: [{ title: "PostgreSQL Official Docs", provider: "PostgreSQL", url: "https://www.postgresql.org/docs/", type: "documentation" }]
      },
      {
        id: "fs-next",
        title: "Next.js Fullstack Архитектура",
        summary: "Server Components, SSR/SSG, Server Actions и кэширование.",
        detailedDescription: "Объединение клиентской и серверной части в единую производительную архитектуру.",
        topics: ["App Router, Server Components vs Client Components", "Server Actions и кэширование"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 32,
        category: "Fullstack",
        keywords: ["nextjs"],
        resources: [{ title: "Next.js Fullstack Course", provider: "Vercel", url: "https://nextjs.org/learn", type: "course" }]
      },
      {
        id: "fs-deploy",
        title: "Docker, тестирование и облачный деплой",
        summary: "Контейнеризация, E2E-тесты и автоматический деплой в продакшн.",
        detailedDescription: "Сборка контейнеров, тестирование сценариев и настройка CI/CD.",
        topics: ["Упаковка приложения в Docker", "Автотесты Playwright и деплой"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 22,
        category: "Продакшн",
        keywords: ["dockerfile"],
        resources: [{ title: "Docker Getting Started", provider: "Docker", url: "https://docs.docker.com/get-started/", type: "documentation" }]
      }
    ],
    edges: [
      { id: "e-fs-1", source: "fs-tools-web", target: "fs-js" },
      { id: "e-fs-2", source: "fs-html-css", target: "fs-react" },
      { id: "e-fs-3", source: "fs-js", target: "fs-ts" },
      { id: "e-fs-4", source: "fs-ts", target: "fs-react" },
      { id: "e-fs-5", source: "fs-ts", target: "fs-api-auth" },
      { id: "e-fs-6", source: "fs-api-auth", target: "fs-db" },
      { id: "e-fs-7", source: "fs-react", target: "fs-next" },
      { id: "e-fs-8", source: "fs-db", target: "fs-next" },
      { id: "e-fs-9", source: "fs-next", target: "fs-deploy" }
    ]
  },
  {
    id: "devops",
    title: "DevOps-инженер",
    category: "Инфраструктура и облака",
    description: "Автоматизация жизненного цикла разработки, управление облачной инфраструктурой и отказоустойчивостью.",
    nodes: [
      {
        id: "do-linux-start",
        title: "Знакомство с Linux, терминалом и Git",
        summary: "Установка Linux/WSL, работа в консоли, права доступа и контроль версий Git.",
        detailedDescription: "Старт с полного нуля: уверенная навигация в терминале, управление пользователями, правами файлов и работа с Git-репозиториями.",
        topics: ["Файловая система Linux, права доступа (chmod/chown) и процессы", "Текстовые редакторы в терминале (Vim/Nano) и SSH-ключи", "Основы Git и работа с конфигурационными файлами"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 22,
        category: "Старт с нуля",
        keywords: ["linux", "git"],
        resources: [{ title: "The Linux Command Line", provider: "William Shotts", url: "https://linuxcommand.org/tlcl.php", type: "article" }]
      },
      {
        id: "do-bash-python",
        title: "Автоматизация на Bash и Python",
        summary: "Написание скриптов автоматизации, парсинг логов (grep, awk, sed) и systemd.",
        detailedDescription: "Устранение ручных операций с помощью скриптов на Bash и Python, настройка фоновых служб и планировщика cron.",
        topics: ["Bash-скрипты, потоки ввода-вывода, grep, awk, sed", "Управление службами через systemd и задачи cron", "Базовый Python для системного администрирования"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 24,
        category: "Скриптинг",
        keywords: ["shell", "bash", "python"],
        resources: [{ title: "Bash Reference Manual", provider: "GNU", url: "https://www.gnu.org/software/bash/manual/", type: "documentation" }]
      },
      {
        id: "do-net",
        title: "Компьютерные сети, DNS и балансировщик Nginx",
        summary: "TCP/IP, маршрутизация, TLS-сертификаты, балансировка нагрузки и reverse proxy.",
        detailedDescription: "Понимание сетевого взаимодействия между сервисами, диагностика портов и настройка HTTPS.",
        topics: ["Модель TCP/IP, DNS, HTTP/HTTPS и TLS-сертификаты", "Сетевая диагностика (ping, traceroute, netstat, tcpdump, curl)", "Настройка Nginx в роли reverse proxy и балансировщика"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 24,
        category: "Сети",
        keywords: ["nginx"],
        resources: [{ title: "Nginx Official Documentation", provider: "Nginx", url: "https://nginx.org/en/docs/", type: "documentation" }]
      },
      {
        id: "do-docker",
        title: "Контейнеризация (Docker и Docker Compose)",
        summary: "Сборка оптимизированных образов, сети контейнеров, тома и оркестрация стендов.",
        detailedDescription: "Упаковка сервисов в изолированные воспроизводимые контейнеры и запуск локальных окружений.",
        topics: ["Multi-stage Dockerfile и оптимизация размера образов", "Сети, тома и запуск многоконтейнерных приложений в Docker Compose"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 25,
        category: "Контейнеры",
        keywords: ["dockerfile"],
        resources: [{ title: "Docker Documentation: Best Practices", provider: "Docker Inc.", url: "https://docs.docker.com/develop/develop-images/dockerfile_best-practices/", type: "documentation" }]
      },
      {
        id: "do-cicd",
        title: "CI/CD пайплайны (GitHub Actions / GitLab CI)",
        summary: "Автоматическая сборка, прогон тестов, линтинг и выкатка релизов на сервер.",
        detailedDescription: "Построение конвейеров непрерывной интеграции и доставки кода без ручного вмешательства.",
        topics: ["Архитектура пайплайнов: stages, jobs, runners и артефакты", "Управление секретами и стратегии деплоя (Blue-Green, Rolling)"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 24,
        category: "CI/CD",
        keywords: ["yaml"],
        resources: [{ title: "GitLab CI/CD Official Documentation", provider: "GitLab", url: "https://docs.gitlab.com/ee/ci/", type: "documentation" }]
      },
      {
        id: "do-iac",
        title: "Infrastructure as Code (Terraform и Ansible)",
        summary: "Декларативное создание облачной инфраструктуры и управление конфигурациями.",
        detailedDescription: "Описание серверов, сетей и баз данных в виде кода для быстрого воспроизведения окружений.",
        topics: ["Управление облачными ресурсами в Terraform (State, Modules)", "Автоматическая настройка серверов с помощью Ansible Playbooks"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 28,
        category: "IaC",
        keywords: ["hcl"],
        resources: [{ title: "Terraform Official Tutorials", provider: "HashiCorp", url: "https://developer.hashicorp.com/terraform/tutorials", type: "documentation" }]
      },
      {
        id: "do-k8s",
        title: "Оркестрация кластеров в Kubernetes",
        summary: "Pods, Deployments, Services, Ingress, ConfigMaps и пакетный менеджер Helm.",
        detailedDescription: "Управление отказоустойчивыми кластерами контейнеров и автомасштабирование сервисов.",
        topics: ["Архитектура Kubernetes: Control Plane и Worker Nodes", "Основные объекты: Pods, Deployments, Services, Ingress, Helm"],
        difficulty: "advanced",
        stage: 3,
        estimatedHours: 38,
        category: "Оркестрация",
        keywords: ["go"],
        resources: [{ title: "Kubernetes Official Documentation", provider: "CNCF", url: "https://kubernetes.io/docs/home/", type: "documentation" }]
      },
      {
        id: "do-monitoring",
        title: "Мониторинг и логирование (Prometheus / Grafana / Loki)",
        summary: "Сбор метрик, настройка алертов, централизованные логи и трассировка.",
        detailedDescription: "Контроль состояния продакшн-систем в реальном времени и быстрое расследование инцидентов.",
        topics: ["Сбор метрик в Prometheus и визуализация дашбордов в Grafana", "Централизованный сбор логов (Loki / ELK) и настройка алертов"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 24,
        category: "Observability",
        keywords: ["monitoring"],
        resources: [{ title: "Prometheus Monitoring Guide", provider: "CNCF", url: "https://prometheus.io/docs/introduction/overview/", type: "documentation" }]
      },
      {
        id: "do-secops",
        title: "Безопасность инфраструктуры (DevSecOps и Vault)",
        summary: "Управление секретами, сканирование образов и сетевые политики кластера.",
        detailedDescription: "Защита конвейеров сборки, безопасное хранение паролей и ключей доступа в продакшене.",
        topics: ["Хранение и ротация секретов в HashiCorp Vault", "Сканирование Docker-образов на уязвимости (Trivy) и NetworkPolicies"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 20,
        category: "Безопасность",
        keywords: ["security"],
        resources: [{ title: "HashiCorp Vault Documentation", provider: "HashiCorp", url: "https://developer.hashicorp.com/vault/docs", type: "documentation" }]
      }
    ],
    edges: [
      { id: "e-do-1", source: "do-linux-start", target: "do-docker" },
      { id: "e-do-2", source: "do-bash-python", target: "do-cicd" },
      { id: "e-do-3", source: "do-net", target: "do-docker" },
      { id: "e-do-4", source: "do-docker", target: "do-cicd" },
      { id: "e-do-5", source: "do-cicd", target: "do-iac" },
      { id: "e-do-6", source: "do-docker", target: "do-k8s" },
      { id: "e-do-7", source: "do-k8s", target: "do-monitoring" },
      { id: "e-do-8", source: "do-iac", target: "do-secops" },
      { id: "e-do-9", source: "do-k8s", target: "do-secops" }
    ]
  },
  {
    id: "product-manager",
    title: "Product Manager",
    category: "Управление продуктом",
    description: "Поиск точек роста IT-продукта, проверка гипотез, работа с метриками и приоритизация разработки.",
    nodes: [
      {
        id: "pm-basics",
        title: "Введение в продакт-менеджмент и жизненный цикл продукта",
        summary: "Роль PM в команде, этапы развития продукта (Discovery & Delivery) и Product-Market Fit.",
        detailedDescription: "Старт с нуля: понимание того, чем продакт-менеджер отличается от проджект-менеджера, как устроена продуктовая команда и как находить ценность для пользователя.",
        topics: ["Зоны ответственности PM, дизайн-команды и разработки", "Цикл Product Discovery и Product Delivery", "Понятие Product-Market Fit и ценностного предложения"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 16,
        category: "Старт с нуля",
        keywords: ["product"],
        resources: [{ title: "Atlassian Product Management Guide", provider: "Atlassian", url: "https://www.atlassian.com/agile/product-management", type: "article" }]
      },
      {
        id: "pm-custdev",
        title: "CustDev, глубинные интервью и JTBD",
        summary: "Проведение проблемных интервью, сегментация аудитории и анализ конкурентов.",
        detailedDescription: "Понимание реальных потребностей пользователей и оценка потенциала продукта до старта разработки.",
        topics: ["Проведение глубинных интервью без наводящих вопросов", "Фреймворк Jobs To Be Done (JTBD) и сегментация аудитории", "Конкурентный анализ и оценка рынка (TAM / SAM / SOM)"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 22,
        category: "Исследования",
        keywords: ["custdev"],
        resources: [{ title: "Y Combinator Startup Library: Talking to Users", provider: "Y Combinator", url: "https://www.ycombinator.com/library", type: "article" }]
      },
      {
        id: "pm-mvp",
        title: "Проектирование MVP и работа с требованиями (PRD)",
        summary: "Формулирование гипотез, User Stories, написание PRD и базовое прототипирование.",
        detailedDescription: "Умение выделить минимальный набор функций для быстрой проверки ценности продукта и поставить понятную задачу команде.",
        topics: ["Формулирование продуктовых гипотез и выделение границ MVP", "Написание PRD, User Stories и критериев приемки (Acceptance Criteria)"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 20,
        category: "Продукт",
        keywords: ["mvp"],
        resources: [{ title: "Figma & FigJam для продакт-менеджеров", provider: "Figma", url: "https://www.figma.com/resource-library/product-management/", type: "article" }]
      },
      {
        id: "pm-metrics",
        title: "Продуктовые метрики и дерево метрик",
        summary: "North Star Metric, DAU/MAU, Retention, воронки конверсий и когортный анализ.",
        detailedDescription: "Построение системы измерения успеха продукта: какие показатели отражают реальную пользу для клиентов, а какие являются «метриками тщеславия».",
        topics: ["North Star Metric и иерархия метрик продукта", "Когортный анализ, удержание (Retention) и конверсионные воронки"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 24,
        category: "Аналитика",
        keywords: ["metrics"],
        resources: [{ title: "Amplitude: Product Analytics Playbook", provider: "Amplitude", url: "https://amplitude.com/blog", type: "article" }]
      },
      {
        id: "pm-unit",
        title: "Unit-экономика и монетизация",
        summary: "Расчет CAC, LTV, ARPU, маржинальности и выбор модели монетизации.",
        detailedDescription: "Финансовая грамотность продакт-менеджера: умение посчитать, сходится ли экономика продукта при масштабировании.",
        topics: ["Ключевые показатели: CAC, LTV, ARPU, ARPPU, Churn Rate", "Модели монетизации: Freemium, подписка, транзакционная модель"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 22,
        category: "Экономика",
        keywords: ["economics"],
        resources: [{ title: "Статья на Habr: Unit-экономика простыми словами с примерами", provider: "Habr", url: "https://habr.com/ru/search/?q=unit+%D1%8D%D0%BA%D0%BE%D0%BD%D0%BE%D0%BC%D0%B8%D0%BA%D0%B0", type: "article" }]
      },
      {
        id: "pm-sql",
        title: "SQL и работа с данными для PM",
        summary: "Самостоятельная выгрузка данных из БД, JOIN и проверка продуктовых гипотез.",
        detailedDescription: "Умение без помощи аналитика достать нужные цифры из базы данных для принятия решений.",
        topics: ["Запросы SELECT, GROUP BY, JOIN и оконные функции в SQL", "Работа в BI-системах (Metabase / Superset / Amplitude)"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 20,
        category: "Данные",
        keywords: ["sql"],
        resources: [{ title: "Select Star SQL — интерактивный учебник", provider: "Select Star SQL", url: "https://selectstarsql.com/", type: "practice" }]
      },
      {
        id: "pm-agile",
        title: "Приоритизация и гибкие процессы (Scrum / Kanban)",
        summary: "Фреймворки RICE/ICE, управление бэклогом и синхронизация команды.",
        detailedDescription: "Выбор задач с максимальным влиянием на метрики продукта и выстраивание предсказуемого ритма релизов.",
        topics: ["Приоритизация бэклога по RICE, ICE и Impact Mapping", "Организация работы по Scrum и Kanban"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 22,
        category: "Процессы",
        keywords: ["scrum"],
        resources: [{ title: "The Official Scrum Guide", provider: "Scrum.org", url: "https://scrumguides.org/", type: "documentation" }]
      },
      {
        id: "pm-ab",
        title: "A/B-эксперименты и статистика",
        summary: "Дизайн сплит-тестов, расчет выборки, p-value и интерпретация результатов.",
        detailedDescription: "Системная проверка продуктовых изменений с помощью контролируемых экспериментов.",
        topics: ["Дизайн A/B-тестов, выбор целевой и контр-метрик", "Расчет размера выборки и анализ статистической значимости"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 24,
        category: "Эксперименты",
        keywords: ["analytics"],
        resources: [{ title: "Evan Miller: A/B Testing Tools", provider: "Evan Miller", url: "https://www.evanmiller.org/ab-testing/", type: "practice" }]
      },
      {
        id: "pm-strategy",
        title: "Продуктовая стратегия, Go-to-Market и Roadmap",
        summary: "Формирование долгосрочного видения, запуск на рынок и управление стейкхолдерами.",
        detailedDescription: "Связывание целей бизнеса с дорожной картой развития продукта и вывод новых фич на рынок.",
        topics: ["Построение продуктового Roadmap и стратегии роста", "Go-to-Market план запуска и коммуникация со стейкхолдерами"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 22,
        category: "Стратегия",
        keywords: ["strategy"],
        resources: [{ title: "SVPG: Product Strategy Articles (Marty Cagan)", provider: "Silicon Valley Product Group", url: "https://www.svpg.com/articles/", type: "article" }]
      }
    ],
    edges: [
      { id: "e-pm-1", source: "pm-basics", target: "pm-metrics" },
      { id: "e-pm-2", source: "pm-custdev", target: "pm-metrics" },
      { id: "e-pm-3", source: "pm-mvp", target: "pm-agile" },
      { id: "e-pm-4", source: "pm-metrics", target: "pm-unit" },
      { id: "e-pm-5", source: "pm-unit", target: "pm-sql" },
      { id: "e-pm-6", source: "pm-sql", target: "pm-ab" },
      { id: "e-pm-7", source: "pm-agile", target: "pm-strategy" },
      { id: "e-pm-8", source: "pm-ab", target: "pm-strategy" }
    ]
  },
  {
    id: "qa-engineer",
    title: "QA-инженер",
    category: "Обеспечение качества",
    description: "Контроль качества программного обеспечения, проектирование тест-кейсов и автоматизация тестирования.",
    nodes: [
      {
        id: "qa-basics",
        title: "Введение в QA и жизненный цикл разработки (SDLC)",
        summary: "Роль тестировщика в команде, виды тестирования, уровни и жизненный цикл бага.",
        detailedDescription: "Старт с полного нуля: понимание того, как создается ПО, на каких этапах подключается тестирование и как правильно заводить дефекты.",
        topics: ["Модели разработки (Waterfall, Scrum, Kanban) и место QA", "Классификация тестирования: функциональное, регрессионное, дымовое", "Жизненный цикл дефекта и правила оформления баг-репортов"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 18,
        category: "Старт с нуля",
        keywords: ["qa"],
        resources: [{ title: "ISTQB Foundation Level Syllabus", provider: "ISTQB", url: "https://www.istqb.org/", type: "documentation" }]
      },
      {
        id: "qa-design",
        title: "Техники тест-дизайна и тестовая документация",
        summary: "Чек-листы, тест-кейсы, классы эквивалентности, граничные значения и таблицы решений.",
        detailedDescription: "Умение покрыть приложение проверками так, чтобы найти максимум критических багов минимальным числом тестов.",
        topics: ["Классы эквивалентности и анализ граничных значений", "Таблицы принятия решений, переходы состояний и Pairwise", "Составление чек-листов и тест-кейсов в TMS (TestRail / Allure TestOps)"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 22,
        category: "Тест-дизайн",
        keywords: ["testdesign"],
        resources: [{ title: "Статья на Habr: Все техники тест-дизайна с примерами", provider: "Habr", url: "https://habr.com/ru/hubs/quality_assurance/", type: "article" }]
      },
      {
        id: "qa-web",
        title: "Устройство веб-приложений и Chrome DevTools",
        summary: "HTML/CSS, DOM, сетевые запросы (Network), консоль и мобильная эмуляция.",
        detailedDescription: "Диагностика клиентских ошибок в браузере и проверка корректности верстки и запросов.",
        topics: ["Протокол HTTP, статус-коды, заголовки, куки и LocalStorage", "Инструменты разработчика Chrome DevTools (Elements, Network, Console)"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 18,
        category: "Веб-диагностика",
        keywords: ["devtools"],
        resources: [{ title: "Chrome DevTools Official Documentation", provider: "Google", url: "https://developer.chrome.com/docs/devtools/", type: "documentation" }]
      },
      {
        id: "qa-api",
        title: "Тестирование REST API (Postman и Swagger)",
        summary: "Проверка серверных эндпоинтов, коллекции запросов и автоматические проверки ответов.",
        detailedDescription: "Тестирование бизнес-логики на уровне API независимо от готовности пользовательского интерфейса.",
        topics: ["Тестирование REST API в Postman, окружения и переменные", "Написание JS-сниппетов для автопроверок в Postman и проверка Swagger"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 22,
        category: "API",
        keywords: ["postman"],
        resources: [{ title: "Postman Learning Center", provider: "Postman", url: "https://learning.postman.com/docs/getting-started/overview/", type: "documentation" }]
      },
      {
        id: "qa-sql",
        title: "SQL и проверка данных в БД",
        summary: "Запросы SELECT, JOIN и контроль целостности записей в реляционных базах.",
        detailedDescription: "Проверка корректности сохранения и изменения данных в базе после выполнения сценариев.",
        topics: ["Выборки и JOIN в PostgreSQL", "Подготовка и очистка тестовых данных"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 18,
        category: "Базы данных",
        keywords: ["sql"],
        resources: [{ title: "SQLBolt — интерактивные уроки", provider: "SQLBolt", url: "https://sqlbolt.com/", type: "practice" }]
      },
      {
        id: "qa-linux-git",
        title: "Терминал Linux, логи и Git для тестировщика",
        summary: "Чтение логов на сервере, базовые команды консоли и работа с репозиториями.",
        detailedDescription: "Умение подключиться к тестовому стенду, найти ошибку в логах сервера и работать с ветками автотестов.",
        topics: ["Работа с логами в Linux (grep, tail, less) и Docker-контейнерами", "Контроль версий Git и Pull Requests"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 18,
        category: "Инструменты",
        keywords: ["git", "linux"],
        resources: [{ title: "Книга Pro Git", provider: "Git SCM", url: "https://git-scm.com/book/ru/v2", type: "documentation" }]
      },
      {
        id: "qa-lang",
        title: "Программирование для автоматизации (Python / TypeScript)",
        summary: "Синтаксис, структуры данных, ООП, асинхронность и работа с библиотеками.",
        detailedDescription: "Языковая база для перехода в QA Automation и написания поддерживаемого тестового кода.",
        topics: ["Типы данных, функции, ООП и обработка исключений", "Работа с HTTP-клиентами и JSON в коде"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 30,
        category: "Программирование",
        keywords: ["python", "typescript"],
        resources: [{ title: "The Official Python Tutorial", provider: "Python.org", url: "https://docs.python.org/3/tutorial/", type: "documentation" }]
      },
      {
        id: "qa-auto-ui",
        title: "Автоматизация UI и API (Playwright / Pytest)",
        summary: "Паттерн Page Object Model, локаторы, фикстуры и стабильные E2E-тесты.",
        detailedDescription: "Автоматизация регрессионных проверок веб-приложений и серверного API.",
        topics: ["Устойчивые CSS/XPath/Role локаторы и борьба с нестабильными тестами", "Паттерн Page Object Model (POM) и API-тесты на Pytest / Playwright"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 36,
        category: "Автоматизация",
        keywords: ["playwright", "pytest"],
        resources: [{ title: "Playwright Official Documentation", provider: "Microsoft", url: "https://playwright.dev/docs/intro", type: "documentation" }]
      },
      {
        id: "qa-ci",
        title: "Отчетность (Allure) и запуск автотестов в CI/CD",
        summary: "Интеграция тестов в GitHub Actions / GitLab CI, параллельный запуск и отчеты.",
        detailedDescription: "Встраивание автоматического тестирования в процесс сборки проекта при каждом обновлении кода.",
        topics: ["Подключение подробных отчетов Allure Report", "Настройка пайплайнов запуска тестов в GitHub Actions / Docker"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 18,
        category: "Продакшн",
        keywords: ["ci"],
        resources: [{ title: "Allure Report Official Docs", provider: "Qameta", url: "https://allurereport.org/docs/", type: "documentation" }]
      }
    ],
    edges: [
      { id: "e-qa-1", source: "qa-basics", target: "qa-api" },
      { id: "e-qa-2", source: "qa-design", target: "qa-api" },
      { id: "e-qa-3", source: "qa-web", target: "qa-api" },
      { id: "e-qa-4", source: "qa-api", target: "qa-sql" },
      { id: "e-qa-5", source: "qa-sql", target: "qa-linux-git" },
      { id: "e-qa-6", source: "qa-linux-git", target: "qa-lang" },
      { id: "e-qa-7", source: "qa-lang", target: "qa-auto-ui" },
      { id: "e-qa-8", source: "qa-auto-ui", target: "qa-ci" }
    ]
  },
  {
    id: "mobile-dev",
    title: "Mobile-разработчик",
    category: "Мобильная разработка",
    description: "Создание быстрых и отзывчивых мобильных приложений для платформ iOS и Android.",
    clarifyingQuestions: [
      {
        id: "mob_approach",
        question: "Какой подход к разработке мобильных приложений выбираете?",
        hint: "Определит основной фреймворк и язык в учебной траектории.",
        allowCustomAnswer: true,
        customPlaceholder: "Например: Kotlin Multiplatform, SwiftUI...",
        options: [
          { id: "cross", label: "Кроссплатформенная разработка (Flutter / React Native)", description: "Единая кодовая база сразу под iOS и Android." },
          { id: "native", label: "Нативная разработка (Kotlin для Android / Swift для iOS)", description: "Максимальный доступ к возможностям платформы и нативный UI." }
        ]
      }
    ],
    nodes: [
      {
        id: "mob-env-git",
        title: "Среда разработки (Android Studio / Xcode) и Git",
        summary: "Установка SDK, настройка эмуляторов iOS/Android, отладка и контроль версий.",
        detailedDescription: "Старт с полного нуля: установка мобильных SDK, запуск виртуальных устройств и организация репозитория.",
        topics: ["Настройка Android Studio / Xcode и эмуляторов устройств", "Контроль версий Git и структура мобильного проекта"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 16,
        category: "Старт с нуля",
        keywords: ["git"],
        resources: [{ title: "Android Developers: Setup & Fundamentals", provider: "Google", url: "https://developer.android.com/guide/components/fundamentals", type: "documentation" }]
      },
      {
        id: "mob-platform",
        title: "Жизненный цикл мобильных приложений и гайдлайны",
        summary: "Состояния экранов, работа в фоне, разрешения и стандарты Apple HIG / Material.",
        detailedDescription: "Понимание специфики мобильных ОС: ограничения памяти и батареи, жизненный цикл Activity/ViewController и правила дизайна.",
        topics: ["Жизненный цикл экранов и фоновых процессов", "Гайдлайны интерфейсов Apple HIG и Material Design 3"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 18,
        category: "Платформы",
        keywords: ["mobile"],
        resources: [{ title: "Apple Human Interface Guidelines", provider: "Apple", url: "https://developer.apple.com/design/human-interface-guidelines/", type: "documentation" }]
      },
      {
        id: "mob-lang",
        title: "Язык разработки (Dart / TypeScript / Kotlin)",
        summary: "Типизация, null-safety, асинхронные потоки, коллекции и ООП.",
        detailedDescription: "Уверенное владение основным языком выбранного мобильного стека.",
        topics: ["Система типов, классы, интерфейсы и null-safety", "Асинхронность: Future/Stream, Promise или Coroutines"],
        difficulty: "beginner",
        stage: 1,
        estimatedHours: 35,
        category: "Язык программирования",
        keywords: ["typescript", "dart", "kotlin", "swift"],
        resources: [
          { title: "Dart Language Documentation", provider: "Google", url: "https://dart.dev/language", type: "documentation" },
          { title: "Kotlin Official Documentation", provider: "JetBrains", url: "https://kotlinlang.org/docs/home.html", type: "documentation" }
        ]
      },
      {
        id: "mob-ui",
        title: "Адаптивный мобильный UI и списки",
        summary: "Верстка под разные диагонали, Safe Area, темы и виртуализированные списки.",
        detailedDescription: "Создание отзывчивых экранов, корректно отображающихся на любых смартфонах и планшетах.",
        topics: ["Компоновка экранов, учет Safe Area и адаптивность", "Плавные списки с виртуализацией (ListView / FlatList / RecyclerView)"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 28,
        category: "Интерфейс",
        keywords: ["react", "flutter"],
        resources: [
          { title: "Flutter Official Documentation", provider: "Google", url: "https://docs.flutter.dev/", type: "documentation" },
          { title: "React Native Official Documentation", provider: "Meta Open Source", url: "https://reactnative.dev/docs/getting-started", type: "documentation" }
        ]
      },
      {
        id: "mob-nav-anim",
        title: "Навигация, жесты и анимации (60–120 FPS)",
        summary: "Stack/Tab-навигация, диплинки, обработка жестов и плавные переходы.",
        detailedDescription: "Проектирование удобных переходов между экранами и отзывчивых анимаций.",
        topics: ["Стеки навигации, нижние вкладки, модальные шторки и Deep Links", "Анимации переходов и обработка жестов пользователя"],
        difficulty: "intermediate",
        stage: 2,
        estimatedHours: 24,
        category: "Интерактив",
        keywords: ["navigation"],
        resources: [{ title: "React Navigation Official Docs", provider: "React Navigation", url: "https://reactnavigation.org/docs/getting-started", type: "documentation" }]
      },
      {
        id: "mob-arch",
        title: "Архитектура и управление состоянием",
        summary: "Паттерны MVVM, Clean Architecture, BLoC / Riverpod / Zustand и DI.",
        detailedDescription: "Разделение бизнес-логики и интерфейса для масштабируемости и тестируемости приложения.",
        topics: ["Управление состоянием (BLoC / Riverpod / Zustand)", "Слоистая архитектура (Data, Domain, Presentation) и Dependency Injection"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 28,
        category: "Архитектура",
        keywords: ["architecture"],
        resources: [{ title: "Guide to App Architecture", provider: "Android Developers", url: "https://developer.android.com/topic/architecture", type: "article" }]
      },
      {
        id: "mob-net-db",
        title: "Работа с сетью и оффлайн-базы данных",
        summary: "REST API, авторизация, кэширование и локальные БД (SQLite / Hive / Room).",
        detailedDescription: "Обеспечение стабильной работы приложения при нестабильном мобильном интернете.",
        topics: ["Сетевые запросы, сериализация JSON и обновление токенов", "Локальное хранение данных (SQLite / Room / Hive / SecureStore)"],
        difficulty: "intermediate",
        stage: 3,
        estimatedHours: 26,
        category: "Данные",
        keywords: ["api", "sqlite"],
        resources: [{ title: "SQLite Official Documentation", provider: "SQLite", url: "https://www.sqlite.org/docs.html", type: "documentation" }]
      },
      {
        id: "mob-native",
        title: "Нативные модули: камера, геолокация и Push",
        summary: "Доступ к датчикам устройства, фоновые задачи и Push-уведомления (FCM / APNs).",
        detailedDescription: "Интеграция с аппаратными возможностями смартфона и системой уведомлений.",
        topics: ["Работа с камерой, галереей, геолокацией и разрешениями", "Настройка Push-уведомлений через Firebase Cloud Messaging / APNs"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 24,
        category: "Нативные API",
        keywords: ["push"],
        resources: [{ title: "Expo Documentation & Native Modules", provider: "Expo", url: "https://docs.expo.dev/", type: "documentation" }]
      },
      {
        id: "mob-release",
        title: "Профилирование, тестирование и публикация в сторы",
        summary: "Оптимизация FPS и памяти, автотесты, подпись сборок и релиз в Google Play / App Store.",
        detailedDescription: "Подготовка стабильной релизной версии и публикация приложения в магазинах.",
        topics: ["Профилирование производительности и утечек памяти", "Подпись сборок (Keystore / Provisioning Profiles) и публикация в сторы"],
        difficulty: "advanced",
        stage: 4,
        estimatedHours: 22,
        category: "Продакшн",
        keywords: ["release"],
        resources: [{ title: "Google Play Launch Checklist", provider: "Google", url: "https://developer.android.com/distribute/best-practices/launch/launch-checklist", type: "documentation" }]
      }
    ],
    edges: [
      { id: "e-mob-1", source: "mob-env-git", target: "mob-ui" },
      { id: "e-mob-2", source: "mob-platform", target: "mob-ui" },
      { id: "e-mob-3", source: "mob-lang", target: "mob-ui" },
      { id: "e-mob-4", source: "mob-ui", target: "mob-nav-anim" },
      { id: "e-mob-5", source: "mob-nav-anim", target: "mob-arch" },
      { id: "e-mob-6", source: "mob-nav-anim", target: "mob-net-db" },
      { id: "e-mob-7", source: "mob-arch", target: "mob-native" },
      { id: "e-mob-8", source: "mob-net-db", target: "mob-release" },
      { id: "e-mob-9", source: "mob-native", target: "mob-release" }
    ]
  }
];
