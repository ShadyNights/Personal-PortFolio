"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import type { CSSProperties } from "react";

type FlowNode = { id: string; title: string; kicker: string; body: string; detail: string };
type Flow = { id: string; name: string; summary: string; nodes: FlowNode[] };

const flows: Flow[] = [
  {
    id: "threat",
    name: "Threat intelligence",
    summary: "A layered email threat workflow: normalize hostile input, classify, add transparent risk signals, and return an analyst-oriented result.",
    nodes: [
      { id: "ingest", title: "Message ingest", kicker: "01 / INPUT", body: "Email content, headers, URLs, and sender context enter through a bounded request contract.", detail: "Input size limits, content-type validation, parsing boundaries, and correlation IDs establish a controlled entry point." },
      { id: "sanitize", title: "Adversarial preprocessing", kicker: "02 / NORMALIZE", body: "Normalize obfuscation and extract inspectable artifacts before inference.", detail: "URL extraction, text normalization, suspicious encoding checks, and entity extraction provide features without silently trusting the message body." },
      { id: "model", title: "BERT inference", kicker: "03 / MODEL", body: "A fine-tuned transformer estimates the phishing class from message content.", detail: "Inference is one evidence source. Model output should be calibrated, monitored for drift, and interpreted with the dataset and split used during evaluation." },
      { id: "explain", title: "Explainability layer", kicker: "04 / SIGNALS", body: "URL anomalies, urgency indicators, and entities add context to the classification.", detail: "The interface exposes contributing signals so a security analyst can inspect why a message was escalated instead of receiving an opaque label." },
      { id: "review", title: "Analyst decision", kicker: "05 / RESPONSE", body: "A risk summary supports triage while leaving final action with an accountable operator.", detail: "The system can prioritize a queue, retain evidence, and surface a confidence band. Quarantine or blocking should follow explicit policy and review." },
    ],
  },
  {
    id: "identity",
    name: "Zero-trust identity",
    summary: "A challenge-response authentication path that protects secrets, limits replay, and treats each session as a controlled lifecycle.",
    nodes: [
      { id: "challenge", title: "Challenge issue", kicker: "01 / REQUEST", body: "A short-lived challenge is bound to a request and device context.", detail: "Challenge identifiers, TTLs, nonces, and rate limits prevent stale or repeated submissions from being accepted as fresh activity." },
      { id: "client", title: "Client proof", kicker: "02 / PROVE", body: "The client submits a graphical proof without sending a reusable plaintext coordinate secret.", detail: "The client should avoid exposing reusable secrets in logs, browser storage, URLs, or analytics events." },
      { id: "verify", title: "Credential verify", kicker: "03 / VERIFY", body: "Credential material is verified through a hardened password-hashing pipeline.", detail: "Argon2id parameter selection, constant-time comparison where applicable, and abuse throttling belong at the verification boundary." },
      { id: "session", title: "Session rotation", kicker: "04 / SESSION", body: "A verified proof receives a constrained session with rotation and device binding.", detail: "Short-lived access, refresh-token rotation, revocation, replay resistance, and session anomaly handling reduce exposure after authentication." },
    ],
  },
  {
    id: "llm",
    name: "LLM improvement loop",
    summary: "A feedback-driven lifecycle that separates inference, evaluation, curation, and retraining orchestration.",
    nodes: [
      { id: "infer", title: "Inference", kicker: "01 / GENERATE", body: "The application produces a response using a versioned prompt and model configuration.", detail: "Persist model and prompt versions with request metadata so later evaluation can reproduce the conditions that generated an output." },
      { id: "feedback", title: "Feedback capture", kicker: "02 / OBSERVE", body: "User feedback and downstream signals are captured with provenance.", detail: "Feedback should be deduplicated, rate-limited, privacy-filtered, and protected from being treated as ground truth by default." },
      { id: "evaluate", title: "Quality evaluation", kicker: "03 / SCORE", body: "Evaluation checks outputs against explicit quality criteria and test cases.", detail: "A stable rubric, representative evaluation set, regression tests, and human review help distinguish true progress from noisy feedback." },
      { id: "curate", title: "Data curation", kicker: "04 / CURATE", body: "Only eligible examples move into a reviewed training or evaluation dataset.", detail: "Quality gates, PII handling, provenance, deduplication, and dataset versioning maintain traceability and reduce feedback poisoning risk." },
      { id: "orchestrate", title: "Orchestrated update", kicker: "05 / IMPROVE", body: "A controlled workflow schedules retraining or configuration changes and measures the result.", detail: "Promotion should depend on offline evaluation, regression checks, cost controls, canary rollout, and a rollback path—not an automatic update from every rating." },
    ],
  },
];

type Signal = { label: string; explanation: string; weight: number };
type Analysis = { score: number; level: "LOW" | "REVIEW" | "HIGH"; signals: Signal[] };

