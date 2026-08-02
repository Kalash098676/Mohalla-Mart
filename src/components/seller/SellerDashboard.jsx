import React, { useState } from "react";
import { LogOut } from "lucide-react";
import { SellerProducts } from "./SellerProducts";
import { SellerOrders } from "./SellerOrders";
import { SellerEarnings } from "./SellerEarnings";

export function SellerDashboard({ seller, products, orders, settings, allProducts, setProducts, allOrders, setOrders, onLogout }) {
  const [tab, setTab] = useState("products");

  return (
    <div className="screen-pad">
      <div className="dash-header">
        <div>
          <div className="dash-eyebrow">Seller dashboard</div>
          <h2 className="dash-title">{seller.business_name}</h2>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onLogout}><LogOut size={14} /> Sign out</button>
      </div>

      <div className="tab-row">
        <button className={`tab ${tab === "products" ? "active" : ""}`} onClick={() => setTab("products")}>Products</button>
        <button className={`tab ${tab === "orders" ? "active" : ""}`} onClick={() => setTab("orders")}>Orders {orders.length > 0 && <span className="tab-badge">{orders.length}</span>}</button>
        <button className={`tab ${tab === "earnings" ? "active" : ""}`} onClick={() => setTab("earnings")}>Earnings</button>
      </div>

      {tab === "products" && (
        <SellerProducts seller={seller} products={products} allProducts={allProducts} setProducts={setProducts} />
      )}
      {tab === "orders" && (
        <SellerOrders orders={orders} allOrders={allOrders} setOrders={setOrders} />
      )}
      {tab === "earnings" && (
        <SellerEarnings orders={orders} feePercent={settings.platformFeePercent} />
      )}
    </div>
  );
}
