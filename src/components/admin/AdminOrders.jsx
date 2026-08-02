import React, { useState } from "react";
import { ListOrdered } from "lucide-react";
import { STATUS_STEPS } from "../../constants";
import { formatINR } from "../../utils/format";
import { StatusPill } from "../common/StatusPill";
import { EmptyState } from "../common/EmptyState";

export function AdminOrders({ orders, sellers }) {
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const filtered = orders.filter((o) => {
    if (statusFilter && o.status !== statusFilter) return false;
    if (dateFilter) {
      const d = new Date(o.created_at).toISOString().slice(0, 10);
      if (d !== dateFilter) return false;
    }
    return true;
  }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  const sellerName = (id) => sellers.find((s) => s.id === id)?.business_name || "—";

  return (
    <div>
      <div className="filter-row">
        <select className="text-input filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUS_STEPS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input className="text-input filter-select" type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
        {(statusFilter || dateFilter) && <button className="btn btn-ghost btn-sm" onClick={() => { setStatusFilter(""); setDateFilter(""); }}>Clear</button>}
      </div>

      <div className="admin-table-wrap">
        {filtered.length === 0 ? (
          <EmptyState icon={<ListOrdered size={26} />} title="No orders match" />
        ) : (
          <table className="admin-table">
            <thead>
              <tr><th>Order</th><th>Shop</th><th>Customer</th><th>Payment</th><th>Total</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id}>
                  <td>#{o.id.slice(-6).toUpperCase()}</td>
                  <td>{sellerName(o.seller_id)}</td>
                  <td>{o.customer_name}<div className="cell-sub">{o.customer_id}</div></td>
                  <td>
                    <span className="badge-pay-mode">{o.payment_method || "UPI"}</span>
                    <div className="cell-sub">{o.payment_id ? o.payment_id.slice(-8) : "Prepaid"}</div>
                  </td>
                  <td>{formatINR(o.grand_total)}</td>
                  <td><StatusPill status={o.status} /></td>
                  <td>{new Date(o.created_at).toLocaleDateString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
