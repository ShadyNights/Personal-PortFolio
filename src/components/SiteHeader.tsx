"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/content/site";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const commands = [
  { label: "Explore selected work", detail: "Jump to project case studies", href: "/#work", key: "W" },
  { label: "View capabilities", detail: "Explore engineering domains", href: "/#capabilities", key: "C" },
  { label: "Engineering approach", detail: "Principles and working style", href: "/#approach", key: "A" },
  { label: "About Kashif", detail: "Background and experience", href: "/#about", key: "B" },
  { label: "Get in touch", detail: "Contact and collaboration", href: "/#contact", key: "↵" },
  { label: "GitHub profile", detail: "Open source repositories", href: profile.github, external: true, key: "G" },
  { label: "LinkedIn profile", detail: "Professional profile", href: profile.linkedin, external: true, key: "L" },
  { label: "Download résumé", detail: "PDF · Opens in a new tab", href: "/resume/Kashif-Ansari-Resume.pdf", external: true, key: "R" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [light, setLight] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const saved = window.localStorage.getItem("kashif-theme");
    if (saved === "light") setLight(true);
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    window.localStorage.setItem("kashif-theme", light ? "light" : "dark");
  }, [light]);

  const filtered = commands.filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <div className="reading-progress" style={{ transform: `scaleX(${progress / 100})` }} />
      <header className="site-header">
        <div className="header-inner shell">
          <Link href="/" className="brand-mark" aria-label="Kashif Ansari home">
            <span className="brand-symbol">K<span>.</span></span>
            <span className="brand-copy"><strong>KASHIF ANSARI</strong><small>ENGINEERING PORTFOLIO</small></span>
          </Link>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
            <Link href="/resume/Kashif-Ansari-Resume.pdf" target="_blank" className="nav-resume">Résumé <span>↗</span></Link>
          </nav>
          <div className="header-actions">
            <button className="icon-button theme-button" onClick={() => setLight((value) => !value)} aria-label={`Switch to ${light ? "dark" : "light"} theme`} title="Toggle theme">
              {light ? "◐" : "☼"}
            </button>
            <button className="command-trigger" onClick={() => setPaletteOpen(true)} aria-label="Open command menu"><span>⌘</span><kbd>K</kbd></button>
            <button className="mobile-menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? "×" : "☰"}</button>
          </div>
        </div>
      </header>

      {paletteOpen && <div className="palette-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPaletteOpen(false); }}>
        <div className="command-palette" role="dialog" aria-modal="true" aria-label="Quick navigation">
          <div className="palette-search"><span>⌕</span><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages, projects, actions..." /><kbd>ESC</kbd></div>
          <div className="palette-list">
            {filtered.map((item) => <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined} onClick={() => setPaletteOpen(false)}>
              <span><strong>{item.label}</strong><small>{item.detail}</small></span><kbd>{item.key}</kbd>
            </a>)}
            {filtered.length === 0 && <p className="palette-empty">No matching command. Try “work”, “skills”, or “contact”.</p>}
          </div>
          <div className="palette-footer"><span>Navigate with search</span><span><kbd>↵</kbd> Select <kbd>ESC</kbd> Close</span></div>
        </div>
      </div>}
    </>
  );
}
