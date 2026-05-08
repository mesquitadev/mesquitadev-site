export type StackGroup = {
  titlePT: string;
  titleEN: string;
  items: string[];
};

export const STACK: StackGroup[] = [
  {
    titlePT: "Backend & Arquitetura",
    titleEN: "Backend & Architecture",
    items: ["Java 21", "Spring Boot", "Quarkus", "Microservices", "Hexagonal", "Clean Arch", "Kafka", "RabbitMQ", "REST", "gRPC"],
  },
  {
    titlePT: "Frontend & Mobile",
    titleEN: "Frontend & Mobile",
    items: ["React 18", "Next.js", "Angular", "React Native", "TypeScript", "Module Federation", "Tailwind", "Storybook"],
  },
  {
    titlePT: "Plataforma & Cloud",
    titleEN: "Platform & Cloud",
    items: ["Kubernetes", "ArgoCD", "OpenShift", "Jenkins", "Docker", "Azure", "AWS", "GCP", "Terraform"],
  },
  {
    titlePT: "Observabilidade",
    titleEN: "Observability",
    items: ["OpenTelemetry", "Jaeger", "Zipkin", "Grafana", "Prometheus", "Loki", "Elastic / ELK", "Kibana", "New Relic", "Sentry"],
  },
  {
    titlePT: "Dados & Persistência",
    titleEN: "Data & Persistence",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Liquibase", "Flyway"],
  },
  {
    titlePT: "Práticas",
    titleEN: "Practices",
    items: ["DDD", "TDD", "Code Review", "Mentoria", "CI/CD", "Design Systems", "Acessibilidade W3C"],
  },
];

export type TimelineItem = {
  period: string;
  rolePT: string;
  roleEN: string;
  company: string;
  descPT: string;
  descEN: string;
};

export const TIMELINE: TimelineItem[] = [
  {
    period: "jan/2025 — atual",
    rolePT: "Tech Lead · Senior Software Engineer",
    roleEN: "Tech Lead · Senior Software Engineer",
    company: "AlphaTech IA · Consultoria",
    descPT: "Lidero 5 produtos simultâneos (energia, governo, food service, construção civil). Defino arquitetura, padrões de código e observabilidade end-to-end.",
    descEN: "Leading 5 concurrent products (energy, government, food service, construction). Set architecture, code standards and end-to-end observability.",
  },
  {
    period: "mai/2025 — fev/2026",
    rolePT: "Senior Software Engineer",
    roleEN: "Senior Software Engineer",
    company: "Pulse · Grupo Mateus",
    descPT: "Atuei no WMS dos centros de distribuição, evoluindo módulos críticos de operação logística com foco em resiliência e throughput.",
    descEN: "Worked on the WMS for distribution centers, evolving critical logistics modules with focus on resilience and throughput.",
  },
  {
    period: "2022 — 2025",
    rolePT: "Software Engineer",
    roleEN: "Software Engineer",
    company: "IBM · Banco do Brasil & Bradesco",
    descPT: "Microsserviços em Java/Spring para sistemas core bancários — alto volume, ambiente regulado, deploy via OpenShift e Jenkins.",
    descEN: "Java/Spring microservices for core banking systems — high volume, regulated environment, deployment via OpenShift and Jenkins.",
  },
  {
    period: "2020 — 2022",
    rolePT: "Full-Stack Developer",
    roleEN: "Full-Stack Developer",
    company: "CreativeCode · Consultoria",
    descPT: "Desenvolvimento full-stack em React, Node e Java para clientes de e-commerce, edtech e logística.",
    descEN: "Full-stack development in React, Node and Java for clients in e-commerce, edtech and logistics.",
  },
];

