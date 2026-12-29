"use client";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { CV_PATH } from "@/lib/i18n";
import type { Project } from "@/lib/data";
export function ProjectDetail({ project: p }: { project: Project }) {
  const { lang, t } = useLanguage();
  const pt=lang==="pt";
  const long = (pt ? p.longPT : p.longEN) ?? [];
  const highlights = (pt ? p.highlightsPT : p.highlightsEN) ?? [];
  return <article className="project-page">
    <header className="project-hero"><div className="shell">
      <Link className="project-back" href="/#projects">{pt ? "Voltar aos projetos" : "Back to projects"}</Link>
      <p className="project-sector">{pt ? p.sectorPT : p.sectorEN} · {pt ? p.rolePT : p.roleEN}</p>
      <h1>{pt ? p.titlePT : p.titleEN}</h1><p className="project-lede">{pt ? p.descPT : p.descEN}</p>
      <p className="detail-stack">{p.stack.join(" · ")}</p>
    </div></header>
    <section className="sec detail-content"><div className="shell">
      {long[0] && <div className="detail-row"><h2>{pt ? "Contexto" : "Context"}</h2><p>{long[0]}</p></div>}
      {long.length>1 && <div className="detail-row"><h2>{pt ? "Minha contribuição" : "My contribution"}</h2><div>{long.slice(1).map((x,i)=><p key={i}>{x}</p>)}</div></div>}
    </div></section>
    <section className="sec detail-technical"><div className="shell">
      <h2>{pt ? "Contribuições técnicas" : "Technical contributions"}</h2>
      <ul className="project-highlights">{highlights.map((x,i)=><li key={i}>{x}</li>)}</ul>
      <p className="detail-stack">{p.stack.join(" · ")}</p>
    </div></section>
    <section className="sec detail-contact"><div className="shell">
      <h2>{t("contact.pitch")}</h2><a className="contact-email" href="mailto:mesquitadev@gmail.com">mesquitadev@gmail.com</a>
      <div className="hero-cta"><a href={CV_PATH[lang]} className="btn btn-primary" download>{t("hero.cta2")}</a><Link href="/#projects" className="btn btn-ghost">{pt ? "Ver todos os projetos" : "All projects"}</Link></div>
    </div></section>
  </article>;
}
