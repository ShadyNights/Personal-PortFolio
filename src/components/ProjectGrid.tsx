"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { projects } from "@/content/site";

type Filter = "ALL" | "AI / ML" | "SECURITY" | "BACKEND";

function matchesFilter(project: (typeof projects)[number], filter: Filter) {
  if (filter === "ALL") return true;
  if (filter === "AI / ML") return /AI|LLM|CLINICAL/i.test(project.category);
  if (filter === "SECURITY") return /SECURITY|IDENTITY|CYBER/i.test(project.category) || /security|authentication|phishing/i.test(project.title);
  return /BACKEND|FULL-STACK/i.test(project.category);
}

export default function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const visible = useMemo(() => projects.filter((project) => matchesFilter(project, filter)), [filter]);
  const filters: Filter[] = ["ALL", "AI / ML", "SECURITY", "BACKEND"];

  return (
    <div className="project-gallery">
      <div className="project-filter-row">
        <div className="filter-label">FILTER BY DISCIPLINE <span>·</span> {String(visible.length).padStart(2, "0")} PROJECTS</div>
        <div className="filter-chips" role="group" aria-label="Filter projects">
          {filters.map((item) => <button key={item} className={filter === item ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
        </div>
      </div>
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => <motion.article key={project.slug} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.34 }} className={`project-card project-${project.accent}`}>
            <div className="project-card-top"><span>{project.index} / 05</span><span className="project-category">{project.category}</span></div>
            <Link href={`/work/${project.slug}`} className="project-visual-link" aria-label={`Open ${project.title} case study`}>
              <div className={`project-visual visual-${project.accent}`}>
                <div className="visual-grid" />
                {project.slug === "email-phishing-detection" && <div className="visual-phishing"><div className="visual-window"><div className="visual-window-head"><i /><i /><i /><span>MAIL / INSPECTION</span></div><div className="mail-line wide" /><div className="mail-line" /><div className="mail-line short" /><div className="threat-meter"><b>THREAT SCORE</b><strong>0.97</strong><span>HIGH RISK SIGNAL</span></div></div><div className="visual-orbit" /></div>}
                {project.slug === "devxtools" && <div className="visual-modules"><div className="module-main"><span>DEVX / CORE</span><strong>Developer<br />workspace</strong><i>↗</i></div><div className="module-small m1">API <b>70+</b></div><div className="module-small m2">MODULES <b>07</b></div><div className="module-small m3">CACHE <b>REDIS</b></div></div>}
                {project.slug === "graphical-password-authentication" && <div className="visual-auth"><div className="auth-grid">{Array.from({ length: 25 }, (_, i) => <i key={i} className={[6, 8, 12, 16, 18].includes(i) ? "selected" : ""} />)}</div><div className="auth-path"><i /><i /><i /><i /><i /></div><div className="auth-tag">CHALLENGE / VERIFIED</div></div>}
                {project.slug === "littleheart-ai-care" && <div className="visual-clinical"><div className="clinical-node node-rule"><span>01</span><b>RULES</b></div><div className="clinical-connector" /><div className="clinical-node node-ml"><span>02</span><b>XGBOOST</b></div><div className="clinical-connector" /><div className="clinical-node node-ai"><span>03</span><b>SAFE NLP</b></div><div className="clinical-foot">DETERMINISTIC → PROBABILISTIC → RESTRICTED</div></div>}
                {project.slug === "self-improving-llm-pipeline" && <div className="visual-loop"><div className="loop-core">LLM<br /><b>↻</b></div><div className="loop-step l1">INFER</div><div className="loop-step l2">EVALUATE</div><div className="loop-step l3">CURATE</div><div className="loop-step l4">IMPROVE</div><svg viewBox="0 0 320 230" aria-hidden="true"><path d="M160 28 C280 28 292 180 180 194 C60 207 30 80 128 36" /></svg></div>}
                <div className="project-visual-index">{project.index}</div>
              </div>
            </Link>
            <div className="project-card-content">
              <div className="project-card-heading"><div><span className="project-kicker">{project.category}</span><h3>{project.title}</h3></div><Link href={`/work/${project.slug}`} className="round-arrow" aria-label={`Read ${project.title} case study`}>↗</Link></div>
              <p>{project.oneLiner}</p>
              <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="project-card-bottom"><span>ENGINEERING CASE STUDY</span><Link href={`/work/${project.slug}`}>Explore project <b>↗</b></Link></div>
            </div>
          </motion.article>)}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
