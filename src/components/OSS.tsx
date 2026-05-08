"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { SectionHead } from "./SectionHead";

export function OSS() {
  const { lang } = useLanguage();

  return (
    <section className="sec" id="oss">
      <SectionHead num="05" titleKey="oss.title" />
      <div className="sec-body oss-grid">
        <a
          className="oss-card oss-featured reveal"
          href="https://www.npmjs.com/package/mcp-oracle-db"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="oss-card-head">
            <div className="oss-icon">⚡</div>
            <span className="oss-pill">npm</span>
          </div>
          <h3>mcp-oracle-db</h3>
          <p>
            {lang === "pt"
              ? "Servidor MCP (Model Context Protocol) para Oracle Database — permite que assistentes de IA conversem com bases Oracle de forma estruturada e segura."
              : "MCP (Model Context Protocol) server for Oracle Database — lets AI assistants talk to Oracle databases in a structured, secure way."}
          </p>
          <pre className="oss-code">
            <code>npm install mcp-oracle-db</code>
          </pre>
          <div className="oss-links">
            <span className="oss-link">npmjs.com/package/mcp-oracle-db →</span>
          </div>
        </a>

        <a
          className="oss-card reveal"
          href="https://github.com/mesquitadev"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="oss-icon">↗</div>
          <h3>github.com/mesquitadev</h3>
          <p>
            {lang === "pt"
              ? "Experimentos, snippets e estudos públicos. Também onde mantenho meus dotfiles e contribuições pontuais."
              : "Experiments, snippets and public studies. Also where I keep my dotfiles and ad-hoc contributions."}
          </p>
          <span className="oss-link">github.com/mesquitadev →</span>
        </a>
      </div>
    </section>
  );
}
