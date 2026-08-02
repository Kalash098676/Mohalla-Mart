import React, { useState, useEffect, useCallback } from "react";
import { ShoppingCart, Store, ShieldCheck, Radar } from "lucide-react";
import { APP_NAME, STORAGE_KEYS } from "./constants";
import { loadKey, saveKey } from "./utils/storage";
import { defaultSellers, defaultProducts, defaultSettings } from "./data/defaultData";

import { CustomerApp } from "./components/customer/CustomerApp";
import { SellerApp } from "./components/seller/SellerApp";
import { AdminApp } from "./components/admin/AdminApp";

export default function App() {
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(true);
  const [sellers, setSellers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [settings, setSettings] = useState(defaultSettings());

  useEffect(() => {
    (async () => {
      let s = await loadKey(STORAGE_KEYS.sellers, null);
      let p = await loadKey(STORAGE_KEYS.products, null);
      let o = await loadKey(STORAGE_KEYS.orders, null);
      let b = await loadKey(STORAGE_KEYS.bookings, null);
      let st = await loadKey(STORAGE_KEYS.settings, null);

      if (!s) { s = defaultSellers(); await saveKey(STORAGE_KEYS.sellers, s); }
      if (!p) {
        p = defaultProducts();
        await saveKey(STORAGE_KEYS.products, p);
      } else {
        const defaults = defaultProducts();
        let updated = false;
        p = p.map((item) => {
          const match = defaults.find((d) => d.name === item.name);
          if (match && match.image_url !== item.image_url) {
            updated = true;
            return { ...item, image_url: match.image_url };
          }
          return item;
        });
        if (updated) {
          await saveKey(STORAGE_KEYS.products, p);
        }
      }
      if (!o) { o = []; await saveKey(STORAGE_KEYS.orders, o); }
      if (!b) { b = []; await saveKey(STORAGE_KEYS.bookings, b); }
      if (!st) { st = defaultSettings(); await saveKey(STORAGE_KEYS.settings, st); }

      setSellers(s); setProducts(p); setOrders(o); setBookings(b); setSettings(st);
      setLoading(false);
    })();
  }, []);

  const persistSellers = useCallback((next) => { setSellers(next); saveKey(STORAGE_KEYS.sellers, next); }, []);
  const persistProducts = useCallback((next) => { setProducts(next); saveKey(STORAGE_KEYS.products, next); }, []);
  const persistOrders = useCallback((next) => { setOrders(next); saveKey(STORAGE_KEYS.orders, next); }, []);
  const persistBookings = useCallback((next) => { setBookings(next); saveKey(STORAGE_KEYS.bookings, next); }, []);
  const persistSettings = useCallback((next) => { setSettings(next); saveKey(STORAGE_KEYS.settings, next); }, []);

  const resetDemo = useCallback(async () => {
    const s = defaultSellers(), p = defaultProducts(), o = [], b = [], st = defaultSettings();
    await Promise.all([
      saveKey(STORAGE_KEYS.sellers, s), saveKey(STORAGE_KEYS.products, p),
      saveKey(STORAGE_KEYS.orders, o), saveKey(STORAGE_KEYS.bookings, b),
      saveKey(STORAGE_KEYS.settings, st),
    ]);
    setSellers(s); setProducts(p); setOrders(o); setBookings(b); setSettings(st);
  }, []);

  return (
    <div className="mm-root">
      <header className="mm-header">
        <div className="mm-header-inner">
          <div className="mm-logo">
            <span className="mm-logo-mark"><Radar size={18} /></span>
            <span className="mm-logo-text">{APP_NAME}</span>
          </div>
          <nav className="mm-role-tabs">
            <button className={`role-tab ${role === "customer" ? "active" : ""}`} onClick={() => setRole("customer")}>
              <ShoppingCart size={15} /> <span>Customer</span>
            </button>
            <button className={`role-tab ${role === "seller" ? "active" : ""}`} onClick={() => setRole("seller")}>
              <Store size={15} /> <span>Seller</span>
            </button>
            <button className={`role-tab ${role === "admin" ? "active" : ""}`} onClick={() => setRole("admin")}>
              <ShieldCheck size={15} /> <span>Admin</span>
            </button>
          </nav>
          <button className="reset-btn" onClick={resetDemo} title="Reset demo data">Reset demo</button>
        </div>
      </header>

      <main className="mm-main">
        {loading ? (
          <div className="loading-wrap">Loading {APP_NAME}…</div>
        ) : role === "customer" ? (
          <CustomerApp
            sellers={sellers}
            products={products}
            orders={orders}
            bookings={bookings}
            settings={settings}
            setSellers={persistSellers}
            setOrders={persistOrders}
            setBookings={persistBookings}
          />
        ) : role === "seller" ? (
          <SellerApp
            sellers={sellers}
            products={products}
            orders={orders}
            bookings={bookings}
            settings={settings}
            setSellers={persistSellers}
            setProducts={persistProducts}
            setOrders={persistOrders}
            setBookings={persistBookings}
          />
        ) : (
          <AdminApp
            sellers={sellers}
            products={products}
            orders={orders}
            settings={settings}
            setSellers={persistSellers}
            setOrders={persistOrders}
            setSettings={persistSettings}
          />
        )}
      </main>
    </div>
  );
}
