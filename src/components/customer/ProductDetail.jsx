import React, { useState, useMemo } from "react";
import {
  ChevronLeft,
  Store,
  Minus,
  Plus,
  ShoppingCart,
  ArrowRight,
  Calendar,
  Clock,
  Star,
  CheckCircle2,
  ShieldCheck,
  PackageCheck,
  Check,
} from "lucide-react";
import { formatINR } from "../../utils/format";
import { Badge } from "../common/Badge";
import { ServiceBookingModal } from "./ServiceBookingModal";

export function ProductDetail({
  product,
  allProducts = [],
  seller,
  onBack,
  onAdd,
  onAddMultiple,
  onGoCart,
}) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Frequently Bought Together / Bundle recommendations
  const relatedStoreProducts = useMemo(() => {
    if (!product || !allProducts.length) return [];
    return allProducts
      .filter(
        (p) =>
          p.seller_id === product.seller_id &&
          p.id !== product.id &&
          !p.is_service
      )
      .slice(0, 2);
  }, [product, allProducts]);

  // Track checked state of complementary bundle items
  const [selectedBundleIds, setSelectedBundleIds] = useState(() =>
    relatedStoreProducts.map((p) => p.id)
  );

  function toggleBundleItem(id) {
    setSelectedBundleIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  function handleBookingConfirm(slotData) {
    setIsBookingOpen(false);
    onAdd(1, slotData);
    setAdded(true);
  }

  const activeBundleItems = relatedStoreProducts.filter((p) =>
    selectedBundleIds.includes(p.id)
  );
  
  const bundleTotalCount = 1 + activeBundleItems.length;
  const bundleTotalPrice =
    product.price * qty +
    activeBundleItems.reduce((sum, item) => sum + item.price, 0);

  function handleAddBundleToCart() {
    const itemsToAdd = [
      { product, qty },
      ...activeBundleItems.map((p) => ({ product: p, qty: 1 })),
    ];
    if (onAddMultiple) {
      onAddMultiple(itemsToAdd);
    } else {
      onAdd(qty);
    }
    setAdded(true);
  }

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}>
        <ChevronLeft size={16} /> Back
      </button>
      <div className="pd-wrap">
        <img
          src={product.image_url}
          alt={product.name}
          className="pd-img"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500";
          }}
        />
        <div className="pd-info">
          <Badge tone="neutral">{product.category}</Badge>
          <h2 className="pd-name">{product.name}</h2>

          {product.is_service && (
            <div className="pd-service-meta">
              <span className="pd-rating">
                <Star size={14} fill="#F59E0B" className="text-warning" />{" "}
                {product.rating || 4.9}
              </span>
              <span className="pd-duration">
                <Clock size={14} /> {product.duration || "2 Hours"}
              </span>
              <span className="pd-pro-tag">
                <ShieldCheck size={13} /> Verified Pro
              </span>
            </div>
          )}

          <div className="pd-price">{formatINR(product.price)}</div>
          <p className="pd-desc">{product.description}</p>

          {product.is_service && product.includes && (
            <div className="pd-inc-box">
              <h4>What's Included:</h4>
              <ul>
                {product.includes.map((inc, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={14} className="text-success" /> {inc}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {seller && (
            <div className="pd-seller">
              <Store size={14} /> {seller.business_name}
              {seller.distance !== undefined && (
                <span className="pd-seller-dist">
                  {" "}
                  · {seller.distance.toFixed(1)} km away
                </span>
              )}
            </div>
          )}

          {!product.is_service && (
            <>
              <div className="pd-stock">
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : "In Stock"}
              </div>
              <div className="qty-picker-box">
                <label className="field-label" style={{ marginTop: 0 }}>
                  Select Quantity (Min 10 available for bulk):
                </label>
                <div className="qty-row">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    title="Decrease"
                  >
                    <Minus size={14} />
                  </button>
                  <input
                    type="number"
                    min="1"
                    className="qty-number-input"
                    value={qty}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQty(isNaN(val) || val < 1 ? 1 : val);
                    }}
                  />
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQty((q) => q + 1)}
                    title="Increase"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setQty((q) => q + 10)}
                    style={{ marginLeft: 6 }}
                  >
                    +10
                  </button>
                </div>

                <div className="qty-preset-row">
                  <span className="qty-preset-label">Quick select:</span>
                  {[1, 5, 10, 20, 50].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`qty-preset-chip ${
                        qty === preset ? "active" : ""
                      }`}
                      onClick={() => setQty(preset)}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="pd-actions">
            {product.is_service ? (
              <button
                className="btn btn-accent btn-block btn-lg"
                onClick={() => setIsBookingOpen(true)}
              >
                <Calendar size={16} /> Book Date & Time Slot
              </button>
            ) : (
              <button
                className="btn btn-primary btn-block btn-lg"
                onClick={() => {
                  onAdd(qty);
                  setAdded(true);
                }}
              >
                <ShoppingCart size={15} /> Add {qty > 1 ? `${qty} items` : "to cart"}
              </button>
            )}

            {added && (
              <button className="btn btn-ghost btn-block" onClick={onGoCart}>
                Go to cart & checkout <ArrowRight size={14} />
              </button>
            )}
          </div>

          {/* Frequently Bought Together Bundle Section */}
          {!product.is_service && relatedStoreProducts.length > 0 && (
            <div className="bundle-box" style={{ marginTop: "1.75rem" }}>
              <div className="bundle-header">
                <PackageCheck size={16} className="text-primary" />
                <h4 className="bundle-title">Frequently Bought Together</h4>
              </div>
              <p className="bundle-subtitle font-xs text-muted">
                Add these popular essentials from {seller?.business_name || "this shop"} in 1 click:
              </p>

              <div className="bundle-items-list">
                {/* Main Product Card */}
                <div className="bundle-item-row active">
                  <div className="bundle-check checked">
                    <Check size={13} />
                  </div>
                  <img src={product.image_url} alt="" className="bundle-thumb" />
                  <div className="bundle-item-info">
                    <span className="bundle-item-name">{product.name} (This item)</span>
                    <span className="bundle-item-price">{formatINR(product.price)} x {qty}</span>
                  </div>
                </div>

                {/* Related Products */}
                {relatedStoreProducts.map((rp) => {
                  const isChecked = selectedBundleIds.includes(rp.id);
                  return (
                    <div
                      key={rp.id}
                      className={`bundle-item-row ${isChecked ? "active" : ""}`}
                      onClick={() => toggleBundleItem(rp.id)}
                    >
                      <div className={`bundle-check ${isChecked ? "checked" : ""}`}>
                        {isChecked && <Check size={13} />}
                      </div>
                      <img src={rp.image_url} alt="" className="bundle-thumb" />
                      <div className="bundle-item-info">
                        <span className="bundle-item-name">{rp.name}</span>
                        <span className="bundle-item-price">{formatINR(rp.price)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bundle-footer">
                <div className="bundle-total-info">
                  <span className="font-xs text-muted">Bundle Total ({bundleTotalCount} items):</span>
                  <span className="bundle-total-price">{formatINR(bundleTotalPrice)}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleAddBundleToCart}
                >
                  <ShoppingCart size={14} /> Add Bundle to Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <ServiceBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        product={product}
        seller={seller}
        onConfirmBooking={handleBookingConfirm}
      />
    </div>
  );
}
