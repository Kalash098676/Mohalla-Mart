import React, { useState } from "react";
import { LogOut, Users, ListOrdered, BarChart3, Settings as SettingsIcon } from "lucide-react";
import { AdminSellers } from "./AdminSellers";
import { AdminOrders } from "./AdminOrders";
import { AdminRevenue } from "./AdminRevenue";
import { AdminSettings } from "./AdminSettings";

export function AdminApp({ sellers, products, orders, settings, setSellers, setOrders, setSettings }) {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("sellers");

  if (!authed) {
    return (
      <div className="screen-pad">
        <div className="auth-card">
          <h2 className="dash-title" style={{ marginBottom: 4 }}>Admin login</h2>
          <p className="mock-note" style={{ marginTop: 0 }}>Demo password: <b>admin123</b></p>
          <div className="form-stack">
            <input className="text-input" type="password" value={pw} placeholder="Password" onChange={(e) => setPw(e.target.value)} />
            {error && <div className="field-error">{error}</div>}
            <button className="btn btn-primary btn-block" onClick={() => pw === "admin123" ? setAuthed(true) : setError("Incorrect password.")}>Log in</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-pad">
      <div className="dash-header">
        <div>
          <div className="dash-eyebrow">Admin dashboard</div>
          <h2 className="dash-title">Platform control centre</h2>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setAuthed(false)}><LogOut size={14} /> Sign out</button>
      </div>

      <div className="tab-row">
        <button className={`tab ${tab === "sellers" ? "active" : ""}`} onClick={() => setTab("sellers")}><Users size={14} /> Sellers</button>
        <button className={`tab ${tab === "orders" ? "active" : ""}`} onClick={() => setTab("orders")}><ListOrdered size={14} /> Orders</button>
        <button className={`tab ${tab === "revenue" ? "active" : ""}`} onClick={() => setTab("revenue")}><BarChart3 size={14} /> Revenue</button>
        <button className={`tab ${tab === "settings" ? "active" : ""}`} onClick={() => setTab("settings")}><SettingsIcon size={14} /> Settings</button>
      </div>

      {tab === "sellers" && <AdminSellers sellers={sellers} setSellers={setSellers} products={products} />}
      {tab === "orders" && <AdminOrders orders={orders} sellers={sellers} />}
      {tab === "revenue" && <AdminRevenue orders={orders} sellers={sellers} />}
      {tab === "settings" && <AdminSettings settings={settings} setSettings={setSettings} />}
    </div>
  );
}
