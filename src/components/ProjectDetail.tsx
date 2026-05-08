"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import type { Project } from "@/lib/data";

export function ProjectDetail({ project: p }: { project: Project }) {
  const { lang } = useLanguage();

  const title = lang === "pt" ? p.titlePT : p.titleEN;
  const desc = lang === "pt" ? p.descPT : p.descEN;
  const role = lang === "pt" ? p.rolePT : p.roleEN;
  const sector = lang === "pt" ? p.sectorPT : p.sectorEN;
  const long = lang === "pt" ? p.longPT : p.longEN;
  const highlights = lang === "pt" ? p.highlightsPT : p.highlightsEN;

  return (
    <article className="project-page">
      <Link href="/#projects" className="project-back">
        ← {lang === "pt" ? "voltar para projetos" : "back to projects"}
      </Link>

      <header className="project-hero">
        <span className="project-tag">{p.tag}</span>
        <h1>{title}</h1>
        <p className="project-lede">{desc}</p>

        <dl className="project-meta">
          {p.client && (
            <div>
              <dt>{lang === "pt" ? "cliente" : "client"}</dt>
              <dd>{p.client}</dd>
            </div>
          )}
          {role && (
            <div>
              <dt>{lang === "pt" ? "papel" : "role"}</dt>
              <dd>{role}</dd>
            </div>
          )}
          {p.period && (
            <div>
              <dt>{lang === "pt" ? "período" : "period"}</dt>
              <dd>{p.period}</dd>
            </div>
          )}
          {sector && (
            <div>
              <dt>{lang === "pt" ? "setor" : "sector"}</dt>
              <dd>{sector}</dd>
            </div>
          )}
        </dl>
      </header>

      {long && long.length > 0 && (
        <section className="project-section">
          <h2>{lang === "pt" ? "sobre o projeto" : "about the project"}</h2>
          {long.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>
      )}

      {highlights && highlights.length > 0 && (
        <section className="project-section">
          <h2>{lang === "pt" ? "destaques" : "highlights"}</h2>
          <ul className="project-highlights">
            {highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="project-section">
        <h2>{lang === "pt" ? "stack" : "stack"}</h2>
        <div className="project-stack">
          {p.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </section>

      <div className="project-footer-cta">
        <Link href="/#contact" className="btn btn-primary">
          <span>{lang === "pt" ? "Conversar sobre um projeto" : "Let's talk about a project"}</span>{" "}
          <span className="arrow">→</span>
        </Link>
        <Link href="/#projects" className="btn btn-ghost">
          <span>{lang === "pt" ? "Outros projetos" : "More projects"}</span>
        </Link>
      </div>
    </article>
  );
}
