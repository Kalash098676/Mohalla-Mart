import React, { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { LOCALITIES } from "../../constants";

export function LocalityPicker({ onPick }) {
  const [sel, setSel] = useState("");
  return (
    <div className="locality-screen">
      <div className="locality-card">
        <div className="radar-wrap">
          <div className="radar-ring r1" />
          <div className="radar-ring r2" />
          <div className="radar-ring r3" />
          <div className="radar-pin"><MapPin size={22} /></div>
        </div>
        <h1 className="locality-title">Shops near you, delivered fast</h1>
        <p className="locality-sub">Tell us your locality — we'll only show sellers who can actually deliver to your doorstep.</p>
        <select className="locality-select" value={sel} onChange={(e) => setSel(e.target.value)}>
          <option value="">Select your locality / pin code area…</option>
          {LOCALITIES.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <button
          className="btn btn-primary btn-block"
          disabled={!sel}
          onClick={() => onPick(LOCALITIES.find((l) => l.id === sel))}
        >
          Find shops near me <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
