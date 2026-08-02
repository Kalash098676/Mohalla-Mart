import React, { useState } from "react";
import { PauseCircle, LogOut } from "lucide-react";
import { SellerAuth } from "./SellerAuth";
import { SellerDashboard } from "./SellerDashboard";

export function SellerApp({ sellers, products, orders, settings, setSellers, setProducts, setOrders }) {
  const [loggedInId, setLoggedInId] = useState(null);
  const seller = sellers.find((s) => s.id === loggedInId);

  if (!seller) {
    return (
      <SellerAuth
        sellers={sellers}
        setSellers={setSellers}
        onLogin={(id) => setLoggedInId(id)}
      />
    );
  }

  if (seller.status !== "approved") {
    return (
      <div className="screen-pad">
        <div className="pending-card">
          <PauseCircle size={30} />
          <h2>{seller.status === "pending" ? "Application pending approval" : "Account " + seller.status}</h2>
          <p>{seller.status === "pending"
            ? "Your seller account is awaiting admin approval. You'll be able to list products once approved."
            : "Your seller account has been " + seller.status + " by the admin. Contact support for help."}</p>
          <button className="btn btn-ghost btn-block" onClick={() => setLoggedInId(null)}><LogOut size={14} /> Sign out</button>
        </div>
      </div>
    );
  }

  return (
    <SellerDashboard
      seller={seller}
      products={products.filter((p) => p.seller_id === seller.id)}
      orders={orders.filter((o) => o.seller_id === seller.id)}
      settings={settings}
      allProducts={products}
      setProducts={setProducts}
      allOrders={orders}
      setOrders={setOrders}
      onLogout={() => setLoggedInId(null)}
    />
  );
}
