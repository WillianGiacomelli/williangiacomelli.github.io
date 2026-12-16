import type { ResumeContent } from './types.ts';

export const en: ResumeContent = {
  title: 'Résumé',
  choose: 'Choose the focus',
  download: 'Download PDF',
  downloadPdf: 'Download the {name} PDF',
  location: 'Hortolândia, São Paulo, Brazil (UTC-3)',
  headings: {
    summary: 'Summary',
    skills: 'Skills',
    experience: 'Experience',
    products: 'Own products in production',
    agents: 'Agentic engineering',
    earlier: 'Earlier experience',
    education: 'Education',
    languages: 'Languages',
    stack: 'Tech stack',
  },
  focuses: {
    fullStack: {
      slug: 'full-stack',
      file: 'Willian_Giacomelli_Resume_Full_Stack',
      name: 'Full stack',
      tools: '.NET and Angular',
      headline: 'Full-stack software engineer | .NET, Angular, Node.js and React',
      summary:
        'Full-stack software engineer at IATec, working on HR systems with more than 50,000 users across Latin America. I work from the database to the interface, with C#, .NET and Angular. I also built and run two products of my own in production: an AI nutrition app, available on the App Store and Google Play, and the online store and management system of a 3D printing business.',
    },
    backEnd: {
      slug: 'back-end',
      file: 'Willian_Giacomelli_Resume_Back-end',
      name: 'Back end',
      tools: 'C# and Node.js',
      headline: 'Software engineer focused on back end | C#, .NET and Node.js',
      summary:
        'Software engineer focused on back end. At IATec, I work with C# and .NET on HR systems with more than 50,000 users across Latin America, covering background jobs, event publishing, query optimization and document generation. For my own products, I designed the NestJS APIs, with queues, payments, vector search and relational databases.',
    },
    frontEnd: {
      slug: 'front-end',
      file: 'Willian_Giacomelli_Resume_Front-end',
      name: 'Front end and mobile',
      tools: 'Angular and React',
      headline: 'Software engineer focused on front end and mobile | Angular, React and React Native',
      summary:
        'Software engineer focused on front end and mobile. At IATec, I build HR modules in Angular for systems with more than 50,000 users across Latin America. For my own products, I built a React Native app, available on the App Store and Google Play, and websites in Next.js, from the design system to release.',
    },
    ai: {
      slug: 'applied-ai',
      file: 'Willian_Giacomelli_Resume_Applied_AI',
      name: 'Applied AI',
      tools: 'RAG and MCP',
      headline: 'Software engineer focused on applied AI | RAG, MCP and agents',
      summary:
        'Full-stack software engineer who ships AI to production. I built a nutrition app with vector search and an assistant that changes the diet through conversation, two MCP servers and the assistant of an online store, with cost control and validated responses. At IATec, I work on HR systems with more than 50,000 users across Latin America.',
    },
    devOps: {
      slug: 'devops',
      file: 'Willian_Giacomelli_Resume_DevOps',
      name: 'DevOps',
      tools: 'Docker and CI/CD',
      headline: 'Software engineer focused on DevOps | Docker, CI/CD and Azure DevOps',
      summary:
        'Software engineer who builds, ships and runs the product. At IATec, I work with Docker and with environment builds and deployments on Azure DevOps, for HR systems with more than 50,000 users across Latin America. For my own products, I set up the whole infrastructure: pipelines, separate environments, an HTTPS proxy, rollback and delivery security.',
    },
  },
  iatec: {
    name: 'IATec',
    role: 'Full-stack software developer',
    period: 'Remote, Mar 2024 – Present',
    summary: 'I build and maintain the front end and back end of HR systems with more than 50,000 users across Latin America.',
    points: {
      modules: {
        label: 'HR modules',
        text: 'built features for employee feedback, performance reviews and 360-degree reviews.',
      },
      screens: {
        label: 'Angular interfaces',
        text: 'built screens for employee feedback, performance reviews and 360-degree reviews.',
      },
      integrations: { label: 'Integrations', text: 'connect the Angular front end to the C# and .NET back end.' },
      jobs: { label: 'Background processing', text: 'built Hangfire jobs and event publishing.' },
      queries: { label: 'Performance', text: 'optimize database queries.' },
      documents: {
        label: 'Documents',
        text: 'built PDF and spreadsheet generation in Laravel, with the in-house PHP export library.',
      },
      delivery: {
        label: 'Delivery',
        text: 'work with Docker containers and with environment builds and deployments on Azure DevOps, contributing to the pipelines.',
      },
      team: { label: 'Team', text: 'work in Scrum, with refinements, reviews and retrospectives.' },
    },
    stack:
      'Angular, C#, .NET Core, ASP.NET, EF Core, Laravel, Node.js, Hangfire, Redis, Meilisearch, Docker, Azure DevOps, GitHub CI/CD, AWS S3',
  },
  nutrigenai: {
    name: 'NutrigenAI',
    role: 'Creator and sole developer',
    period: '2026 – Present',
    links: [
      { label: 'nutrigenai.com.br', href: 'https://nutrigenai.com.br' },
      { label: 'App Store', href: 'https://apps.apple.com/br/app/nutrigenai/id6767260686' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.nutrigenai.app' },
    ],
    summary:
      'App that builds personalized meal plans with Brazilian food. I own the whole product: domain, API, web, mobile, infrastructure and app store releases.',
    points: {
      api: {
        label: 'API',
        text: 'NestJS organized by domain, with business rules kept apart from HTTP and the database, rate limits per route and versioned migrations.',
      },
      queues: {
        label: 'Queues',
        text: 'BullMQ and Redis handle emails, diet variations and recipe imports outside the API response time.',
      },
      payments: {
        label: 'Payments',
        text: 'Mercado Pago on the web, with signed webhooks and reconciliation, and RevenueCat for in-app purchases.',
      },
      app: {
        label: 'App',
        text: 'React Native and Expo, released on both stores, with notifications, Google and Apple sign-in and voice input.',
      },
      interface: {
        label: 'Interface',
        text: 'custom components, Reanimated animations and texts in Portuguese, English and Spanish.',
      },
      serverState: {
        label: 'Code organization',
        text: 'folders by domain, thin screens and TanStack Query for the data that comes from the API.',
      },
      search: {
        label: 'RAG',
        text: 'vector search in Qdrant over the Brazilian food tables TACO and TBCA, by technical and everyday names, with index swaps that cause no downtime.',
      },
      reliableAi: {
        label: 'Reliable AI',
        text: 'model responses validated with Zod, plus deterministic rules for composing meals. Regression checks on those calculations run without spending tokens.',
      },
      aurora: {
        label: 'Aurora assistant',
        text: 'chat with tool calling (LangChain and Gemini) that changes the diet and generates recipes, plus meal recognition from photos.',
      },
      aiCost: { label: 'AI cost', text: 'cost logged per call, quotas per plan and fallback models.' },
      tests: { label: 'Tests', text: 'more than 2,000 automated test files across the API and the app.' },
      pipelines: {
        label: 'CI/CD',
        text: 'GitHub Actions releases the API, web and app to development, staging and production, with over-the-air app updates.',
      },
      environments: {
        label: 'Environments',
        text: 'each one has its own Docker network, with isolated database, cache and queues. Only Traefik receives outside traffic, over HTTPS.',
      },
      rollback: {
        label: 'Rollback',
        text: 'every image is tagged with its commit, the server keeps the last three and the procedure is documented.',
      },
    },
    stack: 'NestJS, Prisma, MySQL, Redis, BullMQ, Qdrant, Next.js, Expo, React Native, Docker, Traefik, Mercado Pago, RevenueCat',
  },
  inovahub: {
    name: 'InovaHub 3D',
    role: 'Creator and sole developer',
    period: 'Oct 2026 – Present',
    links: [{ label: 'inovahub3d.com.br', href: 'https://inovahub3d.com.br' }],
    summary: 'Online store and management system for 3D printing, covering orders, pricing, inventory, production and finance.',
    points: {
      monorepo: {
        label: 'Monorepo',
        text: 'store and back office in Next.js, API in NestJS and a Python worker, with shared types and components.',
      },
      interface: {
        label: 'Store and back office',
        text: 'two Next.js applications that share components, types and design tokens.',
      },
      ecommerce: {
        label: 'E-commerce',
        text: 'checkout and refunds with Mercado Pago, shipping with SuperFrete, customer accounts and an email queue.',
      },
      mcp: {
        label: 'MCP servers',
        text: 'built two. One gives agents read-only access to catalog, orders and inventory, without contact details or costs. The other operates three 3D slicing programs.',
      },
      luma: {
        label: 'Luma assistant',
        text: 'searches and compares products through tool calling, answers with catalog data and has a token spending limit per visitor.',
      },
      planning: {
        label: 'AI print planning',
        text: 'recommends and compares ways to print each part, with a Python worker in Docker that analyzes, generates and slices 3D models.',
      },
      pipelines: {
        label: 'CI/CD',
        text: 'types, lint, tests and build have to pass before the images reach the server.',
      },
      supplyChain: {
        label: 'Delivery security',
        text: 'Gitleaks looks for secrets in the code, images and actions are pinned by hash and Dependabot proposes the updates.',
      },
      edge: {
        label: 'Incoming traffic',
        text: 'Cloudflare and Traefik, with TLS, security headers, rate limits and a firewall that only accepts web access coming from Cloudflare.',
      },
      health: {
        label: 'Availability',
        text: 'health checks make Traefik send visitors only to containers that are ready.',
      },
    },
    stack: 'Next.js, NestJS, Prisma, PostgreSQL, Redis, Python, Docker, Traefik, Turborepo, Cloudflare R2',
  },
  kedalion: {
    name: 'Kedalion Tech',
    role: 'Founder and software engineer',
    period: '2026 – Present',
    links: [{ label: 'kedalion.tech', href: 'https://kedalion.tech' }],
    summary: 'My company of custom systems, automations and AI agents.',
    points: {
      site: { label: 'Website', text: 'Next.js in Portuguese, English and Spanish, with free QR Code and Pix tools.' },
      accessibility: { label: 'Quality', text: 'end-to-end tests with Playwright and accessibility tests with axe.' },
      designSystem: { label: 'Brand', text: 'created the identity, the tokens and the design system.' },
    },
    stack: 'Next.js, React, TypeScript, Tailwind CSS, Playwright',
  },
  agents: {
    summary: 'How I work on my own products: I define the spec and the definition of done, agents execute and I review.',
    points: {
      harness: {
        label: 'Custom harness',
        text: 'versioned rules in AGENTS.md, 15 specialized subagents and more than 30 skills across three repositories.',
      },
      guardrails: {
        label: 'Automatic guardrails',
        text: 'hooks block destructive Git commands and unsafe database changes, and run type checks on every edit.',
      },
      verification: {
        label: 'Verification',
        text: 'a separate agent checks the delivery against the plan and the code, without relying on the report of the agent that did it.',
      },
    },
  },
  earlier: {
    name: 'UNECT Jr.',
    role: 'Full-stack developer and marketing advisor',
    period: 'Hybrid, 2021 – 2023',
    summary:
      'Student-run software company at UTFPR, a Brazilian federal university. Built web projects for clients in a Scrum team and worked on marketing and visual identity.',
  },
  skills: {
    ai: {
      label: 'AI in products',
      text: 'RAG, vector search (Qdrant), embeddings, tool calling, MCP servers, LangChain, Google Gemini, structured output (Zod), token cost control',
    },
    agents: { label: 'Agentic engineering', text: 'Claude Code, Codex, subagents, skills, hooks, Spec-Driven Development (SDD)' },
    backEnd: {
      label: 'Back end',
      text: 'C#, .NET Core, ASP.NET Core, EF Core, Node.js, TypeScript, NestJS, Express, Laravel (PHP), Python',
    },
    frontEnd: { label: 'Front end and mobile', text: 'Angular, React, Next.js, React Native, Expo, TypeScript, Tailwind CSS' },
    data: { label: 'Data and queues', text: 'SQL Server, MySQL, PostgreSQL, Prisma, Redis, Hangfire, BullMQ, Meilisearch' },
    infra: {
      label: 'Infrastructure',
      text: 'Docker, Azure DevOps, GitHub Actions, CI/CD, Traefik, Cloudflare, Linux (VPS), AWS S3',
    },
    quality: { label: 'Quality and architecture', text: 'Jest, Playwright, DDD, Clean Architecture, SOLID, Scrum' },
  },
  education: [
    { course: 'Systems Analysis and Development', school: 'Infnet', period: '2024 – 2026, completed' },
    { course: 'Computer Engineering', school: 'UTFPR', period: '2020 – 2024, not completed' },
    { course: 'Technical Diploma in Web Computing', school: 'ETEC', period: '2018 – 2019' },
  ],
  languages: [
    { label: 'Portuguese', text: 'native' },
    { label: 'English', text: 'advanced (reading, writing and speaking)' },
  ],
};
