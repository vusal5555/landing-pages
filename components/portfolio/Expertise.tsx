"use client";

import { useState } from "react";
import { skills } from "@/data/portfolio";
import { Icon } from "./Icon";
import { TabSet } from "./PortfolioControls";

const groups = Object.keys(skills) as (keyof typeof skills)[];
const lettermarks: Record<string, string> = { Groq: "G", LlamaIndex: "Li", FAISS: "F", pgvector: "pg" };

export default function Expertise() {
  const [selected, setSelected] = useState(0);
  return (
    <TabSet labels={groups} selected={selected} onSelect={setSelected} label="Technology categories">
      <ul className="pf-skill-grid" key={selected}>
        {skills[groups[selected]].map(([name, logo]) => (
          <li key={name}>
            <span className="pf-skill-icon" aria-hidden="true">
              {logo ? <svg viewBox="0 0 24 24" width="21" height="21" focusable="false"><use href={`/portfolio-tech.svg#${logo}`} /></svg> : lettermarks[name] ? <b>{lettermarks[name]}</b> : <Icon name="code" size={20} />}
            </span>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </TabSet>
  );
}
