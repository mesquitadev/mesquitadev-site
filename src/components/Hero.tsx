"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { CV_PATH } from "@/lib/i18n";
import { SystemMap } from "./SystemMap";

export function Hero() {
  const { t, lang } = useLanguage();
  return (
    <section className="hero" id="top">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1>Paulo Victor<br/><span>Mesquita.</span></h1>
          <p className="hero-role">Senior Software Engineer</p>
          <p className="hero-lede">{t("hero.lede")}</p>
          <div className="hero-cta">
            <a href={CV_PATH[lang]} className="btn btn-primary" download>{t("hero.cta2")}</a>
            <a href="#projects" className="btn btn-ghost">{t("projects.link")}</a>
          </div>
          <p className="hero-location">{t("hero.eyebrow")}</p>
        </div>
        <SystemMap />
      </div>
      <div className="shell hero-proof" aria-label={lang === "pt" ? "Resumo profissional" : "Professional summary"}>
        <div><strong>7+</strong><span>{t("about.stat1")}</span></div>
        <div><strong>5</strong><span>{t("about.stat2")}</span></div>
        <div><strong>2</strong><span>{t("about.stat3")}</span></div>
        <p>{t("hero.proof")}</p>
      </div>
    </section>
  );
}
