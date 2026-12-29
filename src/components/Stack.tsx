"use client";
import { useLanguage } from "@/lib/LanguageContext";
import { STACK } from "@/lib/data";
import { SectionHead } from "./SectionHead";

const logos: Record<string, string> = {
  "Java 21": "java",
  "Spring Boot": "springboot",
  "Quarkus": "quarkus",
  "Kafka": "apachekafka",
  "RabbitMQ": "rabbitmq",
  "gRPC": "grpc",
  "React 18": "react",
  "Next.js": "nextjs",
  "Angular": "angular",
  "React Native": "react",
  "TypeScript": "typescript",
  "Tailwind": "tailwindcss",
  "Storybook": "storybook",
  "Kubernetes": "kubernetes",
  "ArgoCD": "argocd",
  "OpenShift": "redhatopenshift",
  "Jenkins": "jenkins",
  "Docker": "docker",
  "Azure": "azure",
  "AWS": "amazonwebservices",
  "GCP": "googlecloud",
  "Terraform": "terraform",
  "Git": "git",
  "GitHub": "github",
  "OpenTelemetry": "opentelemetry",
  "Jaeger": "jaegertracing",
  "Grafana": "grafana",
  "Prometheus": "prometheus",
  "Loki": "grafanaloki",
  "Elastic / ELK": "elasticsearch",
  "Kibana": "kibana",
  "New Relic": "newrelic",
  "Sentry": "sentry",
  "PostgreSQL": "postgresql",
  "MySQL": "mysql",
  "MongoDB": "mongodb",
  "Redis": "redis",
  "Elasticsearch": "elasticsearch",
  "Liquibase": "liquibase",
  "Flyway": "flyway",
  "Oracle": "oracle",
  "Snowflake": "snowflake",
  "Figma": "figma"
};

export function Stack() {
  const { lang } = useLanguage();
  return <section className="sec stack-section" id="stack"><div className="shell">
    <SectionHead titleKey="stack.title"/>
    <div className="stack-grid">{STACK.map((g,i)=><article key={i} className="stack-group reveal">
      <h3>{lang === "pt" ? g.titlePT : g.titleEN}</h3>
      <ul className="stack-tools">{g.items.map(name=><li key={name} className={logos[name] ? "stack-tool stack-tool-brand" : "stack-tool"}>
        {logos[name] && <img src={`/tech-icons/${logos[name]}.svg`} alt="" width="22" height="22" loading="lazy" decoding="async"/>}
        <span>{name}</span></li>)}</ul>
    </article>)}</div>
  </div></section>;
}