export type Project = {
  slug: string;
  tag: string;
  titlePT: string;
  titleEN: string;
  descPT: string;
  descEN: string;
  stack: string[];
  rolePT?: string;
  roleEN?: string;
  period?: string;
  client?: string;
  sectorPT?: string;
  sectorEN?: string;
  longPT?: string[];
  longEN?: string[];
  highlightsPT?: string[];
  highlightsEN?: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "governeai",
    tag: "Lead",
    titlePT: "GoverneAI",
    titleEN: "GoverneAI",
    descPT: "Plataforma de gestão para órgãos públicos. Liderei o projeto definindo arquitetura, escopo e roadmap de entregas.",
    descEN: "Government management platform. Led the project defining architecture, scope and delivery roadmap.",
    stack: ["Java", "Spring", "React", "Postgres", "Kubernetes"],
    rolePT: "Tech Lead · Project Manager",
    roleEN: "Tech Lead · Project Manager",
    period: "2025 — atual",
    client: "AlphaTech IA",
    sectorPT: "Governo",
    sectorEN: "Government",
    longPT: [
      "Plataforma SaaS para órgãos públicos automatizarem gestão de processos administrativos, contratos e indicadores estratégicos.",
      "Liderei o projeto desde a descoberta até produção: defini arquitetura, escopo, roadmap e padrões de entrega para um time multidisciplinar.",
      "Foco em compliance, auditoria e disponibilidade — requisitos não-negociáveis em ambiente público.",
    ],
    longEN: [
      "SaaS platform that helps government agencies automate administrative processes, contracts and strategic indicators.",
      "I led the project from discovery to production: architecture, scope, roadmap and delivery standards for a multidisciplinary team.",
      "Focus on compliance, auditability and availability — non-negotiable requirements in the public sector.",
    ],
    highlightsPT: [
      "Arquitetura distribuída em Kubernetes com observabilidade end-to-end",
      "Padrões de auditoria e trilha de mudanças em todos os fluxos sensíveis",
      "Roadmap entregue com previsibilidade trimestre a trimestre",
    ],
    highlightsEN: [
      "Distributed architecture on Kubernetes with end-to-end observability",
      "Auditing and change-trail patterns across all sensitive flows",
      "Roadmap delivered predictably quarter by quarter",
    ],
  },
  {
    slug: "smartobra-360",
    tag: "Lead",
    titlePT: "SmartObra 360",
    titleEN: "SmartObra 360",
    descPT: "Sistema de gestão para construção civil. Atuei como gerente de projeto, conduzindo time multidisciplinar e stakeholders.",
    descEN: "Construction management system. Acted as project manager, leading multidisciplinary team and stakeholders.",
    stack: ["Next.js", "Spring", "Postgres", "ArgoCD"],
    rolePT: "Project Manager · Tech Lead",
    roleEN: "Project Manager · Tech Lead",
    period: "2025 — atual",
    client: "AlphaTech IA",
    sectorPT: "Construção civil",
    sectorEN: "Construction",
    longPT: [
      "Sistema 360° para gestão de obras: cronograma, medição, orçamento, equipes em campo e relatórios diários.",
      "Atuei como gerente de projeto e tech lead, conduzindo squad multidisciplinar e stakeholders do cliente.",
      "Entregas em GitOps com ArgoCD, ambientes isolados por cliente e onboarding de novas obras em horas.",
    ],
    longEN: [
      "360° construction management system: scheduling, measurement, budget, field teams and daily reports.",
      "Acted as project manager and tech lead, leading a multidisciplinary squad and client stakeholders.",
      "GitOps delivery with ArgoCD, per-client isolated environments and onboarding of new sites in hours.",
    ],
    highlightsPT: [
      "GitOps com ArgoCD e ambientes isolados por cliente",
      "Front-end em Next.js com renderização otimizada para campo",
      "Integração com sistemas de ERP do cliente",
    ],
    highlightsEN: [
      "GitOps with ArgoCD and per-client isolated environments",
      "Next.js front-end optimized for field use",
      "Integration with client ERP systems",
    ],
  },
  {
    slug: "sigma",
    tag: "Dev",
    titlePT: "SIGMA",
    titleEN: "SIGMA",
    descPT: "Sistema de gestão de materiais para o setor de energia (Equatorial). Desenvolvimento full-stack com observabilidade end-to-end.",
    descEN: "Materials management system for the energy sector (Equatorial). Full-stack development with end-to-end observability.",
    stack: ["Java", "Spring", "React", "Kafka", "OpenTelemetry"],
    rolePT: "Senior Software Engineer",
    roleEN: "Senior Software Engineer",
    period: "2024 — 2025",
    client: "Equatorial Energia",
    sectorPT: "Energia",
    sectorEN: "Energy",
    longPT: [
      "Sistema de gestão de materiais e suprimentos da operação de energia, integrado com almoxarifado, ordens de serviço e logística.",
      "Atuei como engenheiro full-stack: APIs em Spring, eventos via Kafka e front-end em React.",
      "Implementei OpenTelemetry para tracing distribuído, reduzindo o tempo de diagnóstico de incidentes em ambiente crítico.",
    ],
    longEN: [
      "Materials and supplies management for energy operations — integrated with warehouse, work orders and logistics.",
      "Worked as full-stack engineer: Spring APIs, Kafka events and React front-end.",
      "Implemented OpenTelemetry for distributed tracing, cutting incident diagnosis time in a critical environment.",
    ],
    highlightsPT: [
      "Tracing distribuído com OpenTelemetry → diagnóstico mais rápido",
      "Eventos assíncronos via Kafka entre os domínios",
      "Cobertura de testes em rotinas críticas de movimentação",
    ],
    highlightsEN: [
      "Distributed tracing with OpenTelemetry → faster diagnosis",
      "Async events via Kafka across domains",
      "Test coverage on critical inventory routines",
    ],
  },
  {
    slug: "eprod",
    tag: "Dev",
    titlePT: "EPROD",
    titleEN: "EPROD",
    descPT: "Sistema de medição de performance e produtividade operacional. Pipelines de dados em tempo real e dashboards executivos.",
    descEN: "Operational performance and productivity measurement system. Real-time data pipelines and executive dashboards.",
    stack: ["Java", "Spring", "React", "Grafana", "Prometheus"],
    rolePT: "Senior Software Engineer",
    roleEN: "Senior Software Engineer",
    period: "2024 — 2025",
    client: "Equatorial Energia",
    sectorPT: "Energia",
    sectorEN: "Energy",
    longPT: [
      "Plataforma para medir performance e produtividade das operações de campo — pipelines em tempo real e dashboards executivos.",
      "Métricas e indicadores em Prometheus + Grafana, com alertas operacionais para o time de campo.",
      "Backend em Spring para ingestão e agregação, front-end em React para visualizações executivas.",
    ],
    longEN: [
      "Platform to measure field operations' performance and productivity — real-time pipelines and executive dashboards.",
      "Metrics and indicators in Prometheus + Grafana, with operational alerts for the field team.",
      "Spring backend for ingestion and aggregation, React front-end for executive visualizations.",
    ],
    highlightsPT: [
      "Métricas em tempo real com Prometheus + Grafana",
      "Alertas operacionais que entram na rotina do time de campo",
      "Dashboards executivos com SLA em produção",
    ],
    highlightsEN: [
      "Real-time metrics with Prometheus + Grafana",
      "Operational alerts integrated into the field team's routine",
      "Executive dashboards with production SLA",
    ],
  },
  {
    slug: "menufacil",
    tag: "Dev",
    titlePT: "Menufácil",
    titleEN: "Menufácil",
    descPT: "Solução para food service. Desenvolvi módulos de cardápio digital, pedidos e integração com PDV.",
    descEN: "Food service solution. Developed digital menu, orders and POS integration modules.",
    stack: ["React Native", "Next.js", "Node", "Postgres"],
    rolePT: "Full-Stack Developer",
    roleEN: "Full-Stack Developer",
    period: "2023 — 2024",
    client: "AlphaTech IA",
    sectorPT: "Food service",
    sectorEN: "Food service",
    longPT: [
      "Solução completa para food service: cardápio digital, pedidos no salão, integração com PDV e gestão dos itens.",
      "App em React Native para o cliente final e painel administrativo em Next.js.",
      "Backend em Node/Postgres com integrações de PDV e meios de pagamento.",
    ],
    longEN: [
      "End-to-end food service solution: digital menu, in-room orders, POS integration and item management.",
      "React Native app for end customers and Next.js admin dashboard.",
      "Node/Postgres backend with POS and payment integrations.",
    ],
    highlightsPT: [
      "Cardápio digital com sincronização em tempo real",
      "Integração com PDV e meios de pagamento",
      "Painel administrativo em Next.js com SSR",
    ],
    highlightsEN: [
      "Digital menu with real-time sync",
      "POS and payment provider integration",
      "Next.js admin panel with SSR",
    ],
  },
  {
    slug: "core-bancario-ibm",
    tag: "Bank",
    titlePT: "Core Bancário · IBM",
    titleEN: "Core Banking · IBM",
    descPT: "Microsserviços para Banco do Brasil e Bradesco. Alta criticidade, ambiente regulado, foco em throughput e resiliência.",
    descEN: "Microservices for Banco do Brasil and Bradesco. High criticality, regulated environment, focus on throughput and resilience.",
    stack: ["Java", "Spring", "Kafka", "OpenShift", "Jenkins"],
    rolePT: "Software Engineer",
    roleEN: "Software Engineer",
    period: "2022 — 2025",
    client: "IBM",
    sectorPT: "Financeiro",
    sectorEN: "Financial",
    longPT: [
      "Microsserviços em Java/Spring para sistemas core bancários do Banco do Brasil e Bradesco.",
      "Ambiente regulado, alto volume e janelas de manutenção restritas — foco em throughput, resiliência e idempotência.",
      "Pipeline de entrega via Jenkins e deploy em OpenShift, com observabilidade obrigatória por compliance.",
    ],
    longEN: [
      "Java/Spring microservices for Banco do Brasil and Bradesco core banking systems.",
      "Regulated environment, high volume and tight maintenance windows — focus on throughput, resilience and idempotency.",
      "Delivery pipeline via Jenkins and deployment on OpenShift, with mandatory observability for compliance.",
    ],
    highlightsPT: [
      "Padrões de resiliência: circuit breaker, bulkhead, idempotência",
      "Deploy em OpenShift com pipelines Jenkins",
      "Eventos via Kafka entre serviços críticos",
    ],
    highlightsEN: [
      "Resilience patterns: circuit breaker, bulkhead, idempotency",
      "OpenShift deployment with Jenkins pipelines",
      "Kafka events between critical services",
    ],
  },
];

