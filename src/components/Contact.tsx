"use client";
import { type FormEvent } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { CV_PATH } from "@/lib/i18n";
export function Contact() {
  const { t, lang } = useLanguage();
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[Portfólio] ${fd.get("name")}`);
    const body = encodeURIComponent(`${fd.get("message")}

${fd.get("name")} <${fd.get("email")}>`);
    window.location.href = `mailto:mesquitadev@gmail.com?subject=${subject}&body=${body}`;
  }
  return <section className="sec contact-section" id="contact"><div className="shell">
    <h2 className="contact-title">{t("contact.pitch")}</h2>
    <div className="contact-grid">
      <div className="contact-pitch">
        <p>{t("contact.sub")}</p><a className="contact-email" href="mailto:mesquitadev@gmail.com">mesquitadev@gmail.com</a>
        <div className="contact-links"><a href="https://linkedin.com/in/mesquitadev" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://github.com/mesquitadev" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://wa.me/5598991741075">WhatsApp</a></div>
        <a className="btn btn-primary" href={CV_PATH[lang]} download>{t("hero.cta2")}</a>
      </div>
      <form className="contact-form" onSubmit={onSubmit}>
        <label>{t("contact.name")}<input type="text" name="name" autoComplete="name" placeholder={t("contact.nameHint")} required/></label>
        <label>Email<input type="email" name="email" autoComplete="email" placeholder={t("contact.emailHint")} required/></label>
        <label>{t("contact.msg")}<textarea name="message" rows={4} placeholder={t("contact.msgHint")} required/></label>
        <button className="btn btn-primary" type="submit">{t("contact.send")}</button>
        <p className="form-hint">{t("contact.hint")}</p>
      </form>
    </div>
  </div></section>;
}
