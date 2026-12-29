"use client";
import { useLanguage } from "@/lib/LanguageContext";
import { TIMELINE } from "@/lib/data";
import { SectionHead } from "./SectionHead";
export function Experience() {
  const { lang } = useLanguage();
  return <section className="sec experience-section" id="experience"><div className="shell">
    <SectionHead titleKey="experience.title" />
    <div className="timeline">
      {TIMELINE.map(it => <article key={it.company + it.period} className="tl-item reveal">
        <p className="tl-period">{lang === "pt" ? it.period : it.periodEN}</p>
        <div className="tl-identity"><h3>{it.company}</h3><p>{lang === "pt" ? it.rolePT : it.roleEN}</p></div>
        <p className="tl-desc">{lang === "pt" ? it.descPT : it.descEN}</p>
      </article>)}
    </div>
    <p className="timeline-note">{lang === "pt" ? "Períodos simultâneos mantidos conforme cada vínculo; o tempo de experiência não soma sobreposições." : "Concurrent roles are listed separately; overlapping periods are not counted twice."}</p>
  </div></section>;
}