export const getProjectBySlug = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);

export type WritingPost = {
  date: string;
  titlePT: string;
  titleEN: string;
  descPT: string;
  descEN: string;
};

export const WRITING: WritingPost[] = [
  {
    date: "2026.04",
    titlePT: "Como eu desenho microsserviços que não caem às 3 da manhã",
    titleEN: "How I design microservices that don't crash at 3 AM",
    descPT: "Os padrões que aprendi na marra — circuit breaker, bulkhead e idempotência — e como eu aplico no dia a dia.",
    descEN: "The patterns I learned the hard way — circuit breaker, bulkhead and idempotency — and how I apply them daily.",
  },
  {
    date: "2026.02",
    titlePT: "Por que eu não abro mão de observabilidade desde o dia um",
    titleEN: "Why I never compromise on observability from day one",
    descPT: "Conto como tracing distribuído já me salvou de incidentes que demorariam dias pra resolver no escuro.",
    descEN: "I share how distributed tracing has saved me from incidents that would've taken days to debug blind.",
  },
  {
    date: "2025.11",
    titlePT: "Liderando 5 produtos ao mesmo tempo sem perder o sono",
    titleEN: "Leading 5 products at once without losing sleep",
    descPT: "Como eu organizo squads, padrões e cerimônias quando sou o ponto de convergência técnico do time.",
    descEN: "How I organize squads, standards and rituals when I'm the team's technical convergence point.",
  },
];
