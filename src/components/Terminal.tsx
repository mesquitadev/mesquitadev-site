"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLanguage } from "@/lib/LanguageContext";

type Line = { html: string; isCommand: boolean };

const escapeHtml = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

const initialLines: Line[] = [
  {
    html: `<span class="tprompt">~/mesquitadev</span> <span class="tdollar">$</span> <span class="tcmd">whoami</span>`,
    isCommand: true,
  },
  { html: "paulo victor mesquita · senior software engineer · tech lead", isCommand: false },
  {
    html: `<span class="tprompt">~/mesquitadev</span> <span class="tdollar">$</span> <span class="tcmd">help</span>`,
    isCommand: true,
  },
  {
    html: `<span class="tcmd">about</span> · <span class="tcmd">stack</span> · <span class="tcmd">experience</span> · <span class="tcmd">projects</span> · <span class="tcmd">contact</span> · <span class="tcmd">clear</span>`,
    isCommand: false,
  },
];

function scrollToSec(sel: string) {
  const el = document.querySelector(sel);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Terminal() {
  const { lang, toggle } = useLanguage();
  const [lines, setLines] = useState<Line[]>(initialLines);
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  const write = (html: string, asCmd = false) =>
    setLines((prev) => [...prev, { html, isCommand: asCmd }]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    write(
      `<span class="tprompt">~/mesquitadev</span> <span class="tdollar">$</span> <span class="tcmd">${escapeHtml(raw)}</span>`,
      true
    );
    if (!cmd) return;

    switch (cmd) {
      case "help":
        write(
          `<span class="tcmd">about</span> · <span class="tcmd">stack</span> · <span class="tcmd">experience</span> · <span class="tcmd">projects</span> · <span class="tcmd">contact</span> · <span class="tcmd">whoami</span> · <span class="tcmd">cv</span> · <span class="tcmd">lang</span> · <span class="tcmd">clear</span>`
        );
        break;
      case "whoami":
        write("paulo victor mesquita · senior software engineer · tech lead");
        break;
      case "about":
        scrollToSec("#about");
        write(lang === "pt" ? "navegando para → sobre" : "scrolling to → about");
        break;
      case "stack":
        scrollToSec("#stack");
        write(lang === "pt" ? "navegando para → stack" : "scrolling to → stack");
        break;
      case "experience":
      case "exp":
        scrollToSec("#experience");
        write(lang === "pt" ? "navegando para → experiência" : "scrolling to → experience");
        break;
      case "projects":
        scrollToSec("#projects");
        write(lang === "pt" ? "navegando para → projetos" : "scrolling to → projects");
        break;
      case "oss":
      case "open":
      case "opensource":
        scrollToSec("#oss");
        write("scrolling to → open source");
        break;
      case "contact":
        scrollToSec("#contact");
        write(lang === "pt" ? "navegando para → contato" : "scrolling to → contact");
        break;
      case "cv":
      case "resume":
        write(
          lang === "pt"
            ? "baixando Curriculo - Paulo Mesquita.pdf …"
            : "downloading Curriculo - Paulo Mesquita.pdf …"
        );
        window.location.href = "/Curriculo - Paulo Mesquita.pdf";
        break;
      case "lang":
      case "lang en":
      case "lang pt": {
        const next = lang === "pt" ? "en" : "pt";
        toggle();
        write(`language → <em>${next.toUpperCase()}</em>`);
        break;
      }
      case "clear":
      case "cls":
        setLines([]);
        break;
      case "sudo make me a coffee":
        write("☕ <em>nope.</em>");
        break;
      case "ls":
        write("about/  stack/  experience/  projects/  oss/  contact/  cv.pdf");
        break;
      default:
        write(`command not found: <em>${escapeHtml(cmd)}</em> — try <span class="tcmd">help</span>`);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    }
  };

  return (
    <div
      className="terminal"
      role="region"
      aria-label="Interactive terminal"
      onClick={(e) => {
        if ((e.target as HTMLElement).tagName !== "INPUT") inputRef.current?.focus();
      }}
    >
      <div className="terminal-bar">
        <span className="tdot tdot-r" />
        <span className="tdot tdot-y" />
        <span className="tdot tdot-g" />
        <span className="tterm">~/mesquitadev — zsh</span>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {lines.map((line, i) => (
          <div
            key={i}
            className={`line${line.isCommand ? "" : " tout"}`}
            dangerouslySetInnerHTML={{ __html: line.html }}
          />
        ))}
      </div>
      <div className="terminal-input">
        <span className="tprompt">~/mesquitadev</span>
        <span className="tdollar">$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          spellCheck={false}
        />
        <span className="caret" />
      </div>
    </div>
  );
}
