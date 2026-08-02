import React, { useState } from "react";
import { ChevronLeft, ShoppingBag, Search, FileText, ShieldCheck, CheckCircle2, Package, Clock } from "lucide-react";
import { formatINR } from "../../utils/format";
import { EmptyState } from "../common/EmptyState";
import { StatusPill } from "../common/StatusPill";
import { PaymentReceiptModal } from "../common/PaymentReceiptModal";

export function PurchaseHistoryScreen({ orders, sellerById, onBack }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPayment, setFilterPayment] = useState("all"); // all | paid | cod
  const [activeReceiptOrder, setActiveReceiptOrder] = useState(null);

  const filteredOrders = orders.filter((o) => {
    const isCod = (o.payment_method || "").includes("COD");
    if (filterPayment === "paid" && isCod) return false;
    if (filterPayment === "cod" && !isCod) return false;

    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;

    const seller = sellerById(o.seller_id);
    const sellerName = seller ? seller.business_name.toLowerCase() : "";
    const itemsMatch = (o.items || []).some((it) => it.name.toLowerCase().includes(q));

    return (
      o.id.toLowerCase().includes(q) ||
      (o.customer_id && o.customer_id.includes(q)) ||
      (o.customer_name && o.customer_name.toLowerCase().includes(q)) ||
      sellerName.includes(q) ||
      itemsMatch
    );
  });

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}>
        <ChevronLeft size={16} /> Back to Home
      </button>

      <div className="dash-header">
        <div>
          <div className="dash-eyebrow">Order History</div>
          <h2 className="dash-title">Purchase History ({orders.length})</h2>
        </div>
      </div>

      <div className="search-row">
        <Search size={16} className="search-icon" />
        <input
          className="search-input"
          placeholder="Search by Order ID, product name, phone, or shop..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="tab-row" style={{ marginBottom: 16 }}>
        <button className={`tab ${filterPayment === "all" ? "active" : ""}`} onClick={() => setFilterPayment("all")}>
          All Orders ({orders.length})
        </button>
        <button className={`tab ${filterPayment === "paid" ? "active" : ""}`} onClick={() => setFilterPayment("paid")}>
          Paid Online
        </button>
        <button className={`tab ${filterPayment === "cod" ? "active" : ""}`} onClick={() => setFilterPayment("cod")}>
          Cash on Delivery
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={32} />}
          title={orders.length === 0 ? "No purchases recorded yet" : "No orders match your filter"}
          subtitle={
            orders.length === 0
              ? "Completed orders and purchases will automatically appear here."
              : "Try adjusting your search terms or filter."
          }
        />
      ) : (
        <div className="purchase-history-list">
          {filteredOrders.map((o) => {
            const seller = sellerById(o.seller_id);
            const isCod = (o.payment_method || "").includes("COD");
            const formattedId = `ORD-${o.id.slice(-6).toUpperCase()}`;

            return (
              <div className="purchase-card" key={o.id}>
                <div className="purchase-card-header">
                  <div>
                    <div className="purchase-id-row">
                      <span className="purchase-id-badge">{formattedId}</span>
                      <span className="purchase-date-txt">
                        <Clock size={12} inline="true" /> {new Date(o.created_at || Date.now()).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <div className="purchase-seller-name">{seller ? seller.business_name : "Shop Store"}</div>
                  </div>
                  <div className="purchase-header-right">
                    <StatusPill status={o.status || "Placed"} />
                    <div className="purchase-total-val">{formatINR(o.grand_total)}</div>
                  </div>
                </div>

                <div className="purchase-items-table">
                  <div className="purchase-table-head">
                    <span>Product / Service Name</span>
                    <span>Qty</span>
                    <span>Price</span>
                    <span>Subtotal</span>
                  </div>
                  {(o.items || []).map((it, idx) => (
                    <div className="purchase-table-row" key={idx}>
                      <div className="purchase-item-name">
                        <Package size={13} className="text-muted" inline="true" /> {it.name}
                        {it.slotData && (
                          <div className="otc-slot-badge" style={{ marginTop: 2, display: "inline-block" }}>
                            📅 Slot: {it.slotData.selectedDate} · {it.slotData.selectedSlot}
                          </div>
                        )}
                      </div>
                      <div>{it.qty}</div>
                      <div>{formatINR(it.price)}</div>
                      <div className="font-semibold">{formatINR(it.price * it.qty)}</div>
                    </div>
                  ))}
                </div>

                <div className="purchase-card-footer">
                  <div className="purchase-pay-info">
                    <span className={`otc-pay-tag ${isCod ? "cod" : "paid"}`}>
                      <ShieldCheck size={13} /> {o.payment_method || "Paid via Gateway"}
                    </span>
                    <span className="purchase-pay-status-badge">
                      Payment Status: <strong>{o.payment_status || "SUCCESS"}</strong>
                    </span>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => setActiveReceiptOrder(o)}>
                    <FileText size={13} /> View Receipt
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Printable Payment Receipt Modal */}
      <PaymentReceiptModal
        isOpen={!!activeReceiptOrder}
        onClose={() => setActiveReceiptOrder(null)}
        order={activeReceiptOrder}
        sellerName={activeReceiptOrder ? sellerById(activeReceiptOrder.seller_id)?.business_name : ""}
      />
    </div>
  );
}
