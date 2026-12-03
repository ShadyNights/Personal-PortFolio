import Link from "next/link";
import Hero from "@/components/Hero";
import MagneticLink from "@/components/MagneticLink";
import ProjectGrid from "@/components/ProjectGrid";
import CapabilityExplorer from "@/components/CapabilityExplorer";
import PortfolioTerminal from "@/components/PortfolioTerminal";
import EngineeringStudio from "@/components/EngineeringStudio";
import SectionRail from "@/components/SectionRail";
import Reveal from "@/components/Reveal";
import {
  achievements,
  certifications,
  education,
  experience,
  principles,
  profile,
  projects,
} from "@/content/site";

function SectionHeading({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <div className="section-index"><span>{index}</span><i /></div>
      <div className="section-heading-copy"><span className="section-eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <SectionRail />
      <div className="ticker-band" aria-label="Engineering focus areas"><div className="ticker-track"><span>AI SYSTEMS</span><i>✳</i><span>SECURE INFRASTRUCTURE</span><i>✳</i><span>BACKEND ARCHITECTURE</span><i>✳</i><span>FULL-STACK ENGINEERING</span><i>✳</i><span>AI SYSTEMS</span><i>✳</i><span>SECURE INFRASTRUCTURE</span><i>✳</i></div></div>

      <section className="intro-strip shell">
        <div className="intro-label">ENGINEERING PROFILE <span>— 2024 / PRESENT</span></div>
        <p>Five documented engineering systems. Six connected disciplines. One focus: <em>make complex technology work responsibly in the real world.</em></p>
        <div className="intro-stats">
          <div><strong>{String(projects.length).padStart(2, "0")}</strong><span>PROJECT SYSTEMS</span></div>
          <div><strong>70<span>+</span></strong><span>APIs IN DEVXTOOLS</span></div>
          <div><strong>06</strong><span>CORE DISCIPLINES</span></div>
          <div><strong>06</strong><span>CERTIFICATION PROGRAMS</span></div>
        </div>
      </section>

      <section className="section shell" id="work">
        <Reveal><SectionHeading index="01" eyebrow="SELECTED ENGINEERING WORK" title="Built, tested, and shipped." description="A selection of systems across AI, security, and backend engineering. Open a case study to explore the problem, architecture, implementation choices, and reported results." /></Reveal>
        <Reveal delay={0.08}><ProjectGrid /></Reveal>
        <div className="section-footnote"><span>PROJECT METRICS ARE PRESENTED WITH TEST CONTEXT AND LIMITATIONS.</span><span>05 / SELECTED SYSTEMS</span></div>
      </section>

      <section className="section section-studio shell" id="studio">
        <Reveal><SectionHeading index="02" eyebrow="INTERACTIVE ENGINEERING LAB" title="Explore the thinking behind the build." description="Switch between real system patterns, inspect individual boundaries, and run a local email-triage demonstration. The interactions are transparent about what is simulated and what is evidence from the résumé." /></Reveal>
        <Reveal delay={0.06}><EngineeringStudio /></Reveal>
        <div className="studio-principle-strip">
          <div><span>01 / CONTROL</span><strong>Deterministic boundaries</strong><p>Define which component has authority and which components only provide supporting signals.</p></div>
          <div><span>02 / TRACEABILITY</span><strong>Observable decisions</strong><p>Keep inputs, transformations, outcomes, and evidence inspectable across the system lifecycle.</p></div>
          <div><span>03 / RESILIENCE</span><strong>Explicit failure paths</strong><p>Design for bounded retries, safe defaults, rate limits, rollback, and human review.</p></div>
        </div>
      </section>

      <section className="section section-capabilities" id="capabilities">
        <div className="shell">
          <Reveal><SectionHeading index="03" eyebrow="TECHNICAL CAPABILITIES" title="The systems behind the skills." description="Explore the engineering domains, technical toolkit, and project evidence. Select a node to see where each capability is applied." /></Reveal>
          <Reveal delay={0.08}><CapabilityExplorer /></Reveal>
          <div className="capability-note"><span>01 — 06</span><p>Skills are grouped by engineering domain rather than represented as arbitrary proficiency scores. Project links provide the evidence behind the toolkit.</p></div>
        </div>
      </section>

      <section className="section shell" id="approach">
        <Reveal><SectionHeading index="04" eyebrow="ENGINEERING PHILOSOPHY" title="How I think about systems." description="The choices behind the implementation matter as much as the technology used to build it." /></Reveal>
        <div className="principles-grid">
          {principles.map((item, index) => <Reveal key={item.number} delay={index * 0.045}><article className="principle-card"><span>{item.number} / PRINCIPLE</span><div className="principle-mark">{["⌘", "◈", "⌁", "↗"][index]}</div><h3>{item.title}</h3><p>{item.text}</p></article></Reveal>)}
        </div>
        <div className="terminal-section-heading"><div><span className="section-eyebrow">A SMALL INTERACTIVE DETAIL</span><h3>Explore via command line.</h3><p>A limited, read-only command interface for navigating this portfolio. It is not a system shell.</p></div><span className="terminal-section-code">KASHIF.SYS / 001</span></div>
        <Reveal><PortfolioTerminal /></Reveal>
      </section>

      <section className="section section-about" id="about">
        <div className="shell">
          <Reveal><SectionHeading index="05" eyebrow="ABOUT & EXPERIENCE" title="Engineer across the stack." description="An independent engineering practice shaped by hands-on work across AI inference, application security, backend systems, and product delivery." /></Reveal>
          <div className="about-layout">
            <Reveal className="about-narrative"><span className="about-marker">THE SHORT VERSION</span><h3>From model behaviour to the infrastructure underneath it.</h3><p>{profile.summary}</p><p>I am pursuing a B.Tech in Computer Science Engineering with a specialization in Cybersecurity at G.H. Raisoni College of Engineering, Nagpur. My work is self-initiated and project-led: architecture, implementation, security decisions, testing, and deployment are treated as parts of the same engineering responsibility.</p><div className="about-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="/resume/Kashif-Ansari-Resume.pdf" target="_blank">Résumé <span>↗</span></a></div></Reveal>
            <div className="about-timeline">
              <Reveal><div className="timeline-heading"><span>EXPERIENCE</span><span>01 ENTRY</span></div>{experience.map((item) => <article key={item.role} className="timeline-entry"><div className="timeline-dot" /><span className="timeline-period">{item.period}</span><h3>{item.role}</h3><p className="timeline-org">{item.organization}</p><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></article>)}</Reveal>
              <Reveal delay={0.06}><div className="timeline-heading education-heading"><span>EDUCATION</span><span>03 ENTRIES</span></div>{education.map((item) => <article key={item.qualification} className="education-entry"><span>{item.period}</span><div><h4>{item.qualification}</h4><p>{item.institution}</p></div></article>)}</Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell" id="recognition">
        <Reveal><SectionHeading index="06" eyebrow="RECOGNITION & LEADERSHIP" title="Beyond individual builds." description="Hackathon results, technical community work, and programs that have shaped the engineering journey." /></Reveal>
        <div className="recognition-layout">
          <div className="achievement-grid">{achievements.map((item, index) => <Reveal key={item.event} delay={index * 0.035}><article className="achievement-card"><span className="achievement-index">0{index + 1} / RECOGNITION</span><h3>{item.title}</h3><strong>{item.event}</strong><p>{item.detail}</p></article></Reveal>)}</div>
          <Reveal className="cert-panel"><div className="cert-panel-head"><span>CREDENTIALS</span><span>06 PROGRAMS</span></div><h3>Certifications & programs</h3><p>Training and virtual experience across cybersecurity, identity, data analytics, and generative AI.</p><ul>{certifications.map((item) => <li key={item}><i>↗</i>{item}</li>)}</ul></Reveal>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-shell shell">
          <Reveal><span className="section-eyebrow">07 / CONTACT & COLLABORATION</span><h2>Have a complex<br /><span>problem to solve?</span></h2><p>For engineering roles, technical collaborations, or thoughtful conversations about AI systems and secure software, reach out.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}?subject=Engineering%20opportunity`}>Start a conversation <span>↗</span></a><a className="button button-quiet" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span>↗</span></a></div><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a></Reveal>
          <div className="contact-coordinates"><span>BASED IN</span><strong>NAGPUR, INDIA</strong><span>AI SYSTEMS · SECURE SOFTWARE</span><i>INTELLIGENCE × TRUST × EXECUTION</i></div>
        </div>
      </section>

      <footer className="site-footer shell"><Link href="#top" className="footer-brand">K<span>.</span></Link><div className="footer-copy"><strong>KASHIF ANSARI</strong><span>AI SYSTEMS ENGINEER · SECURE INFRASTRUCTURE · FULL-STACK</span></div><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer">GITHUB ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href={`mailto:${profile.email}`}>EMAIL ↗</a></div><span className="footer-year">© 2026</span></footer>
    </main>
  );
}
