"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/content/site";

const ThreeField = dynamic(() => import("@/components/ThreeField"), {
  ssr: false,
  loading: () => <div className="three-field three-field-loading" aria-hidden="true"><div className="three-field-fallback" /></div>,
});

const roleLines = [
  { short: "AI SYSTEMS ENGINEER", code: "01 / INTELLIGENCE" },
  { short: "SECURE SYSTEMS ARCHITECT", code: "02 / TRUST" },
  { short: "FULL-STACK BUILDER", code: "03 / EXECUTION" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const transition = reduceMotion ? { duration: 0.01 } : { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const };

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setRoleIndex((current) => (current + 1) % roleLines.length), 3900);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="hero-section" id="top">
      <div className="hero-ambient hero-ambient-one" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-two" aria-hidden="true" />
      <div className="hero-grid shell">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
            <span className="status-dot" /> INDEPENDENT SYSTEMS & AI ENGINEER <span className="eyebrow-line" /> INDIA · 2026
          </motion.div>
          <motion.div className="hero-role-switcher" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.05 }} aria-live="off">
            <span>{roleLines[roleIndex].code}</span>
            <AnimatePresence mode="wait"><motion.strong key={roleIndex} initial={{ opacity: 0, y: 10, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -9, filter: "blur(4px)" }} transition={{ duration: reduceMotion ? 0.01 : 0.32 }}>{roleLines[roleIndex].short}</motion.strong></AnimatePresence>
            <div className="role-progress"><i style={{ transform: `scaleX(${(roleIndex + 1) / roleLines.length})` }} /></div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 32, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ ...transition, delay: 0.08 }}>
            Intelligent<br /><span className="hero-title-muted">systems.</span><br /><span className="hero-title-accent">Engineered.</span>
          </motion.h1>
          <motion.p className="hero-lede" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.18 }}>
            {profile.headline} <span>{profile.summary}</span>
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.28 }}>
            <Link href="#work" className="button button-primary magnetic-button">Explore selected work <span>↗</span></Link>
            <Link href="/resume/Kashif-Ansari-Resume.pdf" target="_blank" className="button button-quiet">Download résumé <span>↓</span></Link>
          </motion.div>
          <motion.div className="hero-proof-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ...transition, delay: 0.37 }}>
            <div><strong>05</strong><span>ENGINEERING<br />SYSTEMS</span></div>
            <i />
            <div><strong>70<span>+</span></strong><span>API SURFACE<br />IN DEVXTOOLS</span></div>
            <i />
            <div><strong>06</strong><span>CORE TECHNICAL<br />DISCIPLINES</span></div>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ...transition, delay: 0.43 }}>
            <div><span className="meta-label">ENGINEERING FOCUS</span><span>AI / ML · CYBERSECURITY · BACKEND · FULL-STACK</span></div>
            <div><span className="meta-label">BASED IN</span><span>{profile.location}</span></div>
          </motion.div>
        </div>
        <div className="hero-art" aria-label="Interactive 3D system network visualization">
          <div className="hero-art-kicker"><span>FIG. 01 / SYSTEM FIELD</span><span>INTELLIGENCE × INFRASTRUCTURE</span></div>
          <ThreeField />
          <div className="hero-art-orbit-label orbit-label-top">MODEL INFERENCE <i>↗</i></div>
          <div className="hero-art-orbit-label orbit-label-right">SECURE BY DESIGN <i>↗</i></div>
          <div className="hero-art-orbit-label orbit-label-bottom">SYSTEMS THINKING <i>↗</i></div>
          <div className="hero-art-coordinate">SYSTEM / 001<br />SIGNAL / CONNECTED</div>
          <div className="hero-vertical-stamp">KASHIF ANSARI — ENGINEERING PORTFOLIO</div>
        </div>
      </div>
      <div className="hero-bottom shell"><span>SCROLL TO EXPLORE</span><span className="scroll-line"><i /></span><span>01 / 08</span></div>
      <div className="hero-noise" aria-hidden="true" />
    </section>
  );
}
