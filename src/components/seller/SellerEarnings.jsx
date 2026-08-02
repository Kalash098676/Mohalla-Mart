import React from "react";
import { formatINR } from "../../utils/format";

export function SellerEarnings({ orders, feePercent }) {
  const totalOrders = orders.length;
  const itemSales = orders.reduce((s, o) => s + o.item_total, 0);
  const feesDeducted = orders.reduce((s, o) => s + o.platform_fee, 0);
  const netEarnings = itemSales - feesDeducted;
  const delivered = orders.filter((o) => o.status === "Delivered").length;

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-label">Total orders</div><div className="stat-value">{totalOrders}</div></div>
        <div className="stat-card"><div className="stat-label">Delivered</div><div className="stat-value">{delivered}</div></div>
        <div className="stat-card"><div className="stat-label">Item sales</div><div className="stat-value">{formatINR(itemSales)}</div></div>
        <div className="stat-card"><div className="stat-label">Platform fee ({feePercent}%)</div><div className="stat-value stat-neg">− {formatINR(feesDeducted)}</div></div>
      </div>
      <div className="panel-card net-earnings-card">
        <div className="net-label">Net earnings</div>
        <div className="net-value">{formatINR(netEarnings)}</div>
        <div className="net-sub">Item sales minus platform fee, across all orders.</div>
      </div>
    </div>
  );
}
