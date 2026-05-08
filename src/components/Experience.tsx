"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { TIMELINE } from "@/lib/data";
import { SectionHead } from "./SectionHead";

export function Experience() {
  const { lang } = useLanguage();
  return (
    <section className="sec" id="experience">
      <SectionHead num="03" titleKey="experience.title" />
      <div className="sec-body timeline">
        {TIMELINE.map((it, i) => (
          <div key={i} className="tl-item reveal">
            <div className="tl-period">{it.period}</div>
            <div className="tl-role">{lang === "pt" ? it.rolePT : it.roleEN}</div>
            <div className="tl-company">{it.company}</div>
            <div className="tl-desc">{lang === "pt" ? it.descPT : it.descEN}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
