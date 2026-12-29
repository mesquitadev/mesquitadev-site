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
    items: ["Kubernetes", "ArgoCD", "OpenShift", "Jenkins", "Docker", "Azure", "AWS", "GCP", "Terraform", "Git", "GitHub"],
  },
  {
    titlePT: "Observabilidade",
    titleEN: "Observability",
    items: ["OpenTelemetry", "Jaeger", "Zipkin", "Grafana", "Prometheus", "Loki", "Elastic / ELK", "Kibana", "New Relic", "Sentry"],
  },
  {
    titlePT: "Dados & Persistência",
    titleEN: "Data & Persistence",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Liquibase", "Flyway", "Oracle", "Snowflake"],
  },
  {
    titlePT: "Práticas",
    titleEN: "Practices",
    items: ["DDD", "TDD", "Code Review", "Mentoria", "CI/CD", "Design Systems", "Figma", "Acessibilidade W3C"],
  },
];

export type TimelineItem = {
  period: string;
  periodEN: string;
  rolePT: string;
  roleEN: string;
  company: string;
  descPT: string;
  descEN: string;
};

export const TIMELINE: TimelineItem[] = [
  {
    "period": "out/2024 — atual",
    "periodEN": "Oct 2024 — present",
    "rolePT": "Tech Lead",
    "roleEN": "Tech Lead",
    "company": "MaisTech Tecnologia",
    "descPT": "Liderança técnica de cinco produtos. Arquitetura de microsserviços, revisão de código, mentoria, CI/CD e observabilidade com Java, Spring Boot, React, Node.js, PostgreSQL e Kubernetes.",
    "descEN": "Technical leadership across five products. Microservice architecture, code review, mentoring, CI/CD and observability using Java, Spring Boot, React, Node.js, PostgreSQL and Kubernetes."
  },
  {
    "period": "mai/2025 — fev/2026",
    "periodEN": "May 2025 — Feb 2026",
    "rolePT": "Engenheiro de Software Sênior",
    "roleEN": "Senior Software Engineer",
    "company": "Pulse · Grupo Mateus",
    "descPT": "Evolução do WMS de centros de distribuição com Java 8/11/17/21, Angular, React Native e Qt. Modernização de infraestrutura híbrida com Kubernetes/Rancher, ArgoCD e Jenkins.",
    "descEN": "Evolved distribution center WMS using Java 8/11/17/21, Angular, React Native and Qt. Modernized hybrid infrastructure with Kubernetes/Rancher, ArgoCD and Jenkins."
  },
  {
    "period": "set/2022 — jul/2025",
    "periodEN": "Sep 2022 — Jul 2025",
    "rolePT": "Engenheiro de Software",
    "roleEN": "Software Engineer",
    "company": "IBM Consulting",
    "descPT": "Frameworks web utilizados por dezenas de squads, microfrontends com Module Federation e integração com sistemas legados. Soluções Java/Spring, Quarkus e deploy em OpenShift e Azure.",
    "descEN": "Web frameworks used by dozens of squads, microfrontends with Module Federation and legacy system integration. Java/Spring and Quarkus solutions deployed on OpenShift and Azure."
  },
  {
    "period": "jul/2022 — set/2022",
    "periodEN": "Jul 2022 — Sep 2022",
    "rolePT": "Engenheiro de Software",
    "roleEN": "Software Engineer",
    "company": "CreativeCode",
    "descPT": "Aplicações web com React, Next.js e Node.js; acessibilidade, serviços AWS e pipelines BuddyWorks.",
    "descEN": "Web applications using React, Next.js and Node.js; accessibility, AWS services and BuddyWorks pipelines."
  },
  {
    "period": "mar/2021 — mai/2022",
    "periodEN": "Mar 2021 — May 2022",
    "rolePT": "Engenheiro de Software",
    "roleEN": "Software Engineer",
    "company": "Dock",
    "descPT": "Módulos financeiros da plataforma Iris: contas, faturas, contestação e autorização. Java/Spring, JPA, Hibernate, Kafka, RabbitMQ, React/Redux e Kubernetes.",
    "descEN": "Financial modules of the Iris platform: accounts, invoices, disputes and authorization. Java/Spring, JPA, Hibernate, Kafka, RabbitMQ, React/Redux and Kubernetes."
  },
  {
    "period": "jun/2019 — set/2020",
    "periodEN": "Jun 2019 — Sep 2020",
    "rolePT": "Estagiário de Desenvolvimento Full-Stack",
    "roleEN": "Full-Stack Development Intern",
    "company": "Pulse",
    "descPT": "APIs e aplicações web/mobile com Java/Spring, React e React Native. Publicação de aplicativos Android e iOS; manutenção de aplicações Python.",
    "descEN": "Web and mobile applications and APIs using Java/Spring, React and React Native. Android and iOS app releases; Python application maintenance."
  },
  {
    "period": "fev/2019 — ago/2020",
    "periodEN": "Feb 2019 — Aug 2020",
    "rolePT": "CTO / Cofundador",
    "roleEN": "CTO / Co-founder",
    "company": "Eyetech",
    "descPT": "MVP de visão computacional para controle de acesso, com Laravel, Vue.js, Node.js, Python e Google Cloud. Startup finalista TOP 3 do PROLIDER.",
    "descEN": "Computer vision MVP for access control using Laravel, Vue.js, Node.js, Python and Google Cloud. TOP 3 finalist in PROLIDER."
  }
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
    "slug": "governeai",
    "tag": "Lead",
    "titlePT": "GoverneAI",
    "titleEN": "GoverneAI",
    "descPT": "Plataforma de gestão de processos administrativos, contratos e indicadores.",
    "descEN": "Platform for managing administrative processes, contracts and indicators.",
    "stack": [
      "Java",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Kubernetes"
    ],
    "rolePT": "Tech Lead",
    "roleEN": "Tech Lead",
    "sectorPT": "Governo",
    "sectorEN": "Government",
    "longPT": [
      "Órgãos públicos precisam organizar processos administrativos e indicadores com clareza, disponibilidade e trilhas de auditoria.",
      "Liderei decisões de arquitetura, escopo, roadmap e padrões técnicos de entrega para o time."
    ],
    "longEN": [
      "Public organizations need clear workflows and indicators, availability and audit trails.",
      "I led architectural decisions, scope, roadmap and technical delivery standards for the team."
    ],
    "highlightsPT": [
      "Arquitetura Java/Spring e React",
      "Persistência PostgreSQL",
      "Plataforma Kubernetes e observabilidade"
    ],
    "highlightsEN": [
      "Java/Spring and React architecture",
      "PostgreSQL persistence",
      "Kubernetes platform and observability"
    ]
  },
  {
    "slug": "smartobra-360",
    "tag": "Lead",
    "titlePT": "SmartObra 360",
    "titleEN": "SmartObra 360",
    "descPT": "Sistema de gestão de obras, cronograma, medição e relatórios de campo.",
    "descEN": "Construction management system for scheduling, measurement and field reports.",
    "stack": [
      "Next.js",
      "Spring Boot",
      "PostgreSQL",
      "ArgoCD"
    ],
    "rolePT": "Tech Lead · Project Manager",
    "roleEN": "Tech Lead · Project Manager",
    "sectorPT": "Construção civil",
    "sectorEN": "Construction",
    "longPT": [
      "Projetos de construção precisam acompanhar execução, equipes, evidências e medições em um fluxo claro para quem está no escritório e em campo.",
      "Atuei na gestão do projeto e arquitetura, coordenando um time multidisciplinar e ajudando a evoluir os fluxos de gestão de obras."
    ],
    "longEN": [
      "Construction projects need clear tracking of execution, teams, evidence and measurements for office and field teams.",
      "I managed the project and its architecture, coordinating a multidisciplinary team and improving construction workflows."
    ],
    "highlightsPT": [
      "Interfaces em Next.js",
      "Backend Spring e PostgreSQL",
      "Entrega GitOps com ArgoCD"
    ],
    "highlightsEN": [
      "Next.js interfaces",
      "Spring backend and PostgreSQL",
      "GitOps delivery with ArgoCD"
    ]
  },
  {
    "slug": "sigma",
    "tag": "Dev",
    "titlePT": "SIGMA",
    "titleEN": "SIGMA",
    "descPT": "Gestão de materiais e suprimentos para operações de energia.",
    "descEN": "Materials and supplies management for energy operations.",
    "stack": [
      "Java",
      "Spring Boot",
      "React",
      "Kafka",
      "OpenTelemetry"
    ],
    "rolePT": "Senior Software Engineer",
    "roleEN": "Senior Software Engineer",
    "sectorPT": "Energia",
    "sectorEN": "Energy",
    "longPT": [
      "A gestão de materiais envolve almoxarifados, ordens de serviço e rotinas de logística operacional. O produto conecta informações necessárias às equipes de campo e gestão.",
      "Atuei em desenvolvimento full-stack, construindo APIs Spring, eventos Kafka e interfaces React, com observabilidade por tracing distribuído."
    ],
    "longEN": [
      "Materials management covers warehouses, work orders and operational logistics. The product connects information used by field and management teams.",
      "I worked on full-stack development, building Spring APIs, Kafka events and React interfaces with distributed tracing."
    ],
    "highlightsPT": [
      "APIs Spring Boot para rotinas operacionais",
      "Eventos assíncronos e integração de domínios",
      "Observabilidade com OpenTelemetry"
    ],
    "highlightsEN": [
      "Spring Boot APIs for operational workflows",
      "Asynchronous events and domain integration",
      "OpenTelemetry observability"
    ]
  },
  {
    "slug": "eprod",
    "tag": "Dev",
    "titlePT": "EPROD",
    "titleEN": "EPROD",
    "descPT": "Plataforma de indicadores de performance e produtividade operacional.",
    "descEN": "Operational performance and productivity indicators platform.",
    "stack": [
      "Java",
      "Spring Boot",
      "React",
      "Grafana",
      "Prometheus"
    ],
    "rolePT": "Senior Software Engineer",
    "roleEN": "Senior Software Engineer",
    "sectorPT": "Energia",
    "sectorEN": "Energy",
    "longPT": [
      "Operações em campo exigem dados acessíveis para acompanhar volume, performance e produtividade. O sistema oferece visualizações para análise e acompanhamento.",
      "Desenvolvimento do backend para ingestão e agregação de dados, da interface executiva e evolução dos indicadores operacionais."
    ],
    "longEN": [
      "Field operations need accessible data to track volume, performance and productivity. The system provides analytical views.",
      "I worked on backend data ingestion and aggregation, executive interfaces and the evolution of operational indicators."
    ],
    "highlightsPT": [
      "Serviços Java/Spring para dados operacionais",
      "Interfaces React para visualização",
      "Métricas e observabilidade com Grafana e Prometheus"
    ],
    "highlightsEN": [
      "Java/Spring services for operational data",
      "React data visualization",
      "Metrics and observability with Grafana and Prometheus"
    ]
  },
  {
    "slug": "menufacil",
    "tag": "Dev",
    "titlePT": "Menufácil",
    "titleEN": "Menufácil",
    "descPT": "Cardápio digital, pedidos e integração com ponto de venda.",
    "descEN": "Digital menus, ordering and POS integration.",
    "stack": [
      "React Native",
      "Next.js",
      "Node.js",
      "PostgreSQL"
    ],
    "rolePT": "Full-Stack Developer",
    "roleEN": "Full-Stack Developer",
    "sectorPT": "Food service",
    "sectorEN": "Food service",
    "longPT": [
      "Restaurantes precisam manter cardápios, pedidos e operações de atendimento conectados aos sistemas de gestão.",
      "Desenvolvi módulos mobile e web para cardápio, pedidos e integração com PDV, além de aplicações e APIs de apoio."
    ],
    "longEN": [
      "Restaurants need menus, orders and service operations connected to their management systems.",
      "I developed mobile and web modules for menus, orders and POS integration, along with supporting applications and APIs."
    ],
    "highlightsPT": [
      "Aplicativo React Native e painel Next.js",
      "Serviços Node.js com PostgreSQL",
      "Integrações de pedidos, PDV e pagamentos"
    ],
    "highlightsEN": [
      "React Native app and Next.js dashboard",
      "Node.js services with PostgreSQL",
      "Order, POS and payment integrations"
    ]
  },
  {
    "slug": "core-bancario-ibm",
    "tag": "Bank",
    "titlePT": "Core bancário · IBM",
    "titleEN": "Core banking · IBM",
    "descPT": "Engenharia de software para serviços financeiros, com integração de sistemas e frameworks compartilhados.",
    "descEN": "Software engineering for financial services, with system integration and shared frameworks.",
    "stack": [
      "Java",
      "Spring Boot",
      "Quarkus",
      "OpenShift",
      "Jenkins",
      "Azure"
    ],
    "rolePT": "Software Engineer",
    "roleEN": "Software Engineer",
    "sectorPT": "Financeiro",
    "sectorEN": "Financial",
    "longPT": [
      "Atuação em projetos do Banco do Brasil e Bradesco, onde disponibilidade, segurança e manutenção evolutiva têm papel crítico. O trabalho envolveu integração entre serviços e sistemas legados.",
      "No Banco do Brasil, desenvolvi frameworks web utilizados por dezenas de squads e trabalhei com microfrontends e Module Federation. No Bradesco, participei de soluções e bibliotecas de comunicação entre serviços."
    ],
    "longEN": [
      "Projects at Banco do Brasil and Bradesco, where availability, security and ongoing maintenance are critical. The work involved service and legacy system integration.",
      "At Banco do Brasil, I developed web frameworks used by dozens of squads and worked with microfrontends and Module Federation. At Bradesco, I contributed to solutions and service communication libraries."
    ],
    "highlightsPT": [
      "Microsserviços Java/Spring Boot e Quarkus",
      "Integração com sistemas legados e rotinas batch",
      "Entrega por Jenkins, OpenShift e serviços Azure"
    ],
    "highlightsEN": [
      "Java/Spring Boot and Quarkus microservices",
      "Legacy system and batch integration",
      "Delivery with Jenkins, OpenShift and Azure services"
    ]
  }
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
