"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { profile, skillGroups, projects } from "@/content/site";

type Line = { kind: "input" | "output" | "error"; text: string; href?: string; label?: string };

const helpText = "Available commands: help · about · skills · projects · contact · github · linkedin · resume · clear";

export default function PortfolioTerminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "output", text: "KASHIF.SYS // PORTFOLIO INTERFACE v1.0" },
    { kind: "output", text: "A small command surface for exploring this portfolio." },
    { kind: "output", text: "Type `help` to see available commands." },
  ]);
  const [value, setValue] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "nearest",
    });
  }, [lines]);

  const execute = (event: FormEvent) => {
    event.preventDefault();
    const command = value.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setLines([]);
      setValue("");
      return;
    }
    let response: Line[];
    switch (command) {
      case "help": response = [{ kind: "output", text: helpText }]; break;
      case "about": response = [{ kind: "output", text: `${profile.name} — ${profile.role}. ${profile.summary}` }]; break;
      case "skills": response = [{ kind: "output", text: skillGroups.map((group) => `${group.number}  ${group.title}`).join("\n") }]; break;
      case "projects": response = [{ kind: "output", text: projects.map((project) => `${project.index}  ${project.title}`).join("\n") }]; break;
      case "contact": response = [{ kind: "output", text: profile.email, href: `mailto:${profile.email}`, label: "Open email" }]; break;
      case "github": response = [{ kind: "output", text: profile.github, href: profile.github, label: "Open GitHub" }]; break;
      case "linkedin": response = [{ kind: "output", text: profile.linkedin, href: profile.linkedin, label: "Open LinkedIn" }]; break;
      case "resume": response = [{ kind: "output", text: "Kashif-Ansari-Resume.pdf", href: "/resume/Kashif-Ansari-Resume.pdf", label: "Open résumé" }]; break;
      default: response = [{ kind: "error", text: `Command not found: ${command}. Type help to see available commands.` }];
    }
    setLines((current) => [...current, { kind: "input", text: command }, ...response]);
    setValue("");
  };

  return (
    <div className="terminal-window">
      <div className="terminal-topbar"><div className="terminal-lights"><i /><i /><i /></div><span>kashif@portfolio — interactive shell</span><span className="terminal-readonly">SAFE MODE</span></div>
      <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
        {lines.map((line, index) => <div key={`${index}-${line.text}`} className={`terminal-line terminal-${line.kind}`}>
          {line.kind === "input" ? <><span className="terminal-prompt">›</span><span>{line.text}</span></> : <><span className="terminal-prefix">{line.kind === "error" ? "!" : "·"}</span><span className="terminal-text">{line.text}</span>{line.href && <a href={line.href} target={line.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{line.label} ↗</a>}</>}
        </div>)}
        <div ref={endRef} />
        <form className="terminal-form" onSubmit={execute}>
          <label htmlFor="terminal-input"><span className="terminal-prompt">›</span></label>
          <input ref={inputRef} id="terminal-input" value={value} onChange={(event) => setValue(event.target.value)} placeholder="type a command..." autoComplete="off" spellCheck={false} aria-label="Portfolio terminal command" />
          <button type="submit" aria-label="Run command">↵</button>
        </form>
      </div>
      <div className="terminal-bottom"><span><i /> LOCAL PORTFOLIO COMMANDS</span><span>NO SHELL ACCESS · NO COMMAND EXECUTION</span></div>
    </div>
  );
}
