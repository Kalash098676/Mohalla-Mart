import React, { useState } from "react";
import { ChevronLeft, Phone, ListOrdered, FileText, CreditCard, ShieldCheck } from "lucide-react";
import { formatINR } from "../../utils/format";
import { EmptyState } from "../common/EmptyState";
import { OrderStepper } from "../common/OrderStepper";
import { PaymentReceiptModal } from "../common/PaymentReceiptModal";

export function TrackScreen({ trackInput, setTrackInput, onSearch, phone, myOrders, sellerById, onBack }) {
  const [activeReceiptOrder, setActiveReceiptOrder] = useState(null);

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}><ChevronLeft size={16} /> Home</button>
      <h2 className="section-title">Track your orders</h2>
      <div className="search-row">
        <Phone size={16} className="search-icon" />
        <input className="search-input" placeholder="Enter your phone number" value={trackInput} onChange={(e) => setTrackInput(e.target.value)} />
        <button className="btn btn-primary btn-sm" onClick={onSearch}>Search</button>
      </div>
      {phone && myOrders.length === 0 && (
        <EmptyState icon={<ListOrdered size={26} />} title="No orders found" subtitle="Double-check the phone number used at checkout." />
      )}
      <div className="order-track-list">
        {myOrders.map((o) => {
          const seller = sellerById(o.seller_id);
          const isCod = (o.payment_method || "").includes("COD");
          return (
            <div className="order-track-card" key={o.id}>
              <div className="otc-head">
                <div>
                  <div className="otc-id">Order #{o.id.slice(-6).toUpperCase()}</div>
                  <div className="otc-seller">{seller ? seller.business_name : "Shop"}</div>
                </div>
                <div className="otc-total">{formatINR(o.grand_total)}</div>
              </div>

              <div className="otc-pay-row">
                <span className={`otc-pay-tag ${isCod ? "cod" : "paid"}`}>
                  <ShieldCheck size={13} /> {o.payment_method || "Paid via Gateway"}
                </span>
                <button className="btn btn-ghost btn-sm" onClick={() => setActiveReceiptOrder(o)}>
                  <FileText size={13} /> Receipt
                </button>
              </div>

              <OrderStepper status={o.status} />
              <div className="otc-items">
                {o.items.map((it) => (
                  <div key={it.product_id} className="otc-item-block">
                    <div className="otc-item-row">
                      <span>{it.name} × {it.qty}</span>
                      <span>{formatINR(it.price * it.qty)}</span>
                    </div>
                    {it.slotData && (
                      <div className="otc-slot-badge">
                        📅 <strong>Slot:</strong> {it.slotData.selectedDate} · {it.slotData.selectedSlot}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <PaymentReceiptModal
        isOpen={!!activeReceiptOrder}
        onClose={() => setActiveReceiptOrder(null)}
        order={activeReceiptOrder}
        sellerName={activeReceiptOrder ? sellerById(activeReceiptOrder.seller_id)?.business_name : ""}
      />
    </div>
  );
}

