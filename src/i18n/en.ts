import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'Olha Shcherbatiuk | Full Stack Developer',
  },
  header: {
    homeLabel: 'Olha Shcherbatiuk, back to top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navLabel: 'Main navigation',
    languageLabel: 'Site language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    cta: 'Let’s connect',
  },
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    contacts: 'Contact',
  },
  hero: {
    greeting: '',
    name: 'Olha Shcherbatiuk',
    roles: [
      'Full Stack Developer',
      'React & TypeScript Developer',
      'Serverless with Supabase',
    ],
    headline: ['Scalable web apps', 'built with React', 'and TypeScript.'],
    description:
      'I build web apps with {responsive UI}, {REST API} integration, {CI/CD deploy}, and {AI workflows} that turn ideas into working products.',
    viewProjects: 'See the projects',
    contactMe: 'Discuss your project',
    photoAlt: 'Photo of Olha Shcherbatiuk',
    cards: {
      speed: {
        kicker: 'Core Web Vitals',
        title: 'Fast load & instant interactivity',
      },
      costs: {
        kicker: 'Serverless',
        title: 'Supabase backend · Zero devops',
      },
    },
    techLabel: 'Tools I ship with',
  },
  about: {
    kicker: 'Engineering approach',
    title: 'Maintainable code, measurable performance',
    paragraphs: [
      'My core stack is {TypeScript} and {React} with type checks and ESLint in GitHub Actions, while the rest depends on the task: Zustand and SCSS Modules for client SPAs, or Tailwind and Express for full-stack apps.',
      'My backend approach also depends on the product: in TechRemind, it is a {REST API} on Node.js, Express, and Neon PostgreSQL (Drizzle ORM), while in Nice Gadgets — Supabase and Vercel serverless functions to keep keys secure.',
      'I have experience with BEM and Atomic Design, but for app architecture I prefer a feature-based approach — grouping logic, state, and UI by functionality. In teams, I rely on {Agile} principles: a Kanban board in Jira, quick syncs along the way, and flexible priorities over a rigid plan.',
      'Tools like {Claude Code} speed up refactoring, tests, and testing ideas, while I keep architectural decisions in my own hands.',
    ],
    factsTitle: 'What you get',
    facts: {
      conversion: {
        title: 'PageSpeed & DevTools',
        text: '→ Debugging load and CLS in DevTools; 93–100 PageSpeed scores',
      },
      speed: {
        title: 'Git Branching Workflow',
        text: '→ Feature branches, pull requests, and code reviews before merging to main',
      },
      costs: {
        title: 'CI/CD & Auto-Deploy',
        text: '→ Husky pre-commit hooks and automated deploys to Vercel, Cloudflare, and Render',
      },
      markets: {
        title: 'Mobile-First Responsive UI',
        text: '→ Scaling layouts from 320px up with SCSS mixins, Flexbox, and Grid',
      },
    },
  },
  skills: {
    kicker: 'Skills & expertise',
    title: 'My tech stack',
    description: '',
  },
  projects: {
    kicker: 'Portfolio',
    title: 'Featured projects',
    description: '',
    code: 'Code',
    personal: 'Personal version',
    personalCode: 'Code (PV)',
    demo: 'Live demo',
    screenshotAlt: (title) => `Screenshot of ${title}`,
    items: {
      techRemind: {
        title: 'TechRemind',
        kicker: 'EdTech · Full-stack · In development',
        description:
          'A trainer for revising knowledge before tech checks and exams: public topics in English and Ukrainian, Self-Check and Quiz modes, readiness per topic and a review queue for what is starting to fade.',
        highlights: [
          'Roles (guest, user, admin): instant guest mode, saved progress & analytics',
          'Spaced repetition: questions return after 14 days and reset after 30',
          'Self-Check and Quiz modes, smart topic queue & auto-deploy to Render',
        ],
      },
      niceGadgets: {
        title: 'Nice Gadgets',
        kicker: 'E-commerce · Team lead & Tech lead',
        description:
          'An online gadget store with the whole path to a purchase: catalog filters and search, a cart and favourites synced to the account, checkout with Nova Poshta branch search and an AI assistant that helps customers find and compare products.',
        highlights: [
          'Security: API keys stay on the server',
          'Fault tolerance: catalog stays online on fallback data if the database fails',
          'Personalization: clean interface switching between two languages and themes',
        ],
      },
      todoApp: {
        title: 'Todo App with API',
        kicker: 'REST API',
        description:
          'A task manager synced with a REST API. Users always see what is happening: loaders on every action and clear error messages.',
        highlights: [],
      },
      bikeLanding: {
        title: 'Bike Landing Page',
        kicker: 'Landing page',
        description:
          'A bike shop landing page built closely to a Figma design, so the brand looks the same on every screen.',
        highlights: [],
      },
    },
    comingSoon: {
      badge: 'Coming soon',
      title: 'More projects in progress',
      text: '',
      link: 'Follow on GitHub',
    },
  },
  contacts: {
    kicker: 'Contact',
    title: 'Let’s connect',
    description:
      'Looking for a developer for your team or product? Message me on LinkedIn or Telegram, or {explore} my code on GitHub.',
    items: {
      linkedin: { title: 'LinkedIn', text: 'Message me directly' },
      github: { title: 'GitHub', text: 'The code of all my projects' },
      telegram: { title: 'Telegram', text: 'Write me a message' },
      email: { title: 'Email', text: 'Write me an email' },
    },
    opensInNewTab: 'opens in a new tab',
  },
  footer: {
    backToTop: 'Back to top',
    connect: 'Connect',
    rights: (year) => `© ${year} Olha Shcherbatiuk. All rights reserved.`,
    openForHire: 'Open for engineering opportunities',
  },
};
