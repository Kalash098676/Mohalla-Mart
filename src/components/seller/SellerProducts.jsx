import React, { useState } from "react";
import { Plus, X, Pencil, Trash2, Package } from "lucide-react";
import { CATEGORIES } from "../../constants";
import { uid, formatINR } from "../../utils/format";
import { EmptyState } from "../common/EmptyState";

function emptyProductForm() {
  return { name: "", category: "Cosmetics", price: "", stock: "", image_url: "", description: "" };
}

export function SellerProducts({ seller, products, allProducts, setProducts }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProductForm());
  const [showForm, setShowForm] = useState(false);

  function startAdd() { setForm(emptyProductForm()); setEditingId(null); setShowForm(true); }
  function startEdit(p) { setForm({ name: p.name, category: p.category, price: p.price, stock: p.stock, image_url: p.image_url, description: p.description }); setEditingId(p.id); setShowForm(true); }

  function save() {
    if (!form.name.trim() || !form.price || !form.stock) { window.alert("Please fill in name, price and stock."); return; }
    if (editingId) {
      setProducts(allProducts.map((p) => p.id === editingId ? { ...p, ...form, price: Number(form.price), stock: Number(form.stock) } : p));
    } else {
      const newProduct = { id: uid("p"), seller_id: seller.id, ...form, price: Number(form.price), stock: Number(form.stock), image_url: form.image_url || "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=400" };
      setProducts([...allProducts, newProduct]);
    }
    setShowForm(false);
  }

  function remove(id) {
    if (!window.confirm("Delete this product?")) return;
    setProducts(allProducts.filter((p) => p.id !== id));
  }

  return (
    <div>
      <div className="dash-toolbar">
        <div className="dash-toolbar-title">{products.length} product{products.length !== 1 ? "s" : ""}</div>
        <button className="btn btn-primary btn-sm" onClick={startAdd}><Plus size={14} /> Add product</button>
      </div>

      {showForm && (
        <div className="panel-card">
          <div className="panel-head">
            <h3>{editingId ? "Edit product" : "Add product"}</h3>
            <button className="icon-btn" onClick={() => setShowForm(false)}><X size={16} /></button>
          </div>
          <div className="form-grid">
            <div>
              <label className="field-label">Name</label>
              <input className="text-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="field-label">Category</label>
              <select className="text-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Price (₹)</label>
              <input className="text-input" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>
            <div>
              <label className="field-label">Stock</label>
              <input className="text-input" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
            <div className="span-2">
              <label className="field-label">Image URL</label>
              <input className="text-input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://…" />
            </div>
            <div className="span-2">
              <label className="field-label">Description</label>
              <textarea className="textarea-input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" onClick={save}>{editingId ? "Save changes" : "Add product"}</button>
        </div>
      )}

      {products.length === 0 ? (
        <EmptyState icon={<Package size={26} />} title="No products yet" subtitle="Add your first product to start selling." />
      ) : (
        <div className="seller-product-list">
          {products.map((p) => (
            <div className="seller-product-row" key={p.id}>
              <img
                src={p.image_url}
                className="spr-img"
                alt={p.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500";
                }}
              />
              <div className="spr-mid">
                <div className="spr-name">{p.name}</div>
                <div className="spr-meta">{p.category} · {formatINR(p.price)} · {p.stock} in stock</div>
              </div>
              <div className="spr-actions">
                <button className="icon-btn" onClick={() => startEdit(p)}><Pencil size={15} /></button>
                <button className="icon-btn danger" onClick={() => remove(p.id)}><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
