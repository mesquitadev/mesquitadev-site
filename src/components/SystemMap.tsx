"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const modes = {
  pt: [
    { label: "Arquitetura", caption: "Serviços desacoplados, contratos claros e resiliência.", labels: ["APIs REST", "Kafka", "JAVA", "Spring Boot", "PostgreSQL", "Kubernetes"] },
    { label: "Dados", caption: "Integração, persistência e fluxos orientados a eventos.", labels: ["Oracle", "Snowflake", "MCP", "Integrações", "Consultas", "Eventos"] },
    { label: "Entrega", caption: "Automação, observabilidade e engenharia confiável.", labels: ["Git", "Jenkins", "CI/CD", "ArgoCD", "AWS", "Kubernetes"] },
  ],
  en: [
    { label: "Architecture", caption: "Decoupled services, clear contracts and resilience.", labels: ["REST APIs", "Kafka", "JAVA", "Spring Boot", "PostgreSQL", "Kubernetes"] },
    { label: "Data", caption: "Integration, persistence and event-driven flows.", labels: ["Oracle", "Snowflake", "MCP", "Integrations", "Queries", "Events"] },
    { label: "Delivery", caption: "Automation, observability and reliable engineering.", labels: ["Git", "Jenkins", "CI/CD", "ArgoCD", "AWS", "Kubernetes"] },
  ],
};

export function SystemMap() {
  const { lang } = useLanguage();
  const [mode, setMode] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const active = modes[lang][mode];
  useEffect(() => {
    const update = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    if (ref.current) observer.observe(ref.current);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return (
    <div className="system-map" ref={ref} data-paused={paused || !visible || !tabVisible}>
      <div className="map-head">
        <span>{lang === "pt" ? "Sistemas em movimento" : "Systems in motion"}</span>
        <button className="map-pause" onClick={() => setPaused(v => !v)} aria-pressed={paused}>
          {paused ? (lang === "pt" ? "Animar" : "Play") : (lang === "pt" ? "Pausar" : "Pause")}
        </button>
      </div>
      <svg className="architecture-map" viewBox="0 0 600 412" aria-hidden="true">
        <defs>
          <pattern id="map-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.8" fill="#46636e" opacity=".45" /></pattern>
          <radialGradient id="map-glow"><stop offset="0" stopColor="#5eead4" stopOpacity=".16"/><stop offset="1" stopColor="#5eead4" stopOpacity="0"/></radialGradient>
          <linearGradient id="map-node" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#173940"/><stop offset="1" stopColor="#0c1923"/></linearGradient>
        </defs>
        <rect width="600" height="412" rx="4" fill="url(#map-grid)" />
        <ellipse cx="300" cy="206" rx="270" ry="190" fill="url(#map-glow)" />
        <g className="map-orbits" fill="none" stroke="#5eead4">
          <ellipse cx="300" cy="206" rx="205" ry="82" transform="rotate(-24 300 206)" opacity=".18" strokeDasharray="2 9"/>
          <ellipse cx="300" cy="206" rx="205" ry="82" transform="rotate(24 300 206)" opacity=".15" strokeDasharray="2 9"/>
          <circle cx="300" cy="206" r="111" strokeDasharray="1 8" opacity=".24"/>
          <circle cx="300" cy="206" r="111" strokeDasharray="36 662" strokeWidth="1.8" className="orbit-sweep"/>
        </g>
        <g fill="none" stroke="#355660" strokeWidth="1">
          <path d="M192 102H214Q228 102 228 116V170H249"/><path d="M192 302H214Q228 302 228 288V240H249"/>
          <path d="M351 170H373V116Q373 102 387 102H407"/><path d="M351 240H373V288Q373 302 387 302H407"/>
          <rect x="227" y="132" width="146" height="146" rx="25" strokeDasharray="4 8" />
          <rect x="210" y="115" width="180" height="180" rx="35" opacity=".35" />
        </g>
        <g className="map-flows" fill="none" stroke="#5eead4" strokeWidth="2" strokeLinecap="round">
          <path className="flow" d="M192 102H214Q228 102 228 116V170H249"/>
          <path className="flow flow-b" d="M192 302H214Q228 302 228 288V240H249"/>
          <path className="flow flow-c" d="M351 170H373V116Q373 102 387 102H407"/>
          <path className="flow flow-d" d="M351 240H373V288Q373 302 387 302H407"/>
        </g>
        <g fill="#0f2330" stroke="#41616c" strokeWidth="1.2">
          <rect x="24" y="77" width="168" height="50" rx="8"/>
          <rect x="24" y="277" width="168" height="50" rx="8"/>
          <rect x="407" y="77" width="169" height="50" rx="8"/>
          <rect x="407" y="277" width="169" height="50" rx="8"/>
        </g>
        <g fill="#5eead4"><circle cx="42" cy="102" r="4"/><circle cx="42" cy="302" r="4"/><circle cx="425" cy="102" r="4"/><circle cx="425" cy="302" r="4"/></g>
        <g className="core-module">
          <path d="M300 119 379 163 379 248 300 292 221 248 221 163Z" fill="#0a1e28" stroke="#244c54" strokeWidth="1.3"/>
          <path d="M300 133 366 170 366 242 300 279 234 242 234 170Z" fill="url(#map-node)" stroke="#5eead4" strokeWidth="1.5"/>
          <path d="M234 170 300 207 366 170M300 207V279" fill="none" stroke="#5eead4" strokeOpacity=".22"/>
          <rect x="251" y="172" width="98" height="69" rx="7" fill="#0c2029" stroke="#5eead4" strokeOpacity=".55"/>
          <circle cx="300" cy="146" r="3.5" fill="#5eead4" className="core-pulse"/>
        </g>
        <g className="map-node-text" fill="#e6edf3" fontSize="14" fontWeight="500">
          <text x="55" y="107">{active.labels[0]}</text><text x="55" y="307">{active.labels[1]}</text>
          <text x="438" y="107">{active.labels[4]}</text><text x="438" y="307">{active.labels[5]}</text>
          <text x="300" y="197" textAnchor="middle" fontSize="22" fontWeight="800" fill="#5eead4">{active.labels[2]}</text>
          <text x="300" y="221" textAnchor="middle" fontSize="11" fill="#b9ccd3">{active.labels[3]}</text>
        </g>
        <g fill="#90a7b3" fontSize="10"><text x="24" y="25">INPUT</text><text x="576" y="25" textAnchor="end">OUTPUT</text><text x="300" y="387" textAnchor="middle">MESQUITA.DEV / SYSTEM MAP</text></g>
      </svg>
      <div className="map-controls" role="group" aria-label={lang === "pt" ? "Área técnica" : "Engineering area"}>
        {modes[lang].map((item, i) => <button type="button" key={i} aria-pressed={i === mode} onClick={() => setMode(i)}>{item.label}</button>)}
      </div>
      <p className="map-caption" aria-live="polite">{active.caption}</p>
      <span className="map-disclaimer">{lang === "pt" ? "Representação conceitual da minha stack" : "Conceptual illustration of my stack"}</span>
    </div>
  );
}
