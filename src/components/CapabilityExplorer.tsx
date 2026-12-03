"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { skillGroups } from "@/content/site";

function evidenceHref(label: string) {
  const text = label.toLowerCase();
  if (text.includes("phishing")) return "/work/email-phishing-detection";
  if (text.includes("devxtools")) return "/work/devxtools";
  if (text.includes("graphical")) return "/work/graphical-password-authentication";
  if (text.includes("littleheart")) return "/work/littleheart-ai-care";
  if (text.includes("llm")) return "/work/self-improving-llm-pipeline";
  return "/#work";
}

export default function CapabilityExplorer() {
  const [activeId, setActiveId] = useState<string>(skillGroups[0].id);
  const reduceMotion = useReducedMotion();
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [copyLabel, setCopyLabel] = useState("COPY TOOLKIT");
  const active = skillGroups.find((group) => group.id === activeId) ?? skillGroups[0];

  const copyToolkit = async () => {
    try {
      await navigator.clipboard.writeText(`${active.title}\n${active.skills.join(" · ")}`);
      setCopyLabel("COPIED");
      window.setTimeout(() => setCopyLabel("COPY TOOLKIT"), 1600);
    } catch {
      setCopyLabel("COPY UNAVAILABLE");
      window.setTimeout(() => setCopyLabel("COPY TOOLKIT"), 1600);
    }
  };

  return (
    <div className="capability-explorer">
      <div className="capability-map" aria-label="Select a technical capability">
        <svg className="capability-connectors" viewBox="0 0 600 600" aria-hidden="true">
          <defs><linearGradient id="capLine" x1="0" x2="1"><stop offset="0" stopColor="#79e7c8" stopOpacity=".05"/><stop offset=".5" stopColor="#79e7c8" stopOpacity=".7"/><stop offset="1" stopColor="#9aa8ff" stopOpacity=".08"/></linearGradient></defs>
          <g stroke="url(#capLine)" strokeWidth="1.2" fill="none"><path d="M300 300 L300 74"/><path d="M300 300 L488 180"/><path d="M300 300 L488 420"/><path d="M300 300 L300 526"/><path d="M300 300 L112 420"/><path d="M300 300 L112 180"/><circle cx="300" cy="300" r="155" strokeDasharray="3 8" opacity=".5"/><circle cx="300" cy="300" r="220" opacity=".25"/></g>
          <g fill="#8df5d7"><circle cx="300" cy="74" r="3"/><circle cx="488" cy="180" r="3"/><circle cx="488" cy="420" r="3"/><circle cx="300" cy="526" r="3"/><circle cx="112" cy="420" r="3"/><circle cx="112" cy="180" r="3"/></g>
        </svg>
        <div className="capability-map-orbit orbit-one" />
        <div className="capability-map-orbit orbit-two" />
        <motion.div className="capability-map-core" animate={reduceMotion ? undefined : { boxShadow: ["0 0 0 9px rgba(155,230,213,.035), 0 0 55px rgba(75,191,158,.1)", "0 0 0 16px rgba(155,230,213,.025), 0 0 85px rgba(75,191,158,.2)", "0 0 0 9px rgba(155,230,213,.035), 0 0 55px rgba(75,191,158,.1)"] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}><span>CORE / 06</span><strong>ENGINEERING<br />SYSTEMS</strong><i>✳</i></motion.div>
        {skillGroups.map((group, index) => <motion.button key={group.id} className={`capability-node capability-node-${index + 1} ${activeId === group.id ? "selected" : ""}`} onClick={() => { setActiveId(group.id); setActiveSkill(null); }} aria-pressed={activeId === group.id} whileHover={reduceMotion ? undefined : { scale: 1.035 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
          <span>{group.number}</span><b>{group.title}</b><i>{activeId === group.id ? "●" : "↗"}</i>
        </motion.button>)}
        <div className="capability-map-caption"><span>INTERCONNECTED DISCIPLINES</span><span>SELECT A NODE TO INSPECT</span></div>
      </div>
      <div className="capability-detail" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={active.id} initial={{ opacity: 0, y: 15, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(2px)" }} transition={{ duration: 0.26 }}>
            <div className="detail-index">CAPABILITY / {active.number} <span>— {active.skills.length} TOOLING AREAS</span></div>
            <h3>{active.title}</h3>
            <p className="detail-short">{active.short}</p>
            <p className="detail-description">{active.description}</p>
            <div className="detail-divider" />
            <div className="detail-toolkit-head"><span className="detail-label">TECHNICAL TOOLKIT</span><button type="button" onClick={copyToolkit}>{copyLabel} ↗</button></div>
            <div className="skill-tags">{active.skills.map((skill) => <button type="button" key={skill} onClick={() => setActiveSkill(skill)} className={activeSkill === skill ? "active" : ""} aria-pressed={activeSkill === skill}>{skill}</button>)}</div>
            <AnimatePresence mode="wait">{activeSkill && <motion.div className="selected-skill-note" key={activeSkill} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}><span>SELECTED TOOL /</span><strong>{activeSkill}</strong><p>This technology is part of the {active.title.toLowerCase()} toolkit. Explore the project evidence below to see the context in which it is used.</p></motion.div>}</AnimatePresence>
            <span className="detail-label evidence-label">PROJECT EVIDENCE</span>
            <div className="evidence-list">{active.evidence.map((item) => <Link href={evidenceHref(item)} key={item}><i>↗</i>{item}<span>OPEN CASE STUDY</span></Link>)}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
