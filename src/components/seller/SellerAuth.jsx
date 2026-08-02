import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { LOCALITIES, CATEGORIES } from "../../constants";
import { uid } from "../../utils/format";

export function SellerAuth({ sellers, setSellers, onLogin }) {
  const [mode, setMode] = useState("login");
  const [selId, setSelId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [signup, setSignup] = useState({ business_name: "", category: "Cosmetics", locality_id: "", delivery_radius_km: 5, password: "" });
  const [signupDone, setSignupDone] = useState(false);

  function handleLogin() {
    const s = sellers.find((x) => x.id === selId);
    if (!s) { setError("Please select your shop."); return; }
    if (s.password !== password) { setError("Incorrect password."); return; }
    setError("");
    onLogin(s.id);
  }

  function handleSignup() {
    if (!signup.business_name.trim() || !signup.locality_id || !signup.password) {
      setError("Please fill in all fields."); return;
    }
    const loc = LOCALITIES.find((l) => l.id === signup.locality_id);
    const newSeller = {
      id: uid("s"),
      business_name: signup.business_name.trim(),
      category: signup.category,
      locality_id: loc.id,
      address: loc.name,
      lat: loc.lat, lng: loc.lng,
      delivery_radius_km: Number(signup.delivery_radius_km) || 5,
      status: "pending",
      password: signup.password,
    };
    setSellers([...sellers, newSeller]);
    setSignupDone(true);
    setError("");
  }

  if (signupDone) {
    return (
      <div className="screen-pad">
        <div className="pending-card">
          <CheckCircle2 size={30} />
          <h2>Signup received!</h2>
          <p>Your shop "{signup.business_name}" has been submitted for review. An admin will approve your account shortly.</p>
          <button className="btn btn-primary btn-block" onClick={() => { setSignupDone(false); setMode("login"); }}>Back to login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-pad">
      <div className="auth-card">
        <div className="auth-tabs">
          <button className={`auth-tab ${mode === "login" ? "active" : ""}`} onClick={() => { setMode("login"); setError(""); }}>Log in</button>
          <button className={`auth-tab ${mode === "signup" ? "active" : ""}`} onClick={() => { setMode("signup"); setError(""); }}>New seller? Sign up</button>
        </div>

        {mode === "login" ? (
          <div className="form-stack">
            <label className="field-label">Your shop</label>
            <select className="text-input" value={selId} onChange={(e) => setSelId(e.target.value)}>
              <option value="">Select your shop…</option>
              {sellers.map((s) => <option key={s.id} value={s.id}>{s.business_name}</option>)}
            </select>
            <label className="field-label">Password</label>
            <input className="text-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Demo password: seller123" />
            {error && <div className="field-error">{error}</div>}
            <button className="btn btn-primary btn-block" onClick={handleLogin}>Log in</button>
            <p className="mock-note">Demo tip: pick any shop and use password <b>seller123</b>.</p>
          </div>
        ) : (
          <div className="form-stack">
            <label className="field-label">Shop / business name</label>
            <input className="text-input" value={signup.business_name} onChange={(e) => setSignup({ ...signup, business_name: e.target.value })} placeholder="e.g. Priya General Store" />
            <label className="field-label">Category</label>
            <select className="text-input" value={signup.category} onChange={(e) => setSignup({ ...signup, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <label className="field-label">Locality</label>
            <select className="text-input" value={signup.locality_id} onChange={(e) => setSignup({ ...signup, locality_id: e.target.value })}>
              <option value="">Select locality…</option>
              {LOCALITIES.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
            <label className="field-label">Delivery radius (km)</label>
            <input className="text-input" type="number" min={1} max={20} value={signup.delivery_radius_km} onChange={(e) => setSignup({ ...signup, delivery_radius_km: e.target.value })} />
            <label className="field-label">Set a password</label>
            <input className="text-input" type="password" value={signup.password} onChange={(e) => setSignup({ ...signup, password: e.target.value })} />
            {error && <div className="field-error">{error}</div>}
            <button className="btn btn-primary btn-block" onClick={handleSignup}>Submit for approval</button>
          </div>
        )}
      </div>
    </div>
  );
}
