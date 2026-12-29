"use client";
import { useLanguage } from "@/lib/LanguageContext";
export function Education() {
  const { lang } = useLanguage();
  return <section className="sec education-section" id="education"><div className="shell education-grid">
    <h2>{lang === "pt" ? "Formação e idiomas" : "Education and languages"}</h2>
    <div><h3>{lang === "pt" ? "Ciência da Computação (Bacharelado)" : "Bachelor of Computer Science"}</h3>
      <p>Faculdade Pitágoras · 2017–2022</p><p>Full Cycle — Full Stack Engineer (2023) · Rocketseat — GoStack (2020–2021)</p>
      <p>{lang === "pt" ? "Português · Inglês: leitura e compreensão intermediárias; conversação sem fluência." : "Portuguese · English: intermediate reading and comprehension; conversation not fluent."}</p>
    </div>
  </div></section>;
}
