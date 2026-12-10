"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { playgroundModes } from "@/data/demos";
import { TabSet } from "./PortfolioControls";

const DemoRunner = dynamic(() => import("./DemoRunner"), { loading: () => <p role="status" className="pf-load">Loading demonstration…</p> });
const labels = playgroundModes.map(([, label]) => label);

export default function Playground() {
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = container.current;
    if (!element || visible) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { rootMargin: "440px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);
  const [demoId] = playgroundModes[selected];
  return (
    <div ref={container}>
      <TabSet labels={labels} selected={selected} onSelect={(index) => { setSelected(index); setVisible(true); }} label="Playground demonstrations">
        {visible ? <DemoRunner key={demoId} demoId={demoId} /> : <div className="pf-load">Interactive demonstration</div>}
      </TabSet>
    </div>
  );
}
