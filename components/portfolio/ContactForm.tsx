"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { budgets, projectTypes } from "@/data/consulting";
import { profile } from "@/data/portfolio";
import { Icon } from "./Icon";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function ContactForm() {
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [draft, setDraft] = useState<{ href: string; body: string } | null>(null);
  const [status, setStatus] = useState("");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const get = (name: string) => String(fields.get(name) ?? "").trim();
    for (const [field, message] of [["name", "Enter your name."], ["description", "Describe your project."]] as const) {
      if (!get(field)) {
        const input = form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement;
        input.setCustomValidity(message);
        input.reportValidity();
        return;
      }
    }
    const subject = `Novra AI consulting enquiry: ${get("type")}`;
    const body = [
      `Name: ${get("name")}`,
      `Reply-to: ${get("email")}`,
      `Engagement type: ${get("type")}`,
      `Estimated budget: ${get("budget")}`,
      "",
      get("description"),
    ].join("\r\n");
    setDraft({ body, href: `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` });
    setStatus("Draft ready. Nothing has been sent yet.");
  }

  return (
    <form id="contact-form" tabIndex={-1} aria-labelledby="contact-form-title" className="pf-contact-form pf-surface" onSubmit={prepare} onChange={(event) => {
      const field = event.target;
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
      setDraft(null);
      setStatus("");
    }}>
      <h3 id="contact-form-title">Tell us about your project</h3>
      <div className="pf-form-grid">
        <label>Name <input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email <input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
        <label>Engagement type <select name="type" required defaultValue=""><option value="" disabled>Select an engagement type</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
        <label>Estimated budget (USD) <select name="budget" defaultValue={budgets[0]}>{budgets.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
      </div>
      <label>Project description <textarea name="description" rows={4} required maxLength={1500} placeholder="What are you trying to build or improve?" /></label>
      <p className="pf-form-hint">This form prepares an email draft. You’ll send it from your email app.</p>
      <button type="submit" className="pf-button pf-button-primary" disabled={!ready}>Prepare email draft <Icon name="arrow" size={16} /></button>
      <p className="pf-form-status" role="status">{status}</p>
      {draft && <div className="pf-contact-draft">
        <div className="pf-actions">
          <a className="pf-button pf-button-secondary" href={draft.href}>Open email draft <Icon name="external" size={15} /></a>
          <button type="button" className="pf-button pf-button-secondary" onClick={async () => {
            try { await navigator.clipboard.writeText(draft.body); setStatus("Message copied."); }
            catch { setStatus("Couldn’t copy automatically. Use the draft preview to select and copy your message."); }
          }}>Copy message</button>
        </div>
        <details className="pf-technical"><summary>Preview draft <Icon name="chevron" size={15} /></summary><pre tabIndex={0}>{draft.body}</pre></details>
      </div>}
    </form>
  );
}
