import React, { useState } from "react";
import {
  ChevronLeft,
  Store,
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { formatINR } from "../../utils/format";
import { EmptyState } from "../common/EmptyState";
import { PriceBreakdown } from "../common/PriceBreakdown";

export function CartScreen({
  lines,
  updateQty,
  removeFromCart,
  itemTotal,
  platformFee,
  deliveryCharge,
  grandTotal,
  feePercent,
  sellerName,
  distance,
  onBack,
  onCheckout,
  allProducts = [],
  onAddToCart,
  onAddMultiple,
}) {
  const activeSellerId = lines[0]?.product?.seller_id;
  const existingProductIds = new Set(lines.map((l) => l.productId));

  // Quick add suggestions from the active seller
  const suggestions = allProducts.filter(
    (p) =>
      p.seller_id === activeSellerId &&
      !existingProductIds.has(p.id) &&
      !p.is_service
  );

  const [selectedSuggestionIds, setSelectedSuggestionIds] = useState([]);

  function toggleSuggestion(id) {
    setSelectedSuggestionIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  function handleAddSelectedSuggestions() {
    if (!selectedSuggestionIds.length) return;
    const itemsToAdd = selectedSuggestionIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean)
      .map((p) => ({ product: p, qty: 1 }));

    if (onAddMultiple) {
      onAddMultiple(itemsToAdd);
    } else if (onAddToCart) {
      itemsToAdd.forEach((item) => onAddToCart(item.product, 1));
    }
    setSelectedSuggestionIds([]);
  }

  if (lines.length === 0) {
    return (
      <div className="screen-pad">
        <button className="back-link" onClick={onBack}>
          <ChevronLeft size={16} /> Home
        </button>
        <EmptyState
          icon={<ShoppingCart size={28} />}
          title="Your cart is empty"
          subtitle="Add products from nearby shops to get started."
        />
      </div>
    );
  }

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}>
        <ChevronLeft size={16} /> Continue shopping
      </button>
      <h2 className="section-title">Your cart</h2>
      {sellerName && (
        <div className="cart-seller-line">
          <Store size={13} /> {sellerName} · {distance.toFixed(1)} km away
        </div>
      )}

      <div className="cart-lines">
        {lines.map((l) => (
          <div className="cart-line" key={l.productId}>
            <img
              src={l.product.image_url}
              className="cart-line-img"
              alt={l.product.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500";
              }}
            />
            <div className="cart-line-mid">
              <div className="cart-line-name">{l.product.name}</div>
              <div className="cart-line-price">
                {formatINR(l.product.price)} each
              </div>
              <div className="qty-row qty-row-sm">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => updateQty(l.productId, l.qty - 1)}
                >
                  <Minus size={12} />
                </button>
                <input
                  type="number"
                  min="1"
                  className="qty-number-input-sm"
                  value={l.qty}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    updateQty(l.productId, isNaN(val) || val < 1 ? 1 : val);
                  }}
                />
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => updateQty(l.productId, l.qty + 1)}
                >
                  <Plus size={12} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: "2px 6px", fontSize: 11, marginLeft: 4 }}
                  onClick={() => updateQty(l.productId, l.qty + 10)}
                  title="Add 10 more"
                >
                  +10
                </button>
              </div>
            </div>
            <div className="cart-line-right">
              <div className="cart-line-total">
                {formatINR(l.product.price * l.qty)}
              </div>
              <button
                className="icon-btn danger"
                onClick={() => removeFromCart(l.productId)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Add Suggestions Section */}
      {suggestions.length > 0 && (
        <div className="cart-suggestions-box">
          <div className="cart-suggestions-header">
            <Sparkles size={15} className="text-warning" />
            <span>Complete your order with items from {sellerName}</span>
          </div>

          <div className="cart-suggestions-grid">
            {suggestions.map((p) => {
              const isSelected = selectedSuggestionIds.includes(p.id);
              return (
                <div
                  key={p.id}
                  className={`suggestion-card ${isSelected ? "selected" : ""}`}
                  onClick={() => toggleSuggestion(p.id)}
                >
                  <img src={p.image_url} alt="" className="suggestion-img" />
                  <div className="suggestion-info">
                    <div className="suggestion-name">{p.name}</div>
                    <div className="suggestion-price">{formatINR(p.price)}</div>
                  </div>
                  <button
                    type="button"
                    className={`suggestion-add-btn ${isSelected ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onAddToCart) onAddToCart(p, 1);
                    }}
                  >
                    + Add
                  </button>
                </div>
              );
            })}
          </div>

          {selectedSuggestionIds.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-block btn-sm"
              style={{ marginTop: "0.75rem" }}
              onClick={handleAddSelectedSuggestions}
            >
              Add {selectedSuggestionIds.length} Selected Items to Cart
            </button>
          )}
        </div>
      )}

      <PriceBreakdown
        itemTotal={itemTotal}
        platformFee={platformFee}
        deliveryCharge={deliveryCharge}
        grandTotal={grandTotal}
        feePercent={feePercent}
      />
      <button
        className="btn btn-primary btn-block btn-lg"
        onClick={onCheckout}
      >
        Proceed to checkout <ArrowRight size={16} />
      </button>
    </div>
  );
}
