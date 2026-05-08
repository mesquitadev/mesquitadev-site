"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { WRITING } from "@/lib/data";
import { SectionHead } from "./SectionHead";

export function Writing() {
  const { lang } = useLanguage();
  return (
    <section className="sec" id="writing">
      <SectionHead num="06" titleKey="writing.title" />
      <div className="sec-body writing-grid">
        {WRITING.map((p, i) => (
          <div key={i} className="post reveal">
            <div className="post-date">{p.date}</div>
            <h3>{lang === "pt" ? p.titlePT : p.titleEN}</h3>
            <p>{lang === "pt" ? p.descPT : p.descEN}</p>
            <span className="post-soon">{lang === "pt" ? "em breve" : "coming soon"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
