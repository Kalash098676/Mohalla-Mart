import React, { useState } from "react";
import { ChevronLeft, Search, ArrowUpDown, CheckSquare, ShoppingCart, X, Check, Layers } from "lucide-react";
import { CATEGORIES } from "../../constants";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "../common/EmptyState";
import { formatINR } from "../../utils/format";

export function ProductListing({
  category,
  setCategory,
  query,
  setQuery,
  sortBy,
  setSortBy,
  products,
  sellerById,
  onOpenProduct,
  onBack,
  onAddMultiple,
  onAddToCart,
  onGoCart,
}) {
  const [isMultiSelect, setIsMultiSelect] = useState(false);
  const [selectedMap, setSelectedMap] = useState({}); // { [productId]: { product, qty } }
  const [toastMessage, setToastMessage] = useState(null);

  const selectedList = Object.values(selectedMap);
  const selectedCount = selectedList.length;
  const totalItemsCount = selectedList.reduce((sum, item) => sum + item.qty, 0);
  const selectedSubtotal = selectedList.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  function toggleMultiSelect() {
    setIsMultiSelect((prev) => !prev);
    if (isMultiSelect) {
      setSelectedMap({});
    }
  }

  function handleToggleSelect(product) {
    if (product.is_service) {
      onOpenProduct(product.id);
      return;
    }
    setSelectedMap((prev) => {
      const next = { ...prev };
      if (next[product.id]) {
        delete next[product.id];
      } else {
        next[product.id] = { product, qty: 1 };
      }
      return next;
    });
  }

  function handleUpdateQty(productId, qty) {
    setSelectedMap((prev) => {
      if (!prev[productId]) return prev;
      return {
        ...prev,
        [productId]: { ...prev[productId], qty },
      };
    });
  }

  function handleSelectAll() {
    const selectableProducts = products.filter((p) => !p.is_service);
    const allSelected = selectableProducts.every((p) => !!selectedMap[p.id]);

    if (allSelected) {
      setSelectedMap({});
    } else {
      const next = {};
      selectableProducts.forEach((p) => {
        next[p.id] = { product: p, qty: selectedMap[p.id]?.qty || 1 };
      });
      setSelectedMap(next);
    }
  }

  function handleAddSelectedToCart() {
    if (selectedList.length === 0) return;

    if (onAddMultiple) {
      onAddMultiple(selectedList);
    }
    
    showToast(`Added ${totalItemsCount} items (${selectedList.length} products) to cart!`);
    setSelectedMap({});
    setIsMultiSelect(false);
  }

  function handleQuickAdd(product) {
    if (onAddToCart) {
      onAddToCart(product, 1);
      showToast(`Added 1x ${product.name} to cart!`);
    }
  }

  function showToast(msg) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }

  return (
    <div className="screen-pad" style={{ paddingBottom: selectedCount > 0 ? "90px" : "2rem" }}>
      <div className="listing-header-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button className="back-link" onClick={onBack}>
          <ChevronLeft size={16} /> Home
        </button>

        <button
          type="button"
          className={`btn btn-sm ${isMultiSelect ? "btn-primary" : "btn-secondary"}`}
          onClick={toggleMultiSelect}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.825rem" }}
        >
          {isMultiSelect ? <CheckSquare size={15} /> : <Layers size={15} />}
          {isMultiSelect ? "Done Selecting" : "Batch Add Items"}
        </button>
      </div>

      <div className="search-row" style={{ marginTop: "0.5rem" }}>
        <Search size={16} className="search-icon" />
        <input
          className="search-input"
          placeholder="Search products, brands, or categories…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="filter-chips">
        <button className={`chip ${!category ? "chip-active" : ""}`} onClick={() => setCategory(null)}>
          All Items
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} className={`chip ${category === c.id ? "chip-active" : ""}`} onClick={() => setCategory(c.id)}>
            {c.emoji} {c.label}
          </button>
        ))}
      </div>

      {/* Mode Banner / Subheader */}
      <div className="listing-toolbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "1rem 0 0.75rem" }}>
        <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-muted)" }}>
          {isMultiSelect
            ? `Multi-Select Mode (${selectedCount} selected)`
            : `Showing ${products.length} ${products.length === 1 ? "product" : "products"}`}
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {isMultiSelect && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ fontSize: "0.8rem", padding: "3px 8px" }}
              onClick={handleSelectAll}
            >
              Select All
            </button>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <ArrowUpDown size={14} style={{ color: "var(--text-muted)" }} />
            <select
              value={sortBy || "featured"}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: "4px 8px",
                borderRadius: "6px",
                border: "1px solid var(--border-color, #e2e8f0)",
                backgroundColor: "var(--bg-surface, #ffffff)",
                fontSize: "0.825rem",
                color: "inherit",
                cursor: "pointer",
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="floating-toast">
          <div className="toast-content">
            <Check size={16} className="toast-icon" />
            <span>{toastMessage}</span>
          </div>
          {onGoCart && (
            <button className="btn-toast-action" onClick={onGoCart}>
              View Cart <ShoppingCart size={13} />
            </button>
          )}
        </div>
      )}

      {products.length === 0 ? (
        <EmptyState icon={<Search size={26} />} title="No products found" subtitle="Try a different search term or category." />
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              seller={sellerById(p.seller_id)}
              onOpen={() => onOpenProduct(p.id)}
              isMultiSelect={isMultiSelect}
              isSelected={!!selectedMap[p.id]}
              selectedQty={selectedMap[p.id]?.qty || 1}
              onToggleSelect={handleToggleSelect}
              onUpdateSelectedQty={handleUpdateQty}
              onQuickAdd={handleQuickAdd}
            />
          ))}
        </div>
      )}

      {/* Floating Bottom Bar for Batch Add */}
      {isMultiSelect && selectedCount > 0 && (
        <div className="floating-batch-bar">
          <div className="batch-bar-info">
            <div className="batch-count-pill">{selectedCount} items ({totalItemsCount} units)</div>
            <div className="batch-subtotal">Subtotal: <strong>{formatINR(selectedSubtotal)}</strong></div>
          </div>
          <div className="batch-bar-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm text-muted"
              onClick={() => setSelectedMap({})}
            >
              Clear
            </button>
            <button
              type="button"
              className="btn btn-primary btn-md"
              onClick={handleAddSelectedToCart}
            >
              <ShoppingCart size={16} /> Add {totalItemsCount} to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
