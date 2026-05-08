"use client";

import { type FormEvent } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { SectionHead } from "./SectionHead";

export function Contact() {
  const { t } = useLanguage();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const subj = encodeURIComponent(`[contato site] ${fd.get("name")}`);
    const body = encodeURIComponent(
      `${fd.get("message")}\n\n— ${fd.get("name")} <${fd.get("email")}>`
    );
    window.location.href = `mailto:mesquitadev@gmail.com?subject=${subj}&body=${body}`;
  };

  return (
    <section className="sec" id="contact">
      <SectionHead num="07" titleKey="contact.title" />
      <div className="sec-body contact-grid">
        <div className="contact-pitch reveal">
          <h3>{t("contact.pitch")}</h3>
          <p>{t("contact.sub")}</p>
          <ul className="contact-list">
            <li>
              <span className="lbl">email</span>
              <a href="mailto:mesquitadev@gmail.com">mesquitadev@gmail.com</a>
            </li>
            <li>
              <span className="lbl">whatsapp</span>
              <a href="https://wa.me/5598991741075">+55 98 9 9174 1075</a>
            </li>
            <li>
              <span className="lbl">linkedin</span>
              <a
                href="https://linkedin.com/in/mesquitadev"
                target="_blank"
                rel="noopener noreferrer"
              >
                /in/mesquitadev
              </a>
            </li>
            <li>
              <span className="lbl">github</span>
              <a
                href="https://github.com/mesquitadev"
                target="_blank"
                rel="noopener noreferrer"
              >
                /mesquitadev
              </a>
            </li>
          </ul>
        </div>
        <form className="contact-form reveal" onSubmit={onSubmit}>
          <label>
            <span>{t("contact.name")}</span>
            <input type="text" name="name" required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" required />
          </label>
          <label>
            <span>{t("contact.msg")}</span>
            <textarea name="message" rows={4} required />
          </label>
          <button type="submit" className="btn btn-primary">
            <span>{t("contact.send")}</span> <span className="arrow">→</span>
          </button>
          <p className="form-hint">{t("contact.hint")}</p>
        </form>
      </div>
    </section>
  );
}
