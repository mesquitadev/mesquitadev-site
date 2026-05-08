// Stack data
window.SITE_STACK = [
  {
    titlePT: "Backend & Arquitetura", titleEN: "Backend & Architecture",
    items: ["Java 21","Spring Boot","Quarkus","Microservices","Hexagonal","Clean Arch","Kafka","RabbitMQ","REST","gRPC"]
  },
  {
    titlePT: "Frontend & Mobile", titleEN: "Frontend & Mobile",
    items: ["React 18","Next.js","Angular","React Native","TypeScript","Module Federation","Tailwind","Storybook"]
  },
  {
    titlePT: "Plataforma & Cloud", titleEN: "Platform & Cloud",
    items: ["Kubernetes","ArgoCD","OpenShift","Jenkins","Docker","Azure","AWS","GCP","Terraform"]
  },
  {
    titlePT: "Observabilidade", titleEN: "Observability",
    items: ["OpenTelemetry","Jaeger","Zipkin","Grafana","Prometheus","Loki","Elastic / ELK","Kibana","New Relic","Sentry"]
  },
  {
    titlePT: "Dados & Persistência", titleEN: "Data & Persistence",
    items: ["PostgreSQL","MySQL","MongoDB","Redis","Elasticsearch","Liquibase","Flyway"]
  },
  {
    titlePT: "Práticas", titleEN: "Practices",
    items: ["DDD","TDD","Code Review","Mentoria","CI/CD","Design Systems","Acessibilidade W3C"]
  },
];

// Timeline
window.SITE_TIMELINE = [
  {
    period: "jan/2025 — atual",
    rolePT: "Tech Lead · Senior Software Engineer", roleEN: "Tech Lead · Senior Software Engineer",
    company: "AlphaTech IA · Consultoria",
    descPT: "Lidero 5 produtos simultâneos (energia, governo, food service, construção civil). Defino arquitetura, padrões de código e observabilidade end-to-end.",
    descEN: "Leading 5 concurrent products (energy, government, food service, construction). Set architecture, code standards and end-to-end observability."
  },
  {
    period: "mai/2025 — fev/2026",
    rolePT: "Senior Software Engineer", roleEN: "Senior Software Engineer",
    company: "Pulse · Grupo Mateus",
    descPT: "Atuei no WMS dos centros de distribuição, evoluindo módulos críticos de operação logística com foco em resiliência e throughput.",
    descEN: "Worked on the WMS for distribution centers, evolving critical logistics modules with focus on resilience and throughput."
  },
  {
    period: "2022 — 2025",
    rolePT: "Software Engineer", roleEN: "Software Engineer",
    company: "IBM · Banco do Brasil & Bradesco",
    descPT: "Microsserviços em Java/Spring para sistemas core bancários — alto volume, ambiente regulado, deploy via OpenShift e Jenkins.",
    descEN: "Java/Spring microservices for core banking systems — high volume, regulated environment, deployment via OpenShift and Jenkins."
  },
  {
    period: "2020 — 2022",
    rolePT: "Full-Stack Developer", roleEN: "Full-Stack Developer",
    company: "CreativeCode · Consultoria",
    descPT: "Desenvolvimento full-stack em React, Node e Java para clientes de e-commerce, edtech e logística.",
    descEN: "Full-stack development in React, Node and Java for clients in e-commerce, edtech and logistics."
  },
];

// Projects
window.SITE_PROJECTS = [
  {
    tag: "Lead",
    titlePT: "GoverneAI", titleEN: "GoverneAI",
    descPT: "Plataforma de gestão para órgãos públicos. Liderei o projeto definindo arquitetura, escopo e roadmap de entregas.",
    descEN: "Government management platform. Led the project defining architecture, scope and delivery roadmap.",
    stack: ["Java","Spring","React","Postgres","Kubernetes"]
  },
  {
    tag: "Lead",
    titlePT: "SmartObra 360", titleEN: "SmartObra 360",
    descPT: "Sistema de gestão para construção civil. Atuei como gerente de projeto, conduzindo time multidisciplinar e stakeholders.",
    descEN: "Construction management system. Acted as project manager, leading multidisciplinary team and stakeholders.",
    stack: ["Next.js","Spring","Postgres","ArgoCD"]
  },
  {
    tag: "Dev",
    titlePT: "SIGMA", titleEN: "SIGMA",
    descPT: "Sistema de gestão de materiais para o setor de energia (Equatorial). Desenvolvimento full-stack com observabilidade end-to-end.",
    descEN: "Materials management system for the energy sector (Equatorial). Full-stack development with end-to-end observability.",
    stack: ["Java","Spring","React","Kafka","OpenTelemetry"]
  },
  {
    tag: "Dev",
    titlePT: "EPROD", titleEN: "EPROD",
    descPT: "Sistema de medição de performance e produtividade operacional. Pipelines de dados em tempo real e dashboards executivos.",
    descEN: "Operational performance and productivity measurement system. Real-time data pipelines and executive dashboards.",
    stack: ["Java","Spring","React","Grafana","Prometheus"]
  },
  {
    tag: "Dev",
    titlePT: "Menufácil", titleEN: "Menufácil",
    descPT: "Solução para food service. Desenvolvi módulos de cardápio digital, pedidos e integração com PDV.",
    descEN: "Food service solution. Developed digital menu, orders and POS integration modules.",
    stack: ["React Native","Next.js","Node","Postgres"]
  },
  {
    tag: "Bank",
    titlePT: "Core Bancário · IBM", titleEN: "Core Banking · IBM",
    descPT: "Microsserviços para Banco do Brasil e Bradesco. Alta criticidade, ambiente regulado, foco em throughput e resiliência.",
    descEN: "Microservices for Banco do Brasil and Bradesco. High criticality, regulated environment, focus on throughput and resilience.",
    stack: ["Java","Spring","Kafka","OpenShift","Jenkins"]
  },
];

// Writing (primeira pessoa, placeholder)
window.SITE_WRITING = [
  {
    date: "2026.04",
    titlePT: "Como eu desenho microsserviços que não caem às 3 da manhã",
    titleEN: "How I design microservices that don't crash at 3 AM",
    descPT: "Os padrões que aprendi na marra — circuit breaker, bulkhead e idempotência — e como eu aplico no dia a dia.",
    descEN: "The patterns I learned the hard way — circuit breaker, bulkhead and idempotency — and how I apply them daily."
  },
  {
    date: "2026.02",
    titlePT: "Por que eu não abro mão de observabilidade desde o dia um",
    titleEN: "Why I never compromise on observability from day one",
    descPT: "Conto como tracing distribuído já me salvou de incidentes que demorariam dias pra resolver no escuro.",
    descEN: "I share how distributed tracing has saved me from incidents that would've taken days to debug blind."
  },
  {
    date: "2025.11",
    titlePT: "Liderando 5 produtos ao mesmo tempo sem perder o sono",
    titleEN: "Leading 5 products at once without losing sleep",
    descPT: "Como eu organizo squads, padrões e cerimônias quando sou o ponto de convergência técnico do time.",
    descEN: "How I organize squads, standards and rituals when I'm the team's technical convergence point."
  },
];
