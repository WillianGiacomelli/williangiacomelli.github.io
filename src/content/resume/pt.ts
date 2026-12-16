import type { ResumeContent } from './types.ts';

export const pt: ResumeContent = {
  title: 'Currículo',
  choose: 'Escolha o foco',
  download: 'Baixar PDF',
  downloadPdf: 'Baixar o PDF de {name}',
  location: 'Hortolândia, SP, Brasil',
  headings: {
    summary: 'Resumo',
    skills: 'Competências',
    experience: 'Experiência profissional',
    products: 'Produtos próprios em produção',
    agents: 'Engenharia com agentes',
    earlier: 'Experiência anterior',
    education: 'Formação',
    languages: 'Idiomas',
    stack: 'Tecnologias',
  },
  focuses: {
    fullStack: {
      slug: 'full-stack',
      file: 'Willian_Giacomelli_Curriculo_Full_Stack',
      name: 'Full stack',
      tools: '.NET e Angular',
      headline: 'Engenheiro de software full stack | .NET, Angular, Node.js e React',
      summary:
        'Engenheiro de software full stack na IATec, em sistemas de RH com mais de 50 mil usuários na América Latina. Trabalho do banco de dados à interface, com C#, .NET e Angular. Também criei e mantenho dois produtos próprios em produção: um aplicativo de nutrição com IA, publicado na App Store e no Google Play, e a loja com sistema de gestão de uma empresa de impressão 3D.',
    },
    backEnd: {
      slug: 'back-end',
      file: 'Willian_Giacomelli_Curriculo_Back-end',
      name: 'Back-end',
      tools: 'C# e Node.js',
      headline: 'Engenheiro de software com foco em back-end | C#, .NET e Node.js',
      summary:
        'Engenheiro de software com foco em back-end. Na IATec, desenvolvo com C# e .NET em sistemas de RH com mais de 50 mil usuários na América Latina, com processos em segundo plano, publicação de eventos, otimização de consultas e geração de documentos. Nos meus produtos, projetei as APIs em NestJS, com filas, pagamentos, busca vetorial e bancos relacionais.',
    },
    frontEnd: {
      slug: 'front-end',
      file: 'Willian_Giacomelli_Curriculo_Front-end',
      name: 'Front-end e mobile',
      tools: 'Angular e React',
      headline: 'Engenheiro de software com foco em front-end e mobile | Angular, React e React Native',
      summary:
        'Engenheiro de software com foco em front-end e mobile. Na IATec, desenvolvo em Angular os módulos de RH de sistemas com mais de 50 mil usuários na América Latina. Nos meus produtos, criei um aplicativo em React Native, publicado na App Store e no Google Play, e sites em Next.js, do design system à publicação.',
    },
    ai: {
      slug: 'ia-aplicada',
      file: 'Willian_Giacomelli_Curriculo_IA_Aplicada',
      name: 'IA aplicada',
      tools: 'RAG e MCP',
      headline: 'Engenheiro de software com foco em IA aplicada | RAG, MCP e agentes',
      summary:
        'Engenheiro de software full stack que leva IA para produção. Criei um aplicativo de nutrição com busca vetorial e uma assistente que altera a dieta por conversa, dois servidores MCP e a assistente de uma loja virtual, com controle de custo e validação das respostas. Na IATec, desenvolvo sistemas de RH com mais de 50 mil usuários na América Latina.',
    },
    devOps: {
      slug: 'devops',
      file: 'Willian_Giacomelli_Curriculo_DevOps',
      name: 'DevOps',
      tools: 'Docker e CI/CD',
      headline: 'Engenheiro de software com foco em DevOps | Docker, CI/CD e Azure DevOps',
      summary:
        'Engenheiro de software que desenvolve, publica e opera o que constrói. Na IATec, trabalho com Docker e com build e deploy de ambientes no Azure DevOps, em sistemas de RH com mais de 50 mil usuários na América Latina. Nos meus produtos, montei a infraestrutura inteira: pipelines, ambientes separados, proxy com HTTPS, volta de versão e segurança da entrega.',
    },
  },
  iatec: {
    name: 'IATec',
    role: 'Desenvolvedor de software full stack',
    period: 'Remoto, mar. 2024 a hoje',
    summary: 'Desenvolvo e mantenho o front-end e o back-end de sistemas de RH com mais de 50 mil usuários na América Latina.',
    points: {
      modules: {
        label: 'Módulos de RH',
        text: 'desenvolvi funcionalidades de feedback para o colaborador, avaliação de desempenho e avaliação\u00a0360.',
      },
      screens: {
        label: 'Interfaces em Angular',
        text: 'desenvolvi telas de feedback para o colaborador, avaliação de desempenho e avaliação\u00a0360.',
      },
      integrations: { label: 'Integrações', text: 'conecto o front-end em Angular ao back-end em C# e .NET.' },
      jobs: { label: 'Processos em segundo plano', text: 'criei jobs com Hangfire e publicação de eventos.' },
      queries: { label: 'Desempenho', text: 'otimizo consultas ao banco de dados.' },
      documents: {
        label: 'Documentos',
        text: 'desenvolvi a geração de PDFs e planilhas em Laravel, com a biblioteca interna de exportação em PHP.',
      },
      delivery: {
        label: 'Entrega',
        text: 'trabalho com contêineres Docker, build e deploy de ambientes no Azure DevOps, com participação nas pipelines.',
      },
      team: { label: 'Equipe', text: 'trabalho em Scrum, com refinamentos, reviews e retrospectivas.' },
    },
    stack:
      'Angular, C#, .NET Core, ASP.NET, EF Core, Laravel, Node.js, Hangfire, Redis, Meilisearch, Docker, Azure DevOps, GitHub CI/CD, AWS S3',
  },
  nutrigenai: {
    name: 'NutrigenAI',
    role: 'Criador e único desenvolvedor',
    period: '2026 a hoje',
    links: [
      { label: 'nutrigenai.com.br', href: 'https://nutrigenai.com.br' },
      { label: 'App Store', href: 'https://apps.apple.com/br/app/nutrigenai/id6767260686' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.nutrigenai.app' },
    ],
    summary:
      'Aplicativo que monta cardápios personalizados com comida brasileira. Cuido do produto inteiro: domínio, API, web, mobile, infraestrutura e publicação nas lojas.',
    points: {
      api: {
        label: 'API',
        text: 'NestJS organizado por domínio, com a regra de negócio separada de HTTP e banco, limite de requisições por rota e migrações versionadas.',
      },
      queues: {
        label: 'Filas',
        text: 'BullMQ e Redis cuidam de e-mails, variações de dieta e importação de receitas fora do tempo de resposta da API.',
      },
      payments: {
        label: 'Pagamentos',
        text: 'Mercado Pago na web, com webhooks assinados e conciliação, e RevenueCat para as compras no aplicativo.',
      },
      app: {
        label: 'Aplicativo',
        text: 'React Native e Expo, publicado nas duas lojas, com notificações, entrada com Google e Apple e comando de voz.',
      },
      interface: {
        label: 'Interface',
        text: 'componentes próprios, animações com Reanimated e textos em português, inglês e espanhol.',
      },
      serverState: {
        label: 'Organização do código',
        text: 'pastas por domínio, telas finas e TanStack Query para os dados que vêm da API.',
      },
      search: {
        label: 'RAG',
        text: 'busca vetorial em Qdrant sobre as tabelas brasileiras TACO e TBCA, por nome técnico e popular, com troca de índice sem interrupção do serviço.',
      },
      reliableAi: {
        label: 'IA confiável',
        text: 'respostas do modelo validadas com Zod e regras determinísticas para compor as refeições. A regressão desses cálculos roda sem gastar tokens.',
      },
      aurora: {
        label: 'Assistente Aurora',
        text: 'chat com tool calling (LangChain e Gemini) que altera a dieta e gera receitas, além de reconhecer refeições por foto.',
      },
      aiCost: { label: 'Custo de IA', text: 'registro de custo por chamada, cotas por plano e modelos de reserva.' },
      tests: { label: 'Testes', text: 'mais de 2 mil arquivos de teste automatizado entre API e aplicativo.' },
      pipelines: {
        label: 'CI/CD',
        text: 'GitHub Actions publica API, web e aplicativo em desenvolvimento, homologação e produção, com atualização OTA do app.',
      },
      environments: {
        label: 'Ambientes',
        text: 'cada um tem a própria rede Docker, com banco, cache e filas isolados. Só o Traefik recebe o tráfego externo, com HTTPS.',
      },
      rollback: {
        label: 'Volta de versão',
        text: 'cada imagem é identificada pelo commit, o servidor guarda as três últimas e o procedimento está documentado.',
      },
    },
    stack: 'NestJS, Prisma, MySQL, Redis, BullMQ, Qdrant, Next.js, Expo, React Native, Docker, Traefik, Mercado Pago, RevenueCat',
  },
  inovahub: {
    name: 'InovaHub 3D',
    role: 'Criador e único desenvolvedor',
    period: 'out. 2026 a hoje',
    links: [{ label: 'inovahub3d.com.br', href: 'https://inovahub3d.com.br' }],
    summary: 'Loja virtual e sistema de gestão para impressão 3D, com pedidos, preços, estoque, produção e financeiro.',
    points: {
      monorepo: {
        label: 'Monorepo',
        text: 'loja e painel em Next.js, API em NestJS e worker em Python, com tipos e componentes compartilhados.',
      },
      interface: {
        label: 'Loja e painel',
        text: 'dois aplicativos em Next.js que compartilham componentes, tipos e tokens de design.',
      },
      ecommerce: {
        label: 'E-commerce',
        text: 'checkout e reembolso com Mercado Pago, frete com SuperFrete, contas de cliente e fila de e-mails.',
      },
      mcp: {
        label: 'Servidores MCP',
        text: 'criei dois. Um dá a agentes acesso só de leitura a catálogo, pedidos e estoque, sem dados de contato nem custos. O outro opera três programas de fatiamento 3D.',
      },
      luma: {
        label: 'Assistente Luma',
        text: 'busca e compara produtos por tool calling, responde com dados do catálogo e tem limite de gasto de tokens por visitante.',
      },
      planning: {
        label: 'Planejamento com IA',
        text: 'recomenda e compara formas de imprimir cada peça, com um worker Python em Docker que analisa, gera e fatia modelos 3D.',
      },
      pipelines: {
        label: 'CI/CD',
        text: 'tipos, lint, testes e build precisam passar antes de as imagens chegarem ao servidor.',
      },
      supplyChain: {
        label: 'Segurança da entrega',
        text: 'Gitleaks procura segredos no código, imagens e actions são fixadas por hash e o Dependabot propõe as atualizações.',
      },
      edge: {
        label: 'Entrada do tráfego',
        text: 'Cloudflare e Traefik, com TLS, cabeçalhos de segurança, limite de requisições e firewall que só aceita acesso web vindo da Cloudflare.',
      },
      health: {
        label: 'Disponibilidade',
        text: 'verificações de saúde fazem o Traefik enviar visitas apenas a contêineres prontos.',
      },
    },
    stack: 'Next.js, NestJS, Prisma, PostgreSQL, Redis, Python, Docker, Traefik, Turborepo, Cloudflare R2',
  },
  kedalion: {
    name: 'Kedalion Tech',
    role: 'Fundador e engenheiro de software',
    period: '2026 a hoje',
    links: [{ label: 'kedalion.tech', href: 'https://kedalion.tech' }],
    summary: 'Minha empresa de sistemas sob medida, automações e agentes de IA.',
    points: {
      site: { label: 'Site', text: 'Next.js em português, inglês e espanhol, com ferramentas gratuitas de QR Code e Pix.' },
      accessibility: { label: 'Qualidade', text: 'testes de ponta a ponta com Playwright e de acessibilidade com axe.' },
      designSystem: { label: 'Marca', text: 'criei a identidade, os tokens e o design system.' },
    },
    stack: 'Next.js, React, TypeScript, Tailwind CSS, Playwright',
  },
  agents: {
    summary: 'Método que uso nos meus produtos: defino a especificação e o critério de pronto, agentes executam e eu reviso.',
    points: {
      harness: {
        label: 'Harness próprio',
        text: 'regras versionadas em AGENTS.md, 15 subagentes especializados e mais de 30 skills em três repositórios.',
      },
      guardrails: {
        label: 'Proteções automáticas',
        text: 'hooks bloqueiam comandos destrutivos de Git e mudanças inseguras no banco, e verificam os tipos a cada edição.',
      },
      verification: {
        label: 'Verificação',
        text: 'um agente separado confere a entrega contra o plano e o código, sem confiar no relato de quem executou.',
      },
    },
  },
  earlier: {
    name: 'UNECT Jr.',
    role: 'Desenvolvedor full stack e assessor de marketing',
    period: 'Híbrido, 2021 a 2023',
    summary:
      'Empresa júnior de software da UTFPR. Desenvolvi projetos web sob demanda em equipe Scrum e atuei em marketing e identidade visual.',
  },
  skills: {
    ai: {
      label: 'IA em produto',
      text: 'RAG, busca vetorial (Qdrant), embeddings, tool calling, servidores MCP, LangChain, Google Gemini, saída estruturada (Zod), controle de custo de tokens',
    },
    agents: { label: 'Engenharia com agentes', text: 'Claude Code, Codex, subagentes, skills, hooks, Spec-Driven Development (SDD)' },
    backEnd: {
      label: 'Back-end',
      text: 'C#, .NET Core, ASP.NET Core, EF Core, Node.js, TypeScript, NestJS, Express, Laravel (PHP), Python',
    },
    frontEnd: { label: 'Front-end e mobile', text: 'Angular, React, Next.js, React Native, Expo, TypeScript, Tailwind CSS' },
    data: { label: 'Dados e filas', text: 'SQL Server, MySQL, PostgreSQL, Prisma, Redis, Hangfire, BullMQ, Meilisearch' },
    infra: {
      label: 'Infraestrutura',
      text: 'Docker, Azure DevOps, GitHub Actions, CI/CD, Traefik, Cloudflare, Linux (VPS), AWS S3',
    },
    quality: { label: 'Qualidade e arquitetura', text: 'Jest, Playwright, DDD, Clean Architecture, SOLID, Scrum' },
  },
  education: [
    { course: 'Análise e Desenvolvimento de Sistemas', school: 'Infnet', period: '2024 a 2026, concluído' },
    { course: 'Engenharia de Computação', school: 'UTFPR', period: '2020 a 2024, não concluído' },
    { course: 'Técnico em Informática para Internet', school: 'ETEC', period: '2018 a 2019' },
  ],
  languages: [
    { label: 'Português', text: 'nativo' },
    { label: 'Inglês', text: 'avançado (leitura, escrita e conversação)' },
  ],
};
