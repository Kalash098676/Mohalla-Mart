import React from "react";
import { Sparkles, ChevronRight, Store } from "lucide-react";
import { CATEGORIES } from "../../constants";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "../common/EmptyState";

export function CustomerHome({ sellersCount, radiusKm, onOpenCategory, products, onOpenProduct }) {
  const featured = products.slice(0, 12);
  return (
    <div className="screen-pad">
      <div className="hero-banner">
        <div>
          <div className="hero-eyebrow"><Sparkles size={13} /> Delivering within {radiusKm} km</div>
          <h2 className="hero-title">Everyday essentials from your neighbourhood</h2>
          <p className="hero-sub">{sellersCount} local {sellersCount === 1 ? "shop" : "shops"} delivering {products.length} items to you right now.</p>
        </div>
      </div>

      <h3 className="section-title">Shop by category</h3>
      <div className="category-grid">
        {CATEGORIES.map((c) => (
          <button key={c.id} className="category-card" onClick={() => onOpenCategory(c.id)}>
            <span className="category-emoji">{c.emoji}</span>
            <span className="category-label">{c.label}</span>
            <span className="category-blurb">{c.blurb}</span>
            <ChevronRight className="category-chevron" size={16} />
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <>
          <div className="section-header-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
            <h3 className="section-title" style={{ margin: 0 }}>Popular near you ({products.length} items available)</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => onOpenCategory(null)} style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
              View all items <ChevronRight size={14} />
            </button>
          </div>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={() => onOpenProduct(p.id)} />
            ))}
          </div>
        </>
      )}

      {sellersCount === 0 && (
        <EmptyState icon={<Store size={28} />} title="No shops deliver here yet" subtitle="Try a nearby locality or check back soon." />
      )}
    </div>
  );
}
