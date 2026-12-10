"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { categories, type Project } from "@/data/portfolio";
import { Icon } from "./Icon";
import { TabSet } from "./PortfolioControls";

const DemoRunner = dynamic(() => import("./DemoRunner"), { loading: () => <p role="status" className="pf-load">Loading demonstration…</p> });
const DashboardPreview = dynamic(() => import("./DashboardPreview"), { loading: () => <p role="status" className="pf-load">Loading dashboard preview…</p> });
const showLabels = ["All Projects", ...categories];

function ProjectCover({ kind }: { kind: "hotel-booking" | "heydata" }) {
  if (kind === "hotel-booking") {
    return (
      <div className="pf-project-cover pf-project-cover-agent" aria-hidden="true">
        <div className="pf-cover-caption"><i className="pf-status-dot" /> EXTRACTION PIPELINE</div>
        <div className="pf-cover-diagram">
          <div className="pf-cover-chip"><Icon name="mail" size={18} /><span>Email</span></div>
          <i className="pf-cover-wire"/>
          <div className="pf-cover-chip pf-cover-active"><Icon name="spark" size={20} /><span>AI agent</span></div>
          <i className="pf-cover-wire"/>
          <div className="pf-cover-chip"><Icon name="code" size={18} /><span>JSON</span></div>
        </div>
        <div className="pf-cover-foot">INPUT <span>→</span> EXTRACT <span>→</span> VALIDATE</div>
      </div>
    );
  }
  return (
    <div className="pf-project-cover pf-project-cover-rag" aria-hidden="true">
      <div className="pf-cover-caption"><i className="pf-status-dot" /> RETRIEVAL PIPELINE</div>
      <div className="pf-cover-diagram">
        <div className="pf-cover-chip"><Icon name="file" size={18} /><span>Docs</span></div>
        <i className="pf-cover-wire"/>
        <div className="pf-cover-chip pf-cover-active"><Icon name="database" size={20} /><span>Index</span></div>
        <i className="pf-cover-wire"/>
        <div className="pf-cover-chip"><Icon name="message" size={18} /><span>Answer</span></div>
      </div>
      <div className="pf-cover-foot">INDEX <span>→</span> RETRIEVE <span>→</span> GROUND</div>
    </div>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const hasCase = project.problem && project.solution;
  const cover = featured && (project.id === "hotel-booking" || project.id === "heydata") ? project.id : null;
  const evaluation = project.evaluation;
  return (
    <article className={`pf-project pf-spotlight${cover ? " pf-project-feature" : ""}${cover === "hotel-booking" ? " pf-project-lead" : ""}`}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
      }}>
      {cover && <ProjectCover kind={cover} />}
      <div className="pf-project-body">
        <div className="pf-project-top">
          <span className="pf-icon-tile"><Icon name={project.icon} size={19} /></span>
          <span className="pf-project-type">{project.categories[0] ?? "Additional project"}</span>
          {project.status && <span className="pf-badge pf-badge-status">{project.status}</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {evaluation && <p className="pf-evaluation"><strong>{(evaluation.correct / evaluation.total * 100).toFixed(1)}%</strong> · {evaluation.correct} of {evaluation.total} predictions correct on a historical test set. This is not a broader accuracy claim.</p>}
        {project.stack && <ul className="pf-tag-list" aria-label="Technology stack">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>}
        {hasCase ? (
          <details className="pf-case" onToggle={(event) => setExpanded(event.currentTarget.open)}>
            <summary><span>Case study{project.demo ? " & demo" : ""}</span><Icon name="chevron" size={17} /></summary>
            <div className="pf-case-content">
              <dl><dt>Business problem</dt><dd>{project.problem}</dd><dt>Solution</dt><dd>{project.solution}</dd></dl>
              {project.capabilities && <ul className="pf-tag-list" aria-label="Capabilities">{project.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>}
              {!project.stack && <p className="pf-case-note">Project-specific stack not published.</p>}
              {expanded && project.demo && (project.demo === "dashboard" ? <DashboardPreview /> : <DemoRunner demoId={project.demo} compact />)}
            </div>
          </details>
        ) : <p className="pf-case-note">Detailed case study and stack not published.</p>}
      </div>
    </article>
  );
}

export default function ProjectShowcase({ projects }: { projects: readonly Project[] }) {
  const [selected, setSelected] = useState(0);
  const category = categories[selected - 1];
  const ordered = [...projects].sort((a, b) => Number(b.id === "hotel-booking") - Number(a.id === "hotel-booking") || Number(b.id === "heydata") - Number(a.id === "heydata"));
  const visible = category ? ordered.filter((project) => project.categories.includes(category)) : ordered;
  return (
    <TabSet labels={showLabels} selected={selected} onSelect={setSelected} label="Filter projects">
      <div className="pf-showcase-count">{String(visible.length).padStart(2, "0")} PROJECTS</div>
      <div className="pf-project-grid">
        {visible.map((project) => <ProjectCard key={project.id} project={project} featured={selected === 0} />)}
      </div>
    </TabSet>
  );
}
