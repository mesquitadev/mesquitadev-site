"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function Nav() {
  const { lang, toggle, t } = useLanguage();

  return (
    <header className="nav">
      <a href="#top" className="brand">
        <span className="brand-dot" />
        <span className="brand-text">
          mesquita<span className="brand-accent">.dev</span>
        </span>
      </a>
      <nav className="nav-links">
        <a href="#about">{t("nav.about")}</a>
        <a href="#stack">{t("nav.stack")}</a>
        <a href="#experience">{t("nav.experience")}</a>
        <a href="#projects">{t("nav.projects")}</a>
        <a href="#oss">{t("nav.oss")}</a>
        <a href="#contact">{t("nav.contact")}</a>
      </nav>
      <div className="nav-actions">
        <button className="lang-toggle" onClick={toggle} aria-label="Toggle language">
          <span className={`lang-pill${lang === "pt" ? " active" : ""}`} data-lang="pt">
            PT
          </span>
          <span className={`lang-pill${lang === "en" ? " active" : ""}`} data-lang="en">
            EN
          </span>
        </button>
      </div>
    </header>
  );
}
