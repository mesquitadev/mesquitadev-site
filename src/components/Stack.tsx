"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STACK } from "@/lib/data";
import { SectionHead } from "./SectionHead";

export function Stack() {
  const { lang } = useLanguage();
  return (
    <section className="sec" id="stack">
      <SectionHead num="02" titleKey="stack.title" />
      <div className="sec-body stack-grid">
        {STACK.map((g, i) => (
          <div key={i} className="stack-card reveal">
            <h3>{lang === "pt" ? g.titlePT : g.titleEN}</h3>
            <div className="stack-chips">
              {g.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
