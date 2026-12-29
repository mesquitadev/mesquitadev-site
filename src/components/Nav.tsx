"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function Nav({ detail = false }: { detail?: boolean }) {
  const { lang, setLang, t } = useLanguage();
  const base = detail ? "/" : "";
  const links = [["experience","nav.experience"],["projects","nav.projects"],["oss","nav.oss"],["contact","nav.contact"]];
  return (
    <header className="nav">
      <div className="shell nav-inner">
        <a className="brand" href={detail ? "/" : "#top"}>mesquita<span>.dev</span></a>
        <nav className="nav-links" aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"}>
          {links.map(([id,key]) => <a href={base + "#" + id} key={id}>{t(key)}</a>)}
        </nav>
        <div className="nav-actions">
          <div className="lang-toggle" aria-label={lang === "pt" ? "Idioma" : "Language"} role="group">
            <button onClick={() => setLang("pt")} aria-pressed={lang === "pt"}>PT</button>
            <button onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
          </div>
          <details className="mobile-menu">
            <summary>Menu</summary>
            <nav aria-label={lang === "pt" ? "Menu móvel" : "Mobile menu"}>
              {links.map(([id,key]) => <a href={base + "#" + id} key={id} onClick={e => e.currentTarget.closest("details")?.removeAttribute("open")}>{t(key)}</a>)}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
