"use client";

import Link from "next/link";
import { type MouseEvent } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { PROJECTS } from "@/lib/data";
import { SectionHead } from "./SectionHead";

export function Projects() {
  const { lang } = useLanguage();

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="sec" id="projects">
      <SectionHead num="04" titleKey="projects.title" />
      <div className="sec-body projects-grid">
        {PROJECTS.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="project reveal"
            onMouseMove={onMove}
          >
            <div className="project-head">
              <span className="project-tag">{p.tag}</span>
              <span className="project-icon">→</span>
            </div>
            <h3>{lang === "pt" ? p.titlePT : p.titleEN}</h3>
            <p>{lang === "pt" ? p.descPT : p.descEN}</p>
            <div className="project-stack">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            <span className="project-cta">
              {lang === "pt" ? "Ver detalhes" : "View details"} →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
