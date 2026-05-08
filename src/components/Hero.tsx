"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { Terminal } from "./Terminal";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="eyebrow">
            <span className="dot" />
            <span>{t("hero.eyebrow")}</span>
          </div>
          <h1 className="hero-title">
            <span className="hero-name">Paulo Mesquita</span>
            <span
              className="hero-role"
              dangerouslySetInnerHTML={{ __html: t("hero.role") }}
            />
          </h1>
          <p className="hero-lede" dangerouslySetInnerHTML={{ __html: t("hero.lede") }} />
          <div className="hero-meta">
            <span><i />Banco do Brasil</span>
            <span><i />Bradesco</span>
            <span><i />Grupo Mateus</span>
            <span><i />Equatorial</span>
          </div>
          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              <span>{t("hero.cta1")}</span> <span className="arrow">→</span>
            </a>
            <a href="/Curriculo - Paulo Mesquita.pdf" className="btn btn-ghost" download>
              <span className="ic">↓</span> <span>{t("hero.cta2")}</span>
            </a>
          </div>
        </div>

        <div className="hero-right">
          <Terminal />
        </div>
      </div>
    </section>
  );
}
