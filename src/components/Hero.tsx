"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/content/site";

const ThreeField = dynamic(() => import("@/components/ThreeField"), {
  ssr: false,
  loading: () => <div className="three-field three-field-loading" aria-hidden="true"><div className="three-field-fallback" /></div>,
});

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? { duration: 0.01 } : { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const };
  return (
    <section className="hero-section" id="top">
      <div className="hero-grid shell">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
            <span className="status-dot" /> INDEPENDENT SYSTEMS & AI ENGINEER <span className="eyebrow-line" /> INDIA · 2026
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.08 }}>
            Engineering<br /><span className="hero-title-muted">what&apos;s</span> <span className="hero-title-accent">next.</span>
          </motion.h1>
          <motion.p className="hero-lede" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.18 }}>
            {profile.headline} <span>{profile.summary}</span>
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.28 }}>
            <Link href="#work" className="button button-primary">Explore selected work <span>↗</span></Link>
            <Link href="/resume/Kashif-Ansari-Resume.pdf" target="_blank" className="button button-quiet">Download résumé <span>↓</span></Link>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ...transition, delay: 0.4 }}>
            <div><span className="meta-label">FOCUS AREAS</span><span>AI / ML · CYBERSECURITY · BACKEND</span></div>
            <div><span className="meta-label">BASED IN</span><span>{profile.location}</span></div>
          </motion.div>
        </div>
        <div className="hero-art" aria-label="Abstract interactive network visualization">
          <div className="hero-art-kicker"><span>FIG. 01</span><span>INTELLIGENCE / SYSTEMS</span></div>
          <ThreeField />
          <div className="hero-art-orbit-label orbit-label-top">MODEL INFERENCE <i>↗</i></div>
          <div className="hero-art-orbit-label orbit-label-right">SECURE BY DESIGN <i>↗</i></div>
          <div className="hero-art-orbit-label orbit-label-bottom">SYSTEMS THINKING <i>↗</i></div>
          <div className="hero-art-coordinate">21°08&apos;N<br />79°05&apos;E</div>
        </div>
      </div>
      <div className="hero-bottom shell"><span>SCROLL TO EXPLORE</span><span className="scroll-line"><i /></span><span>01 / 06</span></div>
      <div className="hero-noise" aria-hidden="true" />
    </section>
  );
}