const sampleMessages = [
  {
    label: "Credential warning",
    value: "From: IT Helpdesk\nSubject: URGENT — Account access expires today\n\nYour mailbox will be suspended. Verify your account immediately at http://bit.ly/account-check and confirm your password to keep access.",
  },
  {
    label: "Payment request",
    value: "From: Finance Operations\nSubject: Final invoice notice\n\nPlease process the attached payment immediately. Your vendor account is on hold until the outstanding transfer is confirmed. Open https://pay.example.invalid/confirm to continue.",
  },
  {
    label: "Routine update",
    value: "From: Engineering Updates\nSubject: Weekly platform release notes\n\nThe deployment summary is available in the internal project workspace. The release includes dependency updates, a dashboard improvement, and documentation changes. Please review it during your next team check-in.",
  },
];

function analyzeMessage(value: string): Analysis {
  const text = value.toLowerCase();
  const signals: Signal[] = [];
  const add = (condition: boolean, label: string, explanation: string, weight: number) => {
    if (condition) signals.push({ label, explanation, weight });
  };

  add(/\b(urgent|immediately|final warning|act now|within \d+ hours|expires today|suspended)\b/.test(text), "Urgency language", "The message creates time pressure to encourage a fast response.", 18);
  add(/\b(password|passcode|credentials|sign in|log in|verify your account|account verification)\b/.test(text), "Credential request", "The content asks for or references sensitive account-access information.", 25);
  add(/\b(bank|payroll|it helpdesk|administrator|microsoft 365|google workspace|finance operations)\b/.test(text), "Trusted-brand / authority framing", "The sender text invokes an organization or authority that may be used for impersonation.", 12);
  add(/\b(payment|wire transfer|invoice|vendor account|bank details|outstanding transfer)\b/.test(text), "Financial action", "The message introduces a payment or financial-account action.", 15);

  const urls = value.match(/https?:\/\/[^\s)>]+/gi) ?? [];
  add(urls.length > 0, "Embedded URL", `${urls.length} URL${urls.length === 1 ? "" : "s"} found in the message body. A URL alone is not proof of maliciousness.`, 8);
  const suspiciousUrl = urls.some((raw) => /bit\.ly|tinyurl|t\.co|is\.gd|cutt\.ly|\.invalid\b|xn--|@/.test(raw.toLowerCase()));
  add(suspiciousUrl, "URL needs inspection", "A shortener, test-only domain, punycode marker, or unusual URL pattern was found.", 20);
  add(/\b(open the attachment|enable macros|download the file|view document)\b/.test(text), "Attachment / download prompt", "The message encourages opening or downloading a file.", 10);

  const score = Math.min(100, signals.reduce((sum, signal) => sum + signal.weight, 0));
  return { score, level: score >= 55 ? "HIGH" : score >= 25 ? "REVIEW" : "LOW", signals };
}

