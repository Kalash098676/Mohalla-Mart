import React, { useState } from "react";
import { Check } from "lucide-react";

export function AdminSettings({ settings, setSettings }) {
  const [radius, setRadius] = useState(settings.deliveryRadiusKm);
  const [fee, setFee] = useState(settings.platformFeePercent);
  const [saved, setSaved] = useState(false);

  function save() {
    setSettings({ deliveryRadiusKm: Number(radius), platformFeePercent: Number(fee) });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div className="panel-card" style={{ maxWidth: 420 }}>
      <h3 style={{ marginTop: 0 }}>Platform-wide settings</h3>
      <label className="field-label">Delivery radius (km)</label>
      <input className="text-input" type="number" min={1} max={50} value={radius} onChange={(e) => setRadius(e.target.value)} />
      <p className="settings-hint">Customers only see sellers within this distance of their locality.</p>
      <label className="field-label">Platform fee (%)</label>
      <input className="text-input" type="number" min={0} max={30} value={fee} onChange={(e) => setFee(e.target.value)} />
      <p className="settings-hint">Applied to every order's item total, deducted from seller earnings.</p>
      <button className="btn btn-primary" onClick={save}>Save settings</button>
      {saved && <div className="field-success"><Check size={14} /> Settings saved</div>}
    </div>
  );
}
