"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import BookingLink from "./BookingLink";
import { Icon } from "./Icon";

const navigation = [["Home", "#top"], ["Services", "#services"], ["Case Studies", "#case-studies"], ["Pricing", "#pricing"], ["Portfolio", "#work"], ["About", "#about"]] as const;

export function Brand() {
  return <a className="pf-brand" href="#top"><span className="pf-brand-mark" aria-hidden="true"><Icon name="spark" size={21} /></span>Novra<span>AI</span></a>;
}

export function PortfolioNav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <header className="pf-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) { close(); toggle.current?.focus(); }
    }}>
      <a className="pf-skip" href="#main-content">Skip to content</a>
      <nav className="pf-container pf-nav" aria-label="Main navigation">
        <Brand />
        <button ref={toggle} type="button" className="pf-mobile-toggle" aria-expanded={open} aria-controls="portfolio-nav-links" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
        <div className={`pf-nav-links${open ? " pf-nav-open" : ""}`} id="portfolio-nav-links">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
          <BookingLink variant="nav" onClick={close}>Book a Call</BookingLink>
        </div>
      </nav>
    </header>
  );
}

export function TabSet({ labels, selected, onSelect, label, children }: {
  labels: readonly string[];
  selected: number;
  onSelect: (index: number) => void;
  label: string;
  children: ReactNode;
}) {
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % labels.length; break;
      case "ArrowLeft": next = (index + labels.length - 1) % labels.length; break;
      case "Home": next = 0; break;
      case "End": next = labels.length - 1; break;
      default: return;
    }
    event.preventDefault();
    onSelect(next);
    buttons.current[next]?.focus();
  }
  return (
    <>
      <div className="pf-tabs" role="tablist" aria-label={label}>
        {labels.map((text, index) => (
          <button key={text} ref={(button) => { buttons.current[index] = button; }} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => onSelect(index)} onKeyDown={(event) => navigate(event, index)}>{text}</button>
        ))}
      </div>
      {labels.map((text, index) => (
        <div key={text} id={`${id}-panel-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} hidden={selected !== index} tabIndex={selected === index ? 0 : -1}>
          {selected === index ? children : null}
        </div>
      ))}
    </>
  );
}

export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div initial={false} whileInView={reduced ? undefined : { y: [5, 0] }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.36, ease: "easeOut" }}>
        {children}
      </m.div>
    </LazyMotion>
  );
}
