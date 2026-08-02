import React from "react";
import { Store, Clock, Star, Calendar, Check, Plus, Minus } from "lucide-react";
import { formatINR } from "../../utils/format";

export function ProductCard({
  product,
  seller,
  onOpen,
  isMultiSelect = false,
  isSelected = false,
  selectedQty = 1,
  onToggleSelect,
  onUpdateSelectedQty,
  onQuickAdd,
}) {
  return (
    <div
      className={`product-card ${isMultiSelect ? "multi-select-card" : ""} ${
        isSelected ? "selected-card" : ""
      }`}
      onClick={(e) => {
        if (isMultiSelect) {
          e.stopPropagation();
          onToggleSelect && onToggleSelect(product);
        } else {
          onOpen && onOpen();
        }
      }}
    >
      <div className="product-img-wrap">
        <img
          src={product.image_url}
          alt={product.name}
          className="product-img"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500";
          }}
        />
        {product.is_service ? (
          <span className="card-service-badge">
            <Calendar size={11} /> Book Slot
          </span>
        ) : (
          isMultiSelect && (
            <div
              className={`multi-select-checkbox ${isSelected ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSelect && onToggleSelect(product);
              }}
            >
              {isSelected && <Check size={14} strokeWidth={3} />}
            </div>
          )
        )}
      </div>

      <div className="product-card-body">
        <div className="product-card-name">{product.name}</div>
        {seller && (
          <div className="product-card-seller">
            <Store size={11} /> {seller.business_name} · {seller.distance.toFixed(1)} km
          </div>
        )}

        {product.is_service && (
          <div className="card-service-meta font-sm">
            <span>
              <Star size={11} fill="#F59E0B" className="text-warning" /> {product.rating || 4.9}
            </span>
            <span className="dot">•</span>
            <span>
              <Clock size={11} /> {product.duration || "Service"}
            </span>
          </div>
        )}

        <div className="product-card-footer-row">
          <div className="product-card-price">{formatINR(product.price)}</div>

          {!product.is_service && isMultiSelect && isSelected && (
            <div
              className="qty-row qty-row-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="qty-btn-xs"
                onClick={() =>
                  onUpdateSelectedQty &&
                  onUpdateSelectedQty(product.id, Math.max(1, selectedQty - 1))
                }
              >
                <Minus size={10} />
              </button>
              <span className="qty-val-xs">{selectedQty}</span>
              <button
                type="button"
                className="qty-btn-xs"
                onClick={() =>
                  onUpdateSelectedQty &&
                  onUpdateSelectedQty(product.id, selectedQty + 1)
                }
              >
                <Plus size={10} />
              </button>
            </div>
          )}

          {!product.is_service && !isMultiSelect && onQuickAdd && (
            <button
              type="button"
              className="btn-quick-add"
              title="Add 1 to cart"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
            >
              <Plus size={14} /> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
