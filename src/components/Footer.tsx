"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="brand-dot" />
          <span>
            mesquita<span className="brand-accent">.dev</span>
          </span>
        </div>
        <div className="footer-meta">
          <span>{t("footer.built")}</span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/mesquitadev" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/mesquitadev" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="mailto:mesquitadev@gmail.com">Email</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} Paulo Victor Mesquita</span>
        <span className="footer-tagline">{t("footer.tagline")}</span>
      </div>
    </footer>
  );
}
