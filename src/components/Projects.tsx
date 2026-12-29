"use client";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { PROJECTS } from "@/lib/data";
import { SectionHead } from "./SectionHead";

const order = ["core-bancario-ibm","sigma","eprod","smartobra-360","governeai","menufacil"];
function CaseGraphic({slug}:{slug:string}) {
  // Conceptual graphics, not screenshots or measured metrics.
  const color="#5eead4";
  const wire="#40717a";
  const bg="#12313a";
  const common={fill:"none",stroke:wire,strokeWidth:1.3};
  const chip=(x:number,y:number,w:number,label:string,active=false)=> <g key={label}><rect x={x} y={y} width={w} height="36" rx="5" fill={bg} stroke={active?color:wire}/><circle cx={x+10} cy={y+18} r="2.8" fill={color}/><text x={x+19} y={y+22} fill={active?color:"#dbe8e9"} fontSize="10" fontFamily="JetBrains Mono, monospace">{label}</text></g>;
  return <svg viewBox="0 0 420 168" className="case-diagram" aria-hidden="true">
    {slug==="core-bancario-ibm" && <>
      <path {...common} d="M110 45H160V84H185M110 123H160V84M270 84H310V45H330M310 84V123H330"/>
      <rect x="177" y="50" width="100" height="68" rx="9" fill="#173f45" stroke={color}/>
      <rect x="184" y="57" width="86" height="54" rx="6" fill="#0f2730" stroke={wire}/>
      <text x="227" y="78" fontSize="13" fontWeight="700" textAnchor="middle" fill={color}>JAVA</text><text x="227" y="93" fontSize="10" textAnchor="middle" fill="#e6edf3">SPRING</text>
      {chip(15,27,95,"APIs")}{chip(15,105,95,"LEGACY")}{chip(310,27,100,"EVENTS")}{chip(310,105,100,"OPENSHIFT")}
    </>}
    {slug==="sigma" && <>
      {[0,1,2,3,4,5].map(i=><rect key={i} x={36+(i%3)*42} y={31+Math.floor(i/3)*44} width="32" height="33" rx="3" fill="#183b45" stroke={i===2?color:wire}/>)}
      <path {...common} d="M155 82H196M232 82H280M280 82V44H303M280 82V120H303"/>
      <rect x="196" y="65" width="36" height="35" rx="5" fill="#173f45" stroke={color}/>
      {chip(302,26,98,"EVENTS")}{chip(302,102,98,"CAMPO")}
      <text x="41" y="150" fill="#96aeb0" fontSize="11">MATERIAIS → OPERAÇÃO</text>
    </>}
    {slug==="eprod" && <>
      <path {...common} d="M20 125H400M20 42H400M20 84H400" strokeDasharray="3 7"/>
      <path d="M20 110 65 100 90 109 132 63 169 81 199 40 223 75 267 55 301 80 345 32 400 54" fill="none" stroke={color} strokeWidth="2.2"/>
      <path d="M20 124 70 120 100 129 132 97 165 101 199 76 248 96 270 69 310 90 350 62 400 74" fill="none" stroke="#73a5b0" strokeWidth="1.4" opacity=".7"/>
      <circle cx="345" cy="32" r="5" fill={color}/><text x="20" y="150" fill="#96aeb0" fontSize="10">FLUXO ILUSTRATIVO · SEM DADOS REAIS</text>
    </>}
    {slug==="smartobra-360" && <>
      <g stroke={wire} fill="#14313b"><rect x="40" y="25" width="116" height="112"/><rect x="156" y="25" width="106" height="70"/><rect x="156" y="95" width="54" height="42"/><rect x="210" y="95" width="52" height="42"/><path d="M40 80H156M92 25V137M156 60H262"/></g>
      <path d="M98 78H183V115H236" stroke={color} strokeWidth="2" fill="none" strokeDasharray="4 5"/>
      {chip(290,35,110,"CAMPO")}{chip(290,85,110,"RELATÓRIO")}
      <text x="40" y="155" fontSize="10" fill="#96aeb0">PLANTA CONCEITUAL · FLUXOS</text>
    </>}
    {slug==="governeai" && <>
      {chip(19,27,110,"PROCESSO")}{chip(155,66,110,"AUDITORIA",true)}{chip(291,105,110,"INDICADORES")}
      <path {...common} d="M129 45H143V84H155M265 84H279V123H291"/><circle cx="143" cy="65" r="3" fill={color}/><circle cx="279" cy="104" r="3" fill={color}/>
      <path {...common} d="M39 84V126H155M265 28H381V84" strokeDasharray="4 6"/>
    </>}
    {slug==="menufacil" && <>
      <rect x="28" y="20" width="104" height="130" rx="8" fill="#16363e" stroke={wire}/>
      {[0,1,2].map(i=><g key={i}><rect x="42" y={35+i*35} width="30" height="24" rx="4" fill="#27505a"/><path d={`M81 ${41+i*35}H119M81 ${51+i*35}H108`} stroke={wire}/></g>)}
      <path {...common} d="M132 84H168M264 84H294"/>{chip(168,66,96,"PEDIDO",true)}{chip(294,66,104,"PDV")}
      <text x="50" y="150" fill="#96aeb0" fontSize="10">CARDÁPIO</text>
    </>}
  </svg>;
}
export function Projects() {
  const { lang } = useLanguage();
  const ordered = order.flatMap(slug => PROJECTS.filter(p => p.slug === slug));
  return <section className="sec projects-section" id="projects"><div className="shell">
    <SectionHead titleKey="projects.title" />
    <p className="section-intro">{lang === "pt" ? "Contexto, decisões de engenharia e contribuições reais." : "Context, engineering decisions and real contributions."}</p>
    <div className="projects-grid">
      {ordered.map((p,i) => <Link key={p.slug} href={"/projects/"+p.slug} className={"project "+(i===0?"project-featured":"")+" reveal"}>
        <div className={"case-visual case-"+p.slug} aria-hidden="true">
          <div className="case-grid" />
          <CaseGraphic slug={p.slug}/>
          <span className="case-caption">{lang === "pt" ? "Conceito técnico" : "Technical concept"}</span>
        </div>
        <div className="project-copy">
          <p className="project-sector">{lang === "pt" ? p.sectorPT : p.sectorEN}</p>
          <h3>{lang === "pt" ? p.titlePT : p.titleEN}</h3>
          <p>{lang === "pt" ? p.descPT : p.descEN}</p>
          <p className="project-stack">{p.stack.join(" · ")}</p>
          <span className="project-cta">{lang === "pt" ? "Ver caso completo" : "View case study"} <span aria-hidden="true">↗</span></span>
        </div>
      </Link>)}
    </div>
  </div></section>;
}
