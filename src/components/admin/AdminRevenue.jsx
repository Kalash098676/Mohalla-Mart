import React from "react";
import { formatINR } from "../../utils/format";

export function AdminRevenue({ orders, sellers }) {
  const totalPlatformFees = orders.reduce((s, o) => s + o.platform_fee, 0);
  const totalDelivery = orders.reduce((s, o) => s + o.delivery_charge, 0);
  const totalOrders = orders.length;
  const gmv = orders.reduce((s, o) => s + o.grand_total, 0);
  const approvedSellers = sellers.filter((s) => s.status === "approved").length;

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-label">Total orders</div><div className="stat-value">{totalOrders}</div></div>
        <div className="stat-card"><div className="stat-label">Platform fees collected</div><div className="stat-value stat-pos">{formatINR(totalPlatformFees)}</div></div>
        <div className="stat-card"><div className="stat-label">Delivery charges collected</div><div className="stat-value">{formatINR(totalDelivery)}</div></div>
        <div className="stat-card"><div className="stat-label">Gross merchandise value</div><div className="stat-value">{formatINR(gmv)}</div></div>
        <div className="stat-card"><div className="stat-label">Active sellers</div><div className="stat-value">{approvedSellers}</div></div>
      </div>
    </div>
  );
}
