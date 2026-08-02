import React, { useState } from "react";
import { ChevronLeft, User as UserIcon, Phone, ShieldCheck, Lock } from "lucide-react";
import { formatINR } from "../../utils/format";
import { PriceBreakdown } from "../common/PriceBreakdown";
import { PaymentGatewayModal } from "./PaymentGatewayModal";

export function CheckoutScreen({ customer, setCustomer, sellerName, itemTotal, platformFee, deliveryCharge, grandTotal, feePercent, onBack, onPay }) {
  const [isPgOpen, setIsPgOpen] = useState(false);

  function handleProceedToPayment() {
    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim()) {
      alert("Please fill in your full name, phone number, and delivery address before proceeding.");
      return;
    }
    setIsPgOpen(true);
  }

  function handlePaymentSuccess(paymentDetails) {
    setIsPgOpen(false);
    onPay(paymentDetails);
  }

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}><ChevronLeft size={16} /> Back to cart</button>

      <h2 className="section-title">Delivery address</h2>
      <div className="form-stack">
        <label className="field-label">Full name</label>
        <div className="input-with-icon">
          <UserIcon size={15} />
          <input className="text-input" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="e.g. Priya Sharma" />
        </div>
        <label className="field-label">Phone number</label>
        <div className="input-with-icon">
          <Phone size={15} />
          <input className="text-input" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} placeholder="10-digit mobile number" />
        </div>
        <label className="field-label">Full address</label>
        <textarea className="textarea-input" rows={3} value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} placeholder="House no, street, landmark, locality" />
      </div>

      <h2 className="section-title">Order summary</h2>
      <PriceBreakdown itemTotal={itemTotal} platformFee={platformFee} deliveryCharge={deliveryCharge} grandTotal={grandTotal} feePercent={feePercent} />

      <div className="checkout-security-badge">
        <ShieldCheck size={16} /> <span>Secured by <strong>Mohalla Pay</strong> Gateway (UPI, Cards, Netbanking, COD)</span>
      </div>

      <button className="btn btn-accent btn-block btn-lg" onClick={handleProceedToPayment}>
        <Lock size={16} /> Proceed to Pay · {formatINR(grandTotal)}
      </button>
      <p className="mock-note">Secure payment gateway simulation — test with any method!</p>

      {/* Payment Gateway Modal */}
      <PaymentGatewayModal
        isOpen={isPgOpen}
        onClose={() => setIsPgOpen(false)}
        grandTotal={grandTotal}
        sellerName={sellerName}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

