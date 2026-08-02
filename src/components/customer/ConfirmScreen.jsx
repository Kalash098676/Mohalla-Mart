import React, { useState } from "react";
import { CheckCircle2, ShieldCheck, FileText } from "lucide-react";
import { formatINR } from "../../utils/format";
import { PaymentReceiptModal } from "../common/PaymentReceiptModal";

export function ConfirmScreen({ order, onTrack, onHome }) {
  const [showReceipt, setShowReceipt] = useState(false);

  return (
    <div className="screen-pad">
      <div className="confirm-card">
        <div className="confirm-icon"><CheckCircle2 size={40} /></div>
        <h2 className="confirm-title">Order placed!</h2>
        <p className="confirm-sub">Order #{order.id.slice(-6).toUpperCase()} · {formatINR(order.grand_total)}</p>

        <div className="confirm-pay-badge">
          <ShieldCheck size={14} className="text-primary" />
          <span>Paid via <strong>{order.payment_method || "UPI"}</strong> (ID: <code>{(order.payment_id || order.id).slice(-10)}</code>)</span>
        </div>

        <p className="confirm-note">We've notified the shop. You can track your order status anytime.</p>

        <button className="btn btn-ghost btn-block" style={{ marginBottom: 8 }} onClick={() => setShowReceipt(true)}>
          <FileText size={15} /> View Payment Receipt
        </button>

        <button className="btn btn-primary btn-block" onClick={onTrack}>Track this order</button>
        <button className="btn btn-ghost btn-block" onClick={onHome}>Continue shopping</button>
      </div>

      <PaymentReceiptModal
        isOpen={showReceipt}
        onClose={() => setShowReceipt(false)}
        order={order}
      />
    </div>
  );
}

