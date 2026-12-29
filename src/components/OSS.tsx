"use client";
import { useLanguage } from "@/lib/LanguageContext";
import { SectionHead } from "./SectionHead";
import { Terminal } from "./Terminal";
const projects = [
  { name:"mcp-oracle-db", repo:"mcp-oracle-db", pkg:"mcp-oracle-db", pt:"Servidor Model Context Protocol para conectar assistentes de IA ao Oracle Database, explorar schemas e executar consultas.", en:"Model Context Protocol server for connecting AI assistants to Oracle Database, exploring schemas and running queries." },
  { name:"mcp-snowflake-db", repo:"mcp-snowflake-db", pkg:"@maistechtecnologia/mcp-snowflake-db", pt:"Servidor Model Context Protocol para explorar dados e executar consultas de leitura no Snowflake.", en:"Model Context Protocol server for exploring data and running read-only queries in Snowflake." },
];
export function OSS() {
  const { lang } = useLanguage();
  return <section className="sec oss-section" id="oss"><div className="shell">
    <SectionHead titleKey="oss.title"/>
    <p className="section-intro">{lang === "pt" ? "Código público que conecta engenharia de dados e assistentes de IA." : "Public code connecting data engineering and AI assistants."}</p>
    <div className="oss-grid">{projects.map(p => <article className="oss-card reveal" key={p.name}>
      <div className="oss-card-head"><span className="oss-label">MCP / OPEN SOURCE</span><span className="oss-package">npm</span></div>
      <h3>{p.name}</h3><p>{lang === "pt" ? p.pt : p.en}</p>
      <pre className="oss-code"><code>npm install {p.pkg}</code></pre>
      <div className="oss-links"><a href={`https://github.com/maistechtecnologia/${p.repo}`} target="_blank" rel="noopener noreferrer">GitHub</a><a href={`https://www.npmjs.com/package/${p.pkg}`} target="_blank" rel="noopener noreferrer">npm</a></div>
    </article>)}</div>
    <details className="terminal-disclosure"><summary>{lang === "pt" ? "Explorar pelo terminal" : "Explore with the terminal"}</summary><Terminal/></details>
  </div></section>;
}
