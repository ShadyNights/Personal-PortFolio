"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { profile } from "@/content/site";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Systems Lab", href: "/#studio" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
];

const commands = [
  { label: "Back to top", detail: "Return to the opening experience", href: "/#top", key: "H" },
  { label: "Explore selected work", detail: "Five engineering case studies", href: "/#work", key: "W" },
  { label: "Open systems lab", detail: "Architecture explorer and email triage demo", href: "/#studio", key: "S" },
  { label: "View capabilities", detail: "Explore engineering domains", href: "/#capabilities", key: "C" },
  { label: "Engineering approach", detail: "Principles and working style", href: "/#approach", key: "A" },
  { label: "About Kashif", detail: "Background and experience", href: "/#about", key: "B" },
  { label: "Recognition & leadership", detail: "Achievements and credentials", href: "/#recognition", key: "R" },
  { label: "Get in touch", detail: "Contact and collaboration", href: "/#contact", key: "↵" },
  { label: "GitHub profile", detail: "Open source repositories", href: profile.github, external: true, key: "G" },
  { label: "LinkedIn profile", detail: "Professional profile", href: profile.linkedin, external: true, key: "L" },
  { label: "Download résumé", detail: "PDF · Opens in a new tab", href: "/resume/Kashif-Ansari-Resume.pdf", external: true, key: "D" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [light, setLight] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const filtered = useMemo(() => commands.filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase())), [query]);

  useEffect(() => {
    let savedTheme: string | null = null;
    try { savedTheme = window.localStorage.getItem("kashif-theme"); } catch { /* Storage can be disabled by browser policy. */ }
    if (savedTheme === "light") setLight(true);
    const updateProgress = () => {
      if (scrollFrameRef.current !== null) return;
      scrollFrameRef.current = window.requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const value = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${value / 100})`;
        scrollFrameRef.current = null;
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    const onKey = (event: globalThis.KeyboardEvent) => {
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
      if (scrollFrameRef.current !== null) window.cancelAnimationFrame(scrollFrameRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    try { window.localStorage.setItem("kashif-theme", light ? "light" : "dark"); } catch { /* Theme still works for this session without persistence. */ }
  }, [light]);

  useEffect(() => {
    if (!paletteOpen) {
      document.body.style.overflow = "";
      if (wasOpenRef.current) triggerRef.current?.focus({ preventScroll: true });
      wasOpenRef.current = false;
      return;
    }
    wasOpenRef.current = true;
    document.body.style.overflow = "hidden";
    setSelectedIndex(0);
    const timer = window.setTimeout(() => searchRef.current?.focus(), 30);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [paletteOpen]);

  useEffect(() => setSelectedIndex(0), [query]);

  const selectCommand = (item: (typeof commands)[number]) => {
    setPaletteOpen(false);
    setQuery("");
    if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
    else window.location.assign(item.href);
  };

  const onPaletteKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Tab") {
      const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((current) => Math.min(current + 1, Math.max(filtered.length - 1, 0)));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((current) => Math.max(current - 1, 0));
    }
    if (event.key === "Enter" && filtered[selectedIndex]) {
      event.preventDefault();
      selectCommand(filtered[selectedIndex]);
    }
  };

  return (
    <>
      <div ref={progressRef} className="reading-progress" />
      <header className="site-header">
        <div className="header-inner shell">
          <Link href="/" className="brand-mark" aria-label="Kashif Ansari home" onClick={() => setMenuOpen(false)}>
            <span className="brand-symbol">K<span>.</span></span>
            <span className="brand-copy"><strong>KASHIF ANSARI</strong><small>ENGINEERING PORTFOLIO / 2026</small></span>
          </Link>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
            <Link href="/#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <span>↗</span></Link>
          </nav>
          <div className="header-actions">
            <button className="icon-button theme-button" onClick={() => setLight((value) => !value)} aria-label={`Switch to ${light ? "dark" : "light"} theme`} title="Toggle theme">{light ? "◐" : "☼"}</button>
            <button ref={triggerRef} className="command-trigger" onClick={() => setPaletteOpen(true)} aria-label="Open command menu"><span>⌘</span><kbd>K</kbd></button>
            <button className="mobile-menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? "×" : "☰"}</button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {paletteOpen && <motion.div className="palette-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPaletteOpen(false); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.16 }}>
          <motion.div className="command-palette" role="dialog" aria-modal="true" aria-label="Quick navigation" onKeyDown={onPaletteKeyDown} initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: reduceMotion ? 0 : 10, scale: reduceMotion ? 1 : 0.99 }} transition={{ duration: reduceMotion ? 0.01 : 0.2 }}>
            <div className="palette-search"><span>⌕</span><input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages, projects, actions..." aria-label="Search commands" /><kbd>ESC</kbd></div>
            <div className="palette-list" role="listbox" aria-label="Commands">
              {filtered.map((item, index) => <button type="button" role="option" aria-selected={selectedIndex === index} key={item.label} className={selectedIndex === index ? "selected" : ""} onMouseEnter={() => setSelectedIndex(index)} onClick={() => selectCommand(item)}>
                <span><strong>{item.label}</strong><small>{item.detail}</small></span><kbd>{item.key}</kbd>
              </button>)}
              {filtered.length === 0 && <p className="palette-empty">No matching command. Try “work”, “systems”, or “contact”.</p>}
            </div>
            <div className="palette-footer"><span>↑ ↓ Navigate · ↵ Select</span><span><kbd>ESC</kbd> Close</span></div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}
