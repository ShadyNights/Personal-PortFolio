"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { skillGroups } from "@/content/site";

export default function CapabilityExplorer() {
  const [activeId, setActiveId] = useState<string>(skillGroups[0].id);
  const active = skillGroups.find((group) => group.id === activeId) ?? skillGroups[0];

  return (
    <div className="capability-explorer">
      <div className="capability-map" aria-label="Select a technical capability">
        <div className="capability-map-orbit orbit-one" />
        <div className="capability-map-orbit orbit-two" />
        <div className="capability-map-core"><span>CORE</span><strong>ENGINEERING<br />SYSTEMS</strong><i>✳</i></div>
        {skillGroups.map((group, index) => <button key={group.id} className={`capability-node capability-node-${index + 1} ${activeId === group.id ? "selected" : ""}`} onClick={() => setActiveId(group.id)} aria-pressed={activeId === group.id}>
          <span>{group.number}</span><b>{group.title}</b><i>{activeId === group.id ? "●" : "↗"}</i>
        </button>)}
        <div className="capability-map-caption">INTERCONNECTED DISCIPLINES / SELECT A NODE</div>
      </div>
      <div className="capability-detail" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24 }}>
            <div className="detail-index">CAPABILITY / {active.number}</div>
            <h3>{active.title}</h3>
            <p className="detail-short">{active.short}</p>
            <p className="detail-description">{active.description}</p>
            <div className="detail-divider" />
            <span className="detail-label">TECHNICAL TOOLKIT</span>
            <div className="skill-tags">{active.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            <span className="detail-label evidence-label">PROJECT EVIDENCE</span>
            <div className="evidence-list">{active.evidence.map((item) => <span key={item}><i>↗</i>{item}</span>)}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
