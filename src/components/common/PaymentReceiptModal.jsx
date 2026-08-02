import React from "react";
import { X, CheckCircle2, ShieldCheck, Download, Printer } from "lucide-react";
import { formatINR } from "../../utils/format";

export function PaymentReceiptModal({ isOpen, onClose, order, sellerName }) {
  if (!isOpen || !order) return null;

  const paymentMethod = order.payment_method || "UPI";
  const paymentId = order.payment_id || `pay_${order.id}`;
  const isCod = paymentMethod.includes("COD");

  function handlePrint() {
    window.print();
  }

  return (
    <div className="pg-overlay">
      <div className="receipt-modal">
        <div className="receipt-modal-header">
          <div className="receipt-modal-title">
            <ShieldCheck size={18} className="text-primary" /> Payment Receipt
          </div>
          <button className="pg-close-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="receipt-content" id="printable-receipt">
          <div className="receipt-top-banner">
            <div className="receipt-status-icon">
              <CheckCircle2 size={32} />
            </div>
            <h3>{isCod ? "Order Confirmed (COD)" : "Payment Successful"}</h3>
            <p className="receipt-pay-id">Payment ID: <code>{paymentId}</code></p>
            <div className="receipt-amount">{formatINR(order.grand_total)}</div>
          </div>

          <div className="receipt-details-grid">
            <div className="receipt-row">
              <span className="receipt-lbl">Order Ref</span>
              <span className="receipt-val">#{order.id.slice(-8).toUpperCase()}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-lbl">Merchant</span>
              <span className="receipt-val">{sellerName || "Mohalla Mart Shop"}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-lbl">Payment Mode</span>
              <span className="receipt-val badge-pay-mode">{paymentMethod}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-lbl">Payment Status</span>
              <span className={`receipt-val ${isCod ? "text-warning" : "text-success"}`}>
                {order.payment_status || (isCod ? "COD - Pending" : "SUCCESS")}
              </span>
            </div>
            <div className="receipt-row">
              <span className="receipt-lbl">Date & Time</span>
              <span className="receipt-val">{new Date(order.paid_at || order.created_at).toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="receipt-divider" />

          <h4 className="receipt-items-head">Items & Service Summary</h4>
          <div className="receipt-items-list">
            {order.items?.map((it, idx) => (
              <div key={idx} className="receipt-item-block">
                <div className="receipt-item-row">
                  <span>{it.name} × {it.qty}</span>
                  <span>{formatINR(it.price * it.qty)}</span>
                </div>
                {it.slotData && (
                  <div className="receipt-slot-sub">
                    📅 <strong>Slot:</strong> {it.slotData.selectedDate} · {it.slotData.selectedSlot}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="receipt-divider" />

          <div className="receipt-breakdown">
            <div className="receipt-item-row"><span>Items Total</span><span>{formatINR(order.item_total)}</span></div>
            <div className="receipt-item-row"><span>Platform Fee</span><span>{formatINR(order.platform_fee)}</span></div>
            <div className="receipt-item-row"><span>Delivery Charge</span><span>{formatINR(order.delivery_charge)}</span></div>
            <div className="receipt-item-row grand"><span>Total Amount</span><span>{formatINR(order.grand_total)}</span></div>
          </div>

          <div className="receipt-footer-note">
            <ShieldCheck size={14} /> 256-bit encrypted transaction receipt powered by <strong>Mohalla Pay</strong>.
          </div>
        </div>

        <div className="receipt-modal-actions">
          <button className="btn btn-ghost" onClick={handlePrint}>
            <Printer size={15} /> Print Receipt
          </button>
          <button className="btn btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
