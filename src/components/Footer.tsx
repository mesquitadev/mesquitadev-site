"use client";
import { useLanguage } from "@/lib/LanguageContext";
export function Footer() {
  const { lang } = useLanguage();
  return <footer className="footer"><div className="shell">
    <a className="footer-brand" href="/">mesquita<span>.dev</span></a>
    <p>© {new Date().getFullYear()} Paulo Victor Mesquita · {lang === "pt" ? "Portfólio pessoal" : "Personal portfolio"}</p>
  </div></footer>;
}
