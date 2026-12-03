import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import CaseStudyTools from "@/components/CaseStudyTools";
import { projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: { title: `${project.title} — Kashif Ansari`, description: project.oneLiner, type: "article" },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const nextProject = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];

  return (
    <main id="main-content" className={`case-study case-${project.accent}`}>
      <section id="top" className="case-hero shell">
        <div className="case-breadcrumb"><Link href="/#work">WORK</Link><span>/</span><span>{project.index} — {project.category}</span></div>
        <Reveal><span className="section-eyebrow">ENGINEERING CASE STUDY / {project.index}</span><h1>{project.title}</h1><p className="case-subtitle">{project.oneLiner}</p><div className="case-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></Reveal>
        <div className="case-hero-art"><div className="case-art-orbit" /><div className="case-art-core"><span>{project.index}</span><strong>{project.category.split(" / ")[0]}</strong><i>✳</i></div><div className="case-art-lines"><i /><i /><i /><i /><i /></div><span className="case-art-caption">SYSTEM STUDY / {project.index}</span></div>
        <div className="case-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer" className="button button-primary">Open live project <span>↗</span></a>}{project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="button button-quiet">View source code <span>↗</span></a>}<CaseStudyTools title={project.title} /></div>
      </section>

      <section className="case-metrics shell">
        {project.metrics.map((metric) => <div key={metric.label} className="case-metric"><strong>{metric.value}</strong><span>{metric.label}</span>{metric.context && <small>{metric.context}</small>}</div>)}
      </section>

      <section className="case-content shell">
        <div className="case-main-column">
          <Reveal><div className="case-section-label">01 / OVERVIEW</div><h2>What the system does.</h2><p className="case-body-lede">{project.overview}</p></Reveal>
          <Reveal><div className="case-section-label">02 / PROBLEM</div><h2>The engineering problem.</h2><p>{project.problem}</p></Reveal>
          <Reveal><div className="case-section-label">03 / APPROACH</div><h2>How it was approached.</h2><div className="case-list">{project.approach.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p></div>)}</div></Reveal>
          <Reveal><div className="case-section-label">04 / SYSTEM FLOW</div><h2>Architecture at a glance.</h2><div className="architecture-flow">{project.architecture.map((item, index) => <div className="architecture-step" key={item}><span>0{index + 1}</span><strong>{item}</strong>{index < project.architecture.length - 1 && <i>↓</i>}</div>)}</div></Reveal>
          <Reveal><div className="case-section-label">05 / SECURITY & RELIABILITY</div><h2>Controls and considerations.</h2><div className="case-list compact">{project.security.map((item, index) => <div key={item}><span>↗</span><p>{item}</p></div>)}</div></Reveal>
          <Reveal><div className="case-section-label">06 / OUTCOMES</div><h2>Reported outcomes.</h2><div className="case-outcomes">{project.outcomes.map((item) => <div key={item}><i>↗</i><p>{item}</p></div>)}</div></Reveal>
          <Reveal><div className="case-caveat"><span>MEASUREMENT & SCOPE NOTE</span><p>{project.caveat}</p></div></Reveal>
        </div>
        <aside className="case-sidebar"><div className="sidebar-sticky"><span className="sidebar-label">PROJECT NAVIGATION</span><a href="#top">Back to top ↑</a><a href="/#work">All selected work ↗</a><div className="sidebar-divider" /><span className="sidebar-label">TECHNOLOGY</span><div className="sidebar-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="sidebar-divider" /><span className="sidebar-label">NEXT CASE STUDY</span><Link href={`/work/${nextProject.slug}`} className="next-project-link"><small>{nextProject.index} / {nextProject.category}</small><strong>{nextProject.title}</strong><i>↗</i></Link></div></aside>
      </section>

      <section className="case-next shell"><span>CONTINUE EXPLORING</span><Link href={`/work/${nextProject.slug}`}><strong>{nextProject.title}</strong><i>↗</i></Link><Link href="/#work" className="all-work-link">Back to all projects ←</Link></section>
    </main>
  );
}
