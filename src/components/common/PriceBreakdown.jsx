import React from "react";
import { formatINR } from "../../utils/format";

export function PriceBreakdown({ itemTotal, platformFee, deliveryCharge, grandTotal, feePercent }) {
  return (
    <div className="price-breakdown">
      <div className="pb-row">
        <span>Item total</span>
        <span>{formatINR(itemTotal)}</span>
      </div>
      <div className="pb-row">
        <span>Platform fee ({feePercent}%)</span>
        <span>{formatINR(platformFee)}</span>
      </div>
      <div className="pb-row">
        <span>Delivery charge</span>
        <span>{formatINR(deliveryCharge)}</span>
      </div>
      <div className="pb-divider" />
      <div className="pb-row pb-total">
        <span>Grand total</span>
        <span>{formatINR(grandTotal)}</span>
      </div>
    </div>
  );
}
