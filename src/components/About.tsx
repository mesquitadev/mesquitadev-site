"use client";
import { useLanguage } from "@/lib/LanguageContext";
export function About() {
  const { t } = useLanguage();
  return <section id="about" className="sec about-section">
    <div className="shell about-grid">
      <h2 className="reveal">{t("about.title")}</h2>
      <div className="about-col reveal"><p>{t("about.p1")}</p><p>{t("about.p2")}</p><p>{t("about.p3")}</p></div>
    </div>
  </section>;
}
