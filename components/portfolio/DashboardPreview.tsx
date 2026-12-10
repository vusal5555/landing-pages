"use client";

import { useState } from "react";
import { syntheticReservations } from "@/data/demos";
import { Icon } from "./Icon";

type Reservation = (typeof syntheticReservations)[number];
const filters = ["All", "Needs review", "Approved", "Incomplete"] as const;
type Filter = (typeof filters)[number];

export default function DashboardPreview() {
  const [approvals, setApprovals] = useState<Reservation["id"][]>([]);
  const [selected, setSelected] = useState<Reservation | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const [announcement, setAnnouncement] = useState("");
  const statusOf = (item: Reservation) => approvals.includes(item.id) ? "Approved" : item.status;
  const visible = syntheticReservations.filter((item) => filter === "All" || statusOf(item) === filter);

  return (
    <div className="pf-demo pf-demo-compact pf-dashboard">
      <div className="pf-demo-header">
        <div><Icon name="layout" size={18}/><h4 className="pf-demo-title">Reservation dashboard</h4></div>
        <span className="pf-badge">SYNTHETIC DATA</span>
      </div>
      <p className="pf-dashboard-note">Interactive preview. Approvals only change the state of this demo.</p>
      <div className="pf-dashboard-metrics">
        <div><strong>{syntheticReservations.length}</strong><span>Enquiries</span></div>
        <div><strong>{syntheticReservations.filter((item) => statusOf(item) === "Needs review").length}</strong><span>Needs review</span></div>
        <div><strong>{syntheticReservations.filter((item) => statusOf(item) === "Approved").length}</strong><span>Approved</span></div>
      </div>
      <div className="pf-dashboard-filters" role="group" aria-label="Filter demo reservations">
        {filters.map((name) => <button key={name} type="button" className="pf-button pf-button-secondary" aria-pressed={name === filter} onClick={() => { setFilter(name); setSelected(null); setAnnouncement(""); }}>{name}</button>)}
      </div>
      <ul className="pf-dashboard-rows">
        {visible.map((item) => <li key={item.id}><button type="button" aria-pressed={selected?.id === item.id} onClick={() => setSelected(item)}><span><strong>{item.guest}</strong><small>{item.id} · {item.room}</small></span><span className="pf-badge">{statusOf(item)}</span></button></li>)}
      </ul>
      {!visible.length && <p className="pf-dashboard-note">No reservations in this view.</p>}
      {selected && <div className="pf-dashboard-detail">
        <h5>{selected.guest} · {selected.room}</h5>
        <p>{selected.arrival} → {selected.departure ?? "Departure not provided"} · {selected.guests}</p>
        {statusOf(selected) === "Needs review" && <button className="pf-button pf-button-primary" type="button" onClick={() => {
          setApprovals([...approvals, selected.id]);
          setAnnouncement(`${selected.guest} approved in the preview.`);
          if (filter === "Needs review") setSelected(null);
        }}><Icon name="check" size={15}/> Approve sample reservation</button>}
        {statusOf(selected) === "Approved" && <p className="pf-dashboard-note">Approved in this preview.</p>}
      </div>}
      <p className="pf-form-status" role="status">{announcement}</p>
      <button className="pf-button pf-button-secondary" type="button" onClick={() => { setFilter("All"); setSelected(null); setApprovals([]); setAnnouncement("Dashboard preview reset."); }}><Icon name="reset" size={15}/> Reset preview</button>
    </div>
  );
}
