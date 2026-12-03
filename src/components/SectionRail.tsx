"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "work", label: "Selected work", number: "01" },
  { id: "studio", label: "Systems lab", number: "02" },
  { id: "capabilities", label: "Capabilities", number: "03" },
  { id: "approach", label: "Engineering approach", number: "04" },
  { id: "about", label: "About & experience", number: "05" },
  { id: "recognition", label: "Recognition", number: "06" },
  { id: "contact", label: "Contact", number: "07" },
];

export default function SectionRail() {
  const [activeId, setActiveId] = useState("work");

  useEffect(() => {
    const elements = links.map((link) => document.getElementById(link.id)).filter((element): element is HTMLElement => Boolean(element));
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveId(visible.target.id);
    }, { rootMargin: "-28% 0px -52% 0px", threshold: [0.05, 0.18, 0.35, 0.6] });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="section-rail" aria-label="Page sections">
      <div className="section-rail-line" />
      {links.map((link) => <a key={link.id} href={`#${link.id}`} className={activeId === link.id ? "active" : ""} aria-label={link.label} aria-current={activeId === link.id ? "location" : undefined}>
        <span className="rail-number">{link.number}</span><span className="rail-label">{link.label}</span><i />
      </a>)}
      <button type="button" className="rail-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Scroll to top">↑</button>
    </nav>
  );
}
