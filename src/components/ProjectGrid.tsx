"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { projects } from "@/content/site";

type Filter = "ALL" | "AI / ML" | "SECURITY" | "BACKEND";

function matchesFilter(project: (typeof projects)[number], filter: Filter) {
  if (filter === "ALL") return true;
  if (filter === "AI / ML") return /AI|LLM|CLINICAL/i.test(project.category) || /phishing|llm/i.test(project.title);
  if (filter === "SECURITY") return /SECURITY|IDENTITY|CYBER/i.test(project.category) || /security|authentication|phishing/i.test(project.title);
  return /BACKEND|FULL-STACK/i.test(project.category);
}

function cardTilt(event: ReactPointerEvent<HTMLElement>) {
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const visual = card.querySelector<HTMLElement>(".project-visual");
  if (!visual) return;
  const bounds = visual.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / Math.max(bounds.width, 1);
  const y = (event.clientY - bounds.top) / Math.max(bounds.height, 1);
  visual.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
  visual.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
  card.style.setProperty("--spot-x", `${x * 100}%`);
  card.style.setProperty("--spot-y", `${y * 100}%`);
}

function resetTilt(event: ReactPointerEvent<HTMLElement>) {
  const visual = event.currentTarget.querySelector<HTMLElement>(".project-visual");
  visual?.style.setProperty("--tilt-x", "0deg");
  visual?.style.setProperty("--tilt-y", "0deg");
  event.currentTarget.style.setProperty("--spot-x", "50%");
  event.currentTarget.style.setProperty("--spot-y", "50%");
}

export default function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const reduceMotion = useReducedMotion();
  const visible = useMemo(() => projects.filter((project) => {
    const searchable = `${project.title} ${project.category} ${project.oneLiner} ${project.stack.join(" ")}`.toLowerCase();
    return matchesFilter(project, filter) && searchable.includes(query.trim().toLowerCase());
  }), [filter, query]);
  const filters: Filter[] = ["ALL", "AI / ML", "SECURITY", "BACKEND"];

  return (
    <div className={`project-gallery project-gallery-${view}`}>
      <div className="project-controlbar">
        <div className="project-search"><span>⌕</span><input aria-label="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search systems, stacks, disciplines..." /><kbd>{visible.length.toString().padStart(2, "0")}</kbd></div>
        <div className="project-view-switch" aria-label="Project layout"><button type="button" onClick={() => setView("grid")} aria-pressed={view === "grid"} title="Grid view">▦</button><button type="button" onClick={() => setView("list")} aria-pressed={view === "list"} title="List view">☷</button></div>
      </div>
      <div className="project-filter-row">
        <div className="filter-label">FILTER BY DISCIPLINE <span>·</span> {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} SYSTEMS</div>
        <div className="filter-chips" role="group" aria-label="Filter projects">
          {filters.map((item) => <button key={item} className={filter === item ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
        </div>
      </div>
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => <motion.article key={project.slug} layout={!reduceMotion} initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }} transition={{ duration: reduceMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }} onPointerMove={cardTilt} onPointerLeave={resetTilt} className={`project-card project-${project.accent}`}>
            <div className="project-card-top"><span>{project.index} / {String(projects.length).padStart(2, "0")}</span><span className="project-category">{project.category}</span></div>
            <Link href={`/work/${project.slug}`} className="project-visual-link" aria-label={`Open ${project.title} case study`}>
              <div className={`project-visual visual-${project.accent}`}>
                <div className="visual-grid" />
                {project.slug === "email-phishing-detection" && <div className="visual-phishing"><div className="visual-window"><div className="visual-window-head"><i /><i /><i /><span>MAIL / INSPECTION</span></div><div className="mail-line wide" /><div className="mail-line" /><div className="mail-line short" /><div className="threat-meter"><b>THREAT SCORE</b><strong>0.97</strong><span>HIGH RISK SIGNAL</span></div></div><div className="visual-orbit" /></div>}
                {project.slug === "devxtools" && <div className="visual-modules"><div className="module-main"><span>DEVX / CORE</span><strong>Developer<br />workspace</strong><i>↗</i></div><div className="module-small m1">API <b>70+</b></div><div className="module-small m2">MODULES <b>07</b></div><div className="module-small m3">CACHE <b>REDIS</b></div></div>}
                {project.slug === "graphical-password-authentication" && <div className="visual-auth"><div className="auth-grid">{Array.from({ length: 25 }, (_, index) => <i key={index} className={[6, 8, 12, 16, 18].includes(index) ? "selected" : ""} />)}</div><div className="auth-path"><i /><i /><i /><i /><i /></div><div className="auth-tag">CHALLENGE / VERIFIED</div></div>}
                {project.slug === "littleheart-ai-care" && <div className="visual-clinical"><div className="clinical-node node-rule"><span>01</span><b>RULES</b></div><div className="clinical-connector" /><div className="clinical-node node-ml"><span>02</span><b>XGBOOST</b></div><div className="clinical-connector" /><div className="clinical-node node-ai"><span>03</span><b>SAFE NLP</b></div><div className="clinical-foot">DETERMINISTIC → PROBABILISTIC → RESTRICTED</div></div>}
                {project.slug === "self-improving-llm-pipeline" && <div className="visual-loop"><div className="loop-core">LLM<br /><b>↻</b></div><div className="loop-step l1">INFER</div><div className="loop-step l2">EVALUATE</div><div className="loop-step l3">CURATE</div><div className="loop-step l4">IMPROVE</div><svg viewBox="0 0 320 230" aria-hidden="true"><path d="M160 28 C280 28 292 180 180 194 C60 207 30 80 128 36" /></svg></div>}
                <div className="project-visual-index">{project.index}</div>
                <div className="project-visual-hover"><span>OPEN CASE STUDY</span><b>↗</b></div>
              </div>
            </Link>
            <div className="project-card-content">
              <div className="project-card-heading"><div><span className="project-kicker">{project.category}</span><h3>{project.title}</h3></div><Link href={`/work/${project.slug}`} className="round-arrow" aria-label={`Read ${project.title} case study`}>↗</Link></div>
              <p>{project.oneLiner}</p>
              <div className="project-tags">{project.stack.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div>
              <div className="project-evidence-row"><span>{project.metrics[0]?.value ?? "SYSTEM"}</span><small>{project.metrics[0]?.label ?? "ENGINEERING WORK"}</small><i>REPORTED / PROJECT DATA</i></div>
              <div className="project-card-bottom"><span>ENGINEERING CASE STUDY</span><Link href={`/work/${project.slug}`}>Explore project <b>↗</b></Link></div>
            </div>
          </motion.article>)}
        </AnimatePresence>
      </motion.div>
      {visible.length === 0 && <div className="project-empty"><span>NO MATCHING SYSTEMS</span><p>Try a different keyword or reset the discipline filter.</p><button type="button" onClick={() => { setQuery(""); setFilter("ALL"); }}>Reset filters ↗</button></div>}
      <div className="project-gallery-foot"><span>SELECT A SYSTEM TO OPEN ITS ARCHITECTURE NOTES</span><span>DATA SET / {String(projects.length).padStart(2, "0")} PROJECTS</span></div>
    </div>
  );
}
