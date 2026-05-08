"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { SectionHead } from "./SectionHead";

export function About() {
  const { t } = useLanguage();
  return (
    <section className="sec" id="about">
      <SectionHead num="01" titleKey="about.title" />
      <div className="sec-body about-grid">
        <div className="about-col reveal">
          <p dangerouslySetInnerHTML={{ __html: t("about.p1") }} />
          <p dangerouslySetInnerHTML={{ __html: t("about.p2") }} />
          <p dangerouslySetInnerHTML={{ __html: t("about.p3") }} />
        </div>
        <aside className="about-stats reveal">
          <div className="stat">
            <div className="stat-num">~10</div>
            <div className="stat-lbl">{t("about.stat1")}</div>
          </div>
          <div className="stat">
            <div className="stat-num">5</div>
            <div className="stat-lbl">{t("about.stat2")}</div>
          </div>
          <div className="stat">
            <div className="stat-num">15+</div>
            <div className="stat-lbl">{t("about.stat3")}</div>
          </div>
          <div className="stat">
            <div className="stat-num">4</div>
            <div className="stat-lbl">{t("about.stat4")}</div>
          </div>
        </aside>
      </div>
    </section>
  );
}