export default function EngineeringStudio() {
  const reduceMotion = useReducedMotion();
  const [activeFlowId, setActiveFlowId] = useState(flows[0].id);
  const activeFlow = flows.find((flow) => flow.id === activeFlowId) ?? flows[0];
  const [activeNodeId, setActiveNodeId] = useState(activeFlow.nodes[0].id);
  const activeNode = activeFlow.nodes.find((node) => node.id === activeNodeId) ?? activeFlow.nodes[0];
  const [message, setMessage] = useState(sampleMessages[0].value);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [analysisCount, setAnalysisCount] = useState(0);

  const flowIndex = useMemo(() => flows.findIndex((flow) => flow.id === activeFlowId), [activeFlowId]);

  const changeFlow = (id: string) => {
    const next = flows.find((flow) => flow.id === id) ?? flows[0];
    setActiveFlowId(next.id);
    setActiveNodeId(next.nodes[0].id);
  };

  const runAnalysis = () => {
    if (!message.trim()) {
      setAnalysis({ score: 0, level: "LOW", signals: [{ label: "No message content", explanation: "Paste an email sample before running the local heuristic check.", weight: 0 }] });
      return;
    }
    setAnalysis(analyzeMessage(message));
    setAnalysisCount((count) => count + 1);
  };

  return (
    <div className="engineering-studio">
      <div className="studio-topline"><div><span className="studio-live-dot" /> INTERACTIVE SYSTEMS LAB</div><span>CLIENT-SIDE DEMONSTRATION / NO EXTERNAL API</span></div>
      <div className="studio-workbench">
        <section className="architecture-console" aria-label="Interactive system architecture explorer">
          <div className="studio-panel-heading"><div><span className="studio-kicker">01 / ARCHITECTURE EXPLORER</span><h3>Trace the system.</h3></div><span className="studio-panel-code">SYS.ARCH / 0{flowIndex + 1}</span></div>
          <div className="flow-tabs" role="tablist" aria-label="Choose system architecture">
            {flows.map((flow) => <button key={flow.id} type="button" role="tab" aria-selected={flow.id === activeFlowId} className={flow.id === activeFlowId ? "flow-tab active" : "flow-tab"} onClick={() => changeFlow(flow.id)}>{flow.name}</button>)}
          </div>
          <p className="flow-summary">{activeFlow.summary}</p>
          <div className={`flow-diagram flow-${activeFlow.id}`}>
            <svg className="flow-connectors" viewBox="0 0 900 180" preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="flowGradient" x1="0" x2="1"><stop offset="0" stopColor="#72e4c6" stopOpacity=".16"/><stop offset=".5" stopColor="#72e4c6" stopOpacity=".8"/><stop offset="1" stopColor="#8c9dff" stopOpacity=".18"/></linearGradient></defs>
              <path d="M70 90 H830" stroke="url(#flowGradient)" strokeWidth="2" strokeDasharray="7 7" fill="none" />
              <path d="M70 90 H830" className="flow-pulse-path" fill="none" />
            </svg>
            {activeFlow.nodes.map((node, index) => <button key={node.id} type="button" className={`flow-node ${activeNodeId === node.id ? "active" : ""}`} onClick={() => setActiveNodeId(node.id)} aria-pressed={activeNodeId === node.id} style={{ "--node-index": index } as CSSProperties}>
              <span className="flow-node-index">{String(index + 1).padStart(2, "0")}</span><span className="flow-node-orb"><i /></span><strong>{node.title}</strong><small>{node.kicker}</small>
            </button>)}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={`${activeFlow.id}-${activeNode.id}`} className="flow-node-detail" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.2 }}>
              <span>{activeNode.kicker}</span><h4>{activeNode.title}</h4><p>{activeNode.body}</p><small>{activeNode.detail}</small>
            </motion.div>
          </AnimatePresence>
          <div className="flow-progress"><span>STEP {String(activeFlow.nodes.findIndex((node) => node.id === activeNode.id) + 1).padStart(2, "0")} / {String(activeFlow.nodes.length).padStart(2, "0")}</span><div><i style={{ width: `${((activeFlow.nodes.findIndex((node) => node.id === activeNode.id) + 1) / activeFlow.nodes.length) * 100}%` }} /></div><span>SELECT A NODE TO INSPECT</span></div>
        </section>

        <section className="threat-console" aria-label="Local email threat triage demonstration">
          <div className="studio-panel-heading"><div><span className="studio-kicker">02 / THREAT TRIAGE SANDBOX</span><h3>Inspect a message.</h3></div><span className="sandbox-shield">LOCAL ONLY <i>◈</i></span></div>
          <p className="sandbox-intro">Run a transparent, rule-based heuristic pass against a sample email. This is an interface demonstration, not the BERT model from the project.</p>
          <div className="sample-row" role="group" aria-label="Load sample email">
            {sampleMessages.map((sample) => <button key={sample.label} type="button" onClick={() => { setMessage(sample.value); setAnalysis(null); }}>{sample.label}</button>)}
          </div>
          <label className="sandbox-label" htmlFor="sandbox-message">MESSAGE BODY / SAMPLE INPUT</label>
          <textarea id="sandbox-message" value={message} maxLength={5000} onChange={(event) => { setMessage(event.target.value); setAnalysis(null); }} spellCheck={false} aria-describedby="sandbox-limit-note" />
          <div className="sandbox-input-meta"><span id="sandbox-limit-note">MAX 5,000 CHARACTERS · PROCESSED LOCALLY IN THIS BROWSER</span><span>{message.length.toLocaleString()}/5,000</span></div>
          <div className="sandbox-actions"><button type="button" className="button button-primary" onClick={runAnalysis}>Run local inspection <span>↗</span></button><span>RUNS: {String(analysisCount).padStart(3, "0")}</span></div>
          <AnimatePresence mode="wait">
            {analysis && <motion.div key={`${analysisCount}-${analysis.score}`} className={`sandbox-result result-${analysis.level.toLowerCase()}`} initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.22 }} aria-live="polite">
              <div className="result-head"><div><span>HEURISTIC RISK INDICATOR</span><strong>{analysis.level}</strong></div><div className="result-score"><b>{analysis.score}</b><small>/ 100</small></div></div>
              <div className="result-meter"><i style={{ width: `${analysis.score}%` }} /></div>
              <div className="result-signals">
                {analysis.signals.length ? analysis.signals.map((signal) => <div key={signal.label}><span><i />{signal.label}</span><small>{signal.explanation}</small></div>) : <div><span><i />No configured red flags found</span><small>This does not establish that the message is safe. The heuristic set is intentionally small and is not a trained classifier.</small></div>}
              </div>
            </motion.div>}
          </AnimatePresence>
          <div className="sandbox-disclaimer"><i>ⓘ</i><span>Illustrative heuristic only. It does not call the BERT model, perform reputation lookups, or determine whether a real email is safe.</span></div>
        </section>
      </div>
      <div className="studio-foot"><span>ENGINEERING IS VISIBLE IN THE BOUNDARIES, NOT JUST THE OUTPUT.</span><span>INTERACT WITH NODES · RUN A LOCAL TEST</span></div>
    </div>
  );
}
