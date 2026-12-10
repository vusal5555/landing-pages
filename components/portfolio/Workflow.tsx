"use client";

import { useState } from "react";
import { Icon, type IconName } from "./Icon";

const stages = [
  ["Input", "UNSTRUCTURED DATA", "An email, document, or event enters with only the metadata needed to process it.", "mail"],
  ["AI Processing", "UNDERSTAND CONTEXT", "An extraction, classification, or retrieval step turns the input into candidate information.", "spark"],
  ["Decision Making", "APPLY BUSINESS RULES", "Business rules decide whether to proceed, ask for more information, or send the result to a person.", "route"],
  ["Structured Output", "VALIDATE THE SCHEMA", "A schema checks the result’s shape and required fields before it can move downstream.", "code"],
  ["Business Action", "ROUTE THE RESULT", "The validated result goes to a system or team that can take action on it.", "check"],
] as const satisfies readonly (readonly [string, string, string, IconName])[];

export default function Workflow() {
  const [active, setActive] = useState(1);
  return (
    <div className="pf-workflow">
      <div className="pf-window-title">
        <span><i className="pf-status-dot" /> SYSTEM FLOW</span>
        <span>01 — 05</span>
      </div>
      <ol className="pf-flow-list" aria-label="AI system stages">
        {stages.map(([title, label, , icon], index) => (
          <li key={title}>
            <button type="button" className="pf-flow-node" aria-pressed={active === index} aria-controls="workflow-explainer" onClick={() => setActive(index)}>
              <span className="pf-flow-icon"><Icon name={icon} size={16} /></span>
              <span><strong>{title}</strong><small>{label}</small></span>
              <span className="pf-flow-index" aria-hidden="true">0{index + 1}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="pf-workflow-detail" id="workflow-explainer" aria-live="polite">{stages[active][2]}</p>
    </div>
  );
}
