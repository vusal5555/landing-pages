"use client";

import { useEffect, useId, useState } from "react";
import { demos, ragStages } from "@/data/demos";
import type { DemoId } from "@/data/portfolio";
import { Icon } from "./Icon";

function RagArchitecture() {
  const [stage, setStage] = useState(0);
  const id = useId();
  return (
    <div className="pf-rag">
      <p className="pf-demo-label">RAG ARCHITECTURE <span>SELECT A STAGE</span></p>
      <ol aria-label="RAG architecture stages">
        {ragStages.map(([label, , icon], index) => (
          <li key={label}>
            <button type="button" aria-pressed={stage === index} aria-controls={id} onClick={() => setStage(index)}><Icon name={icon} size={16}/>{label}</button>
          </li>
        ))}
      </ol>
      <p id={id} aria-live="polite"><strong>{ragStages[stage][0]}:</strong> {ragStages[stage][1]}</p>
    </div>
  );
}

export default function DemoRunner({ demoId, compact = false }: { demoId: DemoId; compact?: boolean }) {
  const demo = demos[demoId];
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(-1);
  const selectId = useId();
  const sample = demo.samples[selected];
  const complete = step === demo.stages.length;
  const running = step >= 0 && !complete;
  const chat = demoId === "faq";
  const Heading = compact ? "h4" : "h3";

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 420);
    return () => window.clearTimeout(timer);
  }, [step, running]);

  function run() {
    setStep(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? demo.stages.length : 0);
  }

  return (
    <div className={`pf-demo${compact ? " pf-demo-compact" : ""}`}>
      <div className="pf-demo-header">
        <div><Icon name={chat ? "message" : "terminal"} size={18} /><Heading className="pf-demo-title">{demo.title}</Heading></div>
        <span className="pf-badge">SIMULATION · NO LIVE AI</span>
      </div>
      {demoId === "rag" && <RagArchitecture />}
      <div className="pf-demo-grid">
        <div className="pf-demo-input">
          <label className="pf-demo-label" htmlFor={selectId}>{chat ? "01 / SAMPLE QUESTION" : "01 / SAMPLE INPUT"}</label>
          <select id={selectId} value={selected} onChange={(event) => { setSelected(Number(event.target.value)); setStep(-1); }}>
            {demo.samples.map(({ label }, index) => <option key={label} value={index}>{label}</option>)}
          </select>
          <div className={chat ? "pf-chat-question" : "pf-input-text"}>{sample.input}</div>
        </div>
        <div className="pf-demo-output" aria-busy={running}>
          <p className="pf-demo-label">02 / {chat ? "ASSISTANT CHAT" : "WORKFLOW OUTPUT"}</p>
          <ol className="pf-demo-steps" aria-label="Processing stages">
            {demo.stages.map((label, index) => <li key={label} data-state={step === index ? "active" : step > index ? "done" : undefined} aria-current={step === index ? "step" : undefined}><span>{step > index ? <Icon name="check" size={12} /> : index + 1}</span>{label}</li>)}
          </ol>
          <div className="pf-result" aria-live="polite">
            {complete ? <p className={chat ? "pf-chat-answer" : ""}>{sample.result}</p> : <p className="pf-result-placeholder">{running ? "Processing sample…" : "Run the demo to see the result."}</p>}
          </div>
          {complete && sample.source && <blockquote className="pf-source"><strong>{sample.source.title}</strong><p>{sample.source.excerpt}</p></blockquote>}
          {complete && <details className="pf-json"><summary>View JSON output <Icon name="chevron" size={15}/></summary><pre tabIndex={0}><code>{JSON.stringify(sample.output, null, 2)}</code></pre></details>}
        </div>
      </div>
      <div className="pf-demo-footer">
        <div className="pf-actions">
          <button type="button" className="pf-button pf-button-primary" onClick={run} disabled={running}><Icon name="play" size={15}/>{running ? "Running…" : demo.action}</button>
          <button type="button" className="pf-button pf-button-secondary" onClick={() => { setSelected(0); setStep(-1); }}><Icon name="reset" size={15}/> Reset</button>
        </div>
        <details className="pf-technical"><summary>Technical explanation <Icon name="chevron" size={15}/></summary><p>{demo.explanation}</p></details>
      </div>
    </div>
  );
}
