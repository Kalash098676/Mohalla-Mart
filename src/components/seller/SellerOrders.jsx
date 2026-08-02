import React from "react";
import { ListOrdered, User as UserIcon, Phone, CheckCircle2 } from "lucide-react";
import { STATUS_STEPS } from "../../constants";
import { formatINR } from "../../utils/format";
import { StatusPill } from "../common/StatusPill";
import { EmptyState } from "../common/EmptyState";

export function SellerOrders({ orders, allOrders, setOrders }) {
  function advance(order) {
    const idx = STATUS_STEPS.indexOf(order.status);
    if (idx >= STATUS_STEPS.length - 1) return;
    const nextStatus = STATUS_STEPS[idx + 1];
    setOrders(allOrders.map((o) => o.id === order.id ? { ...o, status: nextStatus } : o));
  }
  const sorted = [...orders].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return (
    <div>
      {sorted.length === 0 ? (
        <EmptyState icon={<ListOrdered size={26} />} title="No orders yet" subtitle="Orders from customers will show up here." />
      ) : (
        <div className="order-list">
          {sorted.map((o) => (
            <div className="seller-order-card" key={o.id}>
              <div className="soc-head">
                <div>
                  <div className="soc-id">#{o.id.slice(-6).toUpperCase()}</div>
                  <div className="soc-date">{new Date(o.created_at).toLocaleString("en-IN")}</div>
                </div>
                <StatusPill status={o.status} />
              </div>
              <div className="soc-customer"><UserIcon size={13} /> {o.customer_name} · <Phone size={12} /> {o.customer_id}</div>
              <div className="soc-address">{o.customer_address}</div>
              <div className="soc-pay-tag">
                <span>Payment: <strong>{o.payment_method || "UPI"}</strong></span>
                <span className={`status-badge ${(o.payment_method || "").includes("COD") ? "badge-warning" : "badge-success"}`}>
                  {o.payment_status || ((o.payment_method || "").includes("COD") ? "COD - Pending" : "SUCCESS")}
                </span>
              </div>
              <div className="soc-items">
                {o.items.map((it) => <div key={it.product_id} className="otc-item-row"><span>{it.name} × {it.qty}</span><span>{formatINR(it.price * it.qty)}</span></div>)}
              </div>
              <div className="soc-total-row"><span>Grand total</span><span>{formatINR(o.grand_total)}</span></div>
              {o.status !== "Delivered" ? (
                <button className="btn btn-primary btn-sm btn-block" onClick={() => advance(o)}>
                  Mark as {STATUS_STEPS[STATUS_STEPS.indexOf(o.status) + 1]}
                </button>
              ) : (
                <div className="delivered-note"><CheckCircle2 size={14} /> Delivered</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
