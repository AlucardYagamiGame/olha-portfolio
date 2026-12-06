import type { Dictionary } from './types';

export const ua: Dictionary = {
  meta: {
    title: 'Ольга Щербатюк | Full Stack розробниця',
  },
  header: {
    homeLabel: 'Ольга Щербатюк, на початок сторінки',
    openMenu: 'Відкрити меню',
    closeMenu: 'Закрити меню',
    navLabel: 'Основна навігація',
    languageLabel: 'Мова сайту',
    themeToLight: 'Увімкнути світлу тему',
    themeToDark: 'Увімкнути темну тему',
    cta: 'Звʼязатися',
  },
  nav: {
    home: 'Головна',
    about: 'Про мене',
    skills: 'Навички',
    projects: 'Проєкти',
    contacts: 'Контакти',
  },
  hero: {
    greeting: '',
    name: 'Ольга Щербатюк',
    roles: [
      'Full Stack розробниця',
      'React & TypeScript розробниця',
      'Serverless на Supabase',
    ],
    headline: ['Масштабовані', 'вебдодатки на React', 'і TypeScript.'],
    description:
      'Створюю вебдодатки з {адаптивним UI}, інтеграцією {REST API}, {CI/CD деплоєм} та {AI-інструментами}, які перетворюють ідеї на живі продукти.',
    viewProjects: 'Переглянути проєкти',
    contactMe: 'Обговорити проєкт',
    photoAlt: 'Фото Ольги Щербатюк',
    cards: {
      speed: {
        kicker: 'Core Web Vitals',
        title: 'Миттєве завантаження та інтерактивність',
      },
      costs: {
        kicker: 'Serverless',
        title: 'Бекенд на Supabase',
      },
    },
    techLabel: 'Інструменти, з якими працюю',
  },
  about: {
    kicker: 'Інженерний підхід',
    title: 'Підтримуваний код, вимірювана швидкодія',
    paragraphs: [
      'База моїх проєктів — {TypeScript} і {React} з перевірками типів та ESLint у GitHub Actions, а решту стеку підбираю під задачу: Zustand і SCSS Modules для клієнтських SPA або Tailwind і Express для full-stack.',
      'Підхід до бекенду теж залежить від продукту: у TechRemind {REST API} на Node.js, Express і Neon PostgreSQL (Drizzle ORM), а в Nice Gadgets — Supabase і Vercel serverless-функції для захисту ключів.',
      'Маю досвід з BEM і Atomic Design, але в архітектурі додатків надаю перевагу фіча-підходу — коли логіка, стан і UI групуються за функціоналом. У команді спираюся на принципи {Agile}: канбан-дошка в Jira, швидкі сінки по ходу задач і гнучка зміна пріоритетів замість жорсткого плану.',
      'Інструменти на кшталт {Claude Code} прискорюють рефакторинг, тести й перевірку ідей, але архітектурні рішення я залишаю за собою.',
    ],
    factsTitle: 'Що ви отримуєте',
    facts: {
      conversion: {
        title: 'PageSpeed & DevTools',
        text: '→ Аналіз завантаження й CLS у DevTools; 93–100 у PageSpeed Insights',
      },
      speed: {
        title: 'Git Branching Workflow',
        text: "→ Робота у feature-гілках, pull requests і рев'ю перед злиттям у main",
      },
      costs: {
        title: 'CI/CD та автодеплой',
        text: '→ Husky pre-commit хуки та автодеплой на Vercel, Cloudflare і Render',
      },
      markets: {
        title: 'Mobile-First верстка',
        text: '→ Адаптив від 320px на SCSS-міксинах, Flexbox та CSS Grid',
      },
    },
  },
  skills: {
    kicker: 'Навички та досвід',
    title: 'Мій стек',
    description: '',
  },
  projects: {
    kicker: 'Портфоліо',
    title: 'Мої проєкти',
    description: '',
    code: 'Код',
    personal: 'Власна версія',
    personalCode: 'Код (ВВ)',
    demo: 'Демо',
    screenshotAlt: (title) => `Скріншот проєкту ${title}`,
    items: {
      techRemind: {
        title: 'TechRemind',
        kicker: 'EdTech · Full-stack · У розробці',
        description:
          'Тренажер для повторення знань перед техчеками та іспитами: публічні теми українською й англійською, режими Self-Check і Quiz, готовність по кожній темі та черга повторення того, що починає забуватися.',
        highlights: [
          'Ролі (гість, юзер, адмін): тренування без входу, прогрес та аналітика',
          'Алгоритм повторень: повернення питань через 14 днів та скидання через 30',
          'Режими Self-Check і Quiz, розумна черга тем та автодеплой на Render',
        ],
      },
      niceGadgets: {
        title: 'Nice Gadgets',
        kicker: 'E-commerce · Тімлід & техлід',
        description:
          'Інтернет-магазин гаджетів з усім шляхом до покупки: фільтри й пошук у каталозі, кошик і обране із синхронізацією в акаунті, оформлення замовлення з пошуком відділень Нової пошти та AI-асистент, який допомагає знайти й порівняти товари.',
        highlights: [
          'Безпека: ключі API сховані на сервері',
          'Відмовостійкість: каталог працює на резервних даних при збої бази даних',
          'Персоналізація: зміна мови інтерфейсу та теми оформлення',
        ],
      },
      todoApp: {
        title: 'Todo App with API',
        kicker: 'REST API',
        description:
          'Менеджер задач із синхронізацією через REST API. Користувач завжди бачить, що відбувається: лоадери на кожну дію та зрозумілі повідомлення про помилки.',
        highlights: [],
      },
      bikeLanding: {
        title: 'Bike Landing Page',
        kicker: 'Лендинг',
        description:
          'Лендинг веломагазину, точно зверстаний за макетом у Figma, тож бренд виглядає однаково на кожному екрані.',
        highlights: [],
      },
    },
    comingSoon: {
      badge: 'Скоро',
      title: 'Нові проєкти в розробці',
      text: '',
      link: 'Слідкуй за GitHub',
    },
  },
  contacts: {
    kicker: 'Контакти',
    title: 'Звʼяжімося',
    description:
      'Шукаєте розробницю до команди чи продукту? Напишіть мені в LinkedIn чи Telegram або {перегляньте} мій код на GitHub.',
    items: {
      linkedin: { title: 'LinkedIn', text: 'Напишіть мені напряму' },
      github: { title: 'GitHub', text: 'Код усіх моїх проєктів' },
      telegram: { title: 'Telegram', text: 'Напишіть мені в месенджері' },
      email: { title: 'Email', text: 'Напишіть мені на пошту' },
    },
    opensInNewTab: 'відкривається в новій вкладці',
  },
  footer: {
    backToTop: 'Нагору',
    connect: 'Контакти',
    rights: (year) => `© ${year} Ольга Щербатюк. Усі права захищено.`,
    openForHire: 'Відкрита до пропозицій',
  },
};
