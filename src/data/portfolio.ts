export type SocialLink = {
  label: string;
  href: string;
  kind:
    | "github"
    | "telegram"
    | "vk"
    | "email"
    | "max"
    | "yandexmusic"
    | "kinopoisk"
    | "website";
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  stack: string[];
  highlights: string[];
  links: {
    demo?: string;
    code?: string;
  };
};

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  description: string;
  tech: string[];
};

export const portfolio = {
  person: {
    name: "Имя Фамилия",
    title: "Frontend / Full‑stack разработчик",
    location: "Россия · удалённо / офис",
    email: "hello@example.com",
    tagline:
      "Делаю быстрые и доступные веб‑приложения: от прототипа до продакшена. Люблю чистый UI, типизацию и измеримую производительность.",
    availability: "Открыт к предложениям",
  },

  socials: [
    { label: "GitHub", href: "https://github.com/", kind: "github" },
    { label: "Telegram", href: "https://t.me/", kind: "telegram" },
    { label: "VK", href: "https://vk.com/", kind: "vk" },
    { label: "MAX", href: "#", kind: "max" },
    {
      label: "Яндекс.Музыка",
      href: "#",
      kind: "yandexmusic",
    },
    { label: "Кинопоиск", href: "#", kind: "kinopoisk" },
    { label: "Email", href: "mailto:hello@example.com", kind: "email" },
  ] satisfies SocialLink[],

  about: {
    summary: [
      "Мне важно, чтобы продукт был понятным пользователю, масштабируемым для команды и предсказуемым в поддержке.",
      "Работаю с дизайн‑системами, интеграциями API и CI/CD, пишу документацию и слежу за качеством (линтеры, тесты, типы).",
    ],
    bullets: [
      "React/TypeScript, архитектура компонентов, состояние и формы",
      "Next.js / SSR / SSG / SEO‑практики",
      "Tailwind CSS, CSS‑архитектура, адаптивность и доступность",
      "Интеграции: REST/GraphQL, авторизация, платежи (по необходимости)",
      "Оптимизация производительности: Lighthouse, Core Web Vitals",
    ],
  },

  skills: {
    primary: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
    ],
    tooling: [
      "Vite / Webpack",
      "ESLint / Prettier",
      "Git / GitHub Actions",
      "Docker (базово)",
    ],
    practices: [
      "Доступность (WCAG базово)",
      "Performance (Lighthouse)",
      "SEO (метатеги, семантика, структурированные данные)",
      "Code review и документация",
    ],
  },

  experience: [
    {
      period: "2024 — н.в.",
      role: "Frontend разработчик",
      company: "Компания / проект",
      description:
        "Разработка интерфейсов, создание компонентов дизайн‑системы, интеграции с API, оптимизация производительности и доступности.",
      tech: ["React", "TypeScript", "Next.js", "Tailwind"],
    },
    {
      period: "2022 — 2024",
      role: "Web разработчик",
      company: "Фриланс / студия",
      description:
        "Сайты и SPA под ключ: прототипирование, вёрстка, формы, админ‑панели, деплой. Коммуникация с заказчиком, оценка задач.",
      tech: ["React", "Node.js", "PostgreSQL"],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      slug: "analytics-dashboard",
      title: "Analytics Dashboard",
      description:
        "Дашборд для метрик: графики, фильтры, роли пользователей, экспорт отчётов. Фокус на производительность и UX.",
      imageSrc: "/images/project-analytics.png",
      stack: ["Next.js", "TypeScript", "Tailwind", "Charts"],
      highlights: [
        "SSR/SSG для быстрых первых загрузок",
        "Сортировка/фильтры с сохранением состояния",
        "Доступность: корректные фокусы и aria‑атрибуты",
      ],
      links: {
        demo: "#",
        code: "#",
      },
    },
    {
      slug: "ecommerce",
      title: "E‑commerce витрина",
      description:
        "Каталог товаров, поиск, избранное, корзина, оформление заказа. Архитектура под масштабирование.",
      imageSrc: "/images/project-ecommerce.png",
      stack: ["React", "TypeScript", "Tailwind", "API"],
      highlights: [
        "Оптимизация изображений и компонентов",
        "Валидация форм и UX ошибок",
        "Декомпозиция на переиспользуемые блоки",
      ],
      links: {
        demo: "#",
        code: "#",
      },
    },
    {
      slug: "saas-landing",
      title: "SaaS Landing",
      description:
        "Маркетинговая страница с секциями, анимациями и формой лида. Упор на конверсию и SEO.",
      imageSrc: "/images/project-landing.png",
      stack: ["Next.js", "MDX", "SEO"],
      highlights: [
        "Семантическая разметка и OpenGraph",
        "Адаптивность для мобильных",
        "Быстрая загрузка и код‑сплиттинг",
      ],
      links: {
        demo: "#",
        code: "#",
      },
    },
  ] satisfies Project[],

  contact: {
    pitch:
      "Если вам нужен разработчик для продукта, лендинга или внутреннего сервиса — напишите. Отвечаю в течение 1–2 дней.",
    direct: [
      {
        label: "Email",
        value: "hello@example.com",
        href: "mailto:hello@example.com",
      },
      { label: "Telegram", value: "@username", href: "https://t.me/" },
      { label: "GitHub", value: "github.com/username", href: "https://github.com/" },
    ],
  },
} as const;
