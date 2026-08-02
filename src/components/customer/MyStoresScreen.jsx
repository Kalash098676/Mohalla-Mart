import React, { useState } from "react";
import { ChevronLeft, Store, Plus, Edit2, Trash2, MapPin, Search, AlertCircle, X, ExternalLink } from "lucide-react";
import { LOCALITIES, CATEGORIES } from "../../constants";
import { uid } from "../../utils/format";
import { StatusPill } from "../common/StatusPill";
import { EmptyState } from "../common/EmptyState";

import { api } from "../../services/api";

export function MyStoresScreen({ sellers, setSellers, products, onBack, onOpenCategory }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStore, setEditingStore] = useState(null);
  const [deletingStoreId, setDeletingStoreId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    business_name: "",
    category: "Cosmetics",
    locality_id: LOCALITIES[0]?.id || "",
    address: "",
    delivery_radius_km: 5,
    password: "seller123",
  });

  const [formError, setFormError] = useState("");

  const filteredSellers = sellers.filter((s) => {
    const q = searchTerm.toLowerCase().trim();
    return !q || s.business_name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || (s.address && s.address.toLowerCase().includes(q));
  });

  function openAddModal() {
    setFormData({
      business_name: "",
      category: "Cosmetics",
      locality_id: LOCALITIES[0]?.id || "",
      address: LOCALITIES[0]?.name || "",
      delivery_radius_km: 5,
      password: "seller123",
    });
    setFormError("");
    setIsAddModalOpen(true);
  }

  function openEditModal(store) {
    setEditingStore(store);
    setFormData({
      business_name: store.business_name,
      category: store.category,
      locality_id: store.locality_id,
      address: store.address || "",
      delivery_radius_km: store.delivery_radius_km || 5,
      password: store.password || "seller123",
    });
    setFormError("");
  }

  function handleLocalityChange(localityId) {
    const loc = LOCALITIES.find((l) => l.id === localityId);
    setFormData((prev) => ({
      ...prev,
      locality_id: localityId,
      address: prev.address || (loc ? loc.name : ""),
    }));
  }

  function handleSaveStore(e) {
    e.preventDefault();
    if (!formData.business_name.trim()) {
      setFormError("Please enter a shop/business name.");
      return;
    }
    if (!formData.locality_id) {
      setFormError("Please select a locality.");
      return;
    }

    const loc = LOCALITIES.find((l) => l.id === formData.locality_id) || LOCALITIES[0];

    if (editingStore) {
      // Update existing store
      let targetPayload = null;
      const updatedSellers = sellers.map((s) => {
        if (s.id === editingStore.id || s.store_id === editingStore.id) {
          targetPayload = {
            ...s,
            business_name: formData.business_name.trim(),
            category: formData.category,
            locality_id: loc.id,
            address: formData.address.trim() || loc.name,
            lat: loc.lat,
            lng: loc.lng,
            delivery_radius_km: Number(formData.delivery_radius_km) || 5,
            password: formData.password || s.password || "seller123",
          };
          return targetPayload;
        }
        return s;
      });
      setSellers(updatedSellers);
      if (targetPayload) {
        api.updateStore(editingStore.id || editingStore.store_id, targetPayload);
      }
      setEditingStore(null);
    } else {
      // Add new store
      const newStore = {
        id: uid("s"),
        store_id: uid("s"),
        business_name: formData.business_name.trim(),
        category: formData.category,
        locality_id: loc.id,
        address: formData.address.trim() || loc.name,
        lat: loc.lat + (Math.random() - 0.5) * 0.005,
        lng: loc.lng + (Math.random() - 0.5) * 0.005,
        delivery_radius_km: Number(formData.delivery_radius_km) || 5,
        status: "approved", // Automatically approve so user can view & test immediately
        password: formData.password || "seller123",
        created_at: new Date().toISOString(),
      };
      setSellers([newStore, ...sellers]);
      api.createStore(newStore);
      setIsAddModalOpen(false);
    }
  }

  function handleDeleteConfirm() {
    if (deletingStoreId) {
      const updatedSellers = sellers.filter((s) => s.id !== deletingStoreId && s.store_id !== deletingStoreId);
      setSellers(updatedSellers);
      api.deleteStore(deletingStoreId);
      setDeletingStoreId(null);
    }
  }

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}>
        <ChevronLeft size={16} /> Back to Home
      </button>

      <div className="dash-header">
        <div>
          <div className="dash-eyebrow">Store Management</div>
          <h2 className="dash-title">My Stores ({sellers.length})</h2>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={16} /> Add New Store
        </button>
      </div>

      <div className="search-row">
        <Search size={16} className="search-icon" />
        <input
          className="search-input"
          placeholder="Search stores by name, category, or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredSellers.length === 0 ? (
        <EmptyState
          icon={<Store size={32} />}
          title={sellers.length === 0 ? "No stores created yet" : "No matching stores found"}
          subtitle={sellers.length === 0 ? "Add your first store to start listing services & products." : "Try adjusting your search query."}
        >
          {sellers.length === 0 && (
            <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={openAddModal}>
              <Plus size={14} /> Add your first store
            </button>
          )}
        </EmptyState>
      ) : (
        <div className="store-management-grid">
          {filteredSellers.map((store) => {
            const storeProducts = products.filter((p) => p.seller_id === store.id);
            const catObj = CATEGORIES.find((c) => c.id === store.category);
            return (
              <div className="store-card" key={store.id}>
                <div className="store-card-header">
                  <div className="store-icon-wrap">
                    <span>{catObj ? catObj.emoji : "🏪"}</span>
                  </div>
                  <div className="store-card-info">
                    <h3 className="store-name">{store.business_name}</h3>
                    <div className="store-cat-badge">{catObj ? catObj.label : store.category}</div>
                  </div>
                  <StatusPill status={store.status || "approved"} />
                </div>

                <div className="store-card-details">
                  <div className="store-detail-item">
                    <MapPin size={14} className="text-muted" />
                    <span>{store.address || "Location set"}</span>
                  </div>
                  <div className="store-detail-row">
                    <span><strong>Delivery Radius:</strong> {store.delivery_radius_km || 5} km</span>
                    <span><strong>Total Products:</strong> {storeProducts.length}</span>
                  </div>
                </div>

                <div className="store-card-actions">
                  {onOpenCategory && (
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => onOpenCategory(store.category)}
                      title="View category products"
                    >
                      <ExternalLink size={13} /> View
                    </button>
                  )}
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => openEditModal(store)}
                    title="Edit store details"
                  >
                    <Edit2 size={13} /> Edit
                  </button>
                  <button
                    className="btn btn-ghost btn-sm text-danger"
                    onClick={() => setDeletingStoreId(store.id)}
                    title="Delete store"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Store Modal */}
      {(isAddModalOpen || editingStore) && (
        <div className="pg-overlay">
          <div className="service-modal" style={{ maxWidth: 520 }}>
            <div className="service-modal-header">
              <div>
                <h3 className="service-modal-title">
                  {editingStore ? "Edit Store Details" : "Register New Store"}
                </h3>
                <div className="service-modal-meta">
                  Fill in details below to {editingStore ? "update" : "create"} your store.
                </div>
              </div>
              <button
                className="pg-close-btn"
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingStore(null);
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveStore} className="service-modal-body">
              {formError && (
                <div className="field-error" style={{ padding: "8px 12px", background: "var(--color-danger-tint)", borderRadius: 8 }}>
                  <AlertCircle size={14} inline="true" /> {formError}
                </div>
              )}

              <div className="service-section">
                <label className="field-label">Store / Business Name *</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="e.g. Metro Super Mart / Royal Spa Services"
                  value={formData.business_name}
                  onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                  required
                />
              </div>

              <div className="service-section">
                <label className="field-label">Category</label>
                <select
                  className="text-input"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.emoji} {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="service-section">
                <label className="field-label">Locality</label>
                <select
                  className="text-input"
                  value={formData.locality_id}
                  onChange={(e) => handleLocalityChange(e.target.value)}
                >
                  {LOCALITIES.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="service-section">
                <label className="field-label">Full Address</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Shop number, street, market name..."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div className="service-section">
                <label className="field-label">Delivery Radius (km)</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  className="text-input"
                  value={formData.delivery_radius_km}
                  onChange={(e) => setFormData({ ...formData, delivery_radius_km: e.target.value })}
                />
              </div>

              <div className="service-modal-footer" style={{ borderTop: "1px solid var(--color-border)", paddingTop: 14 }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingStore(null);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingStore ? "Save Changes" : "Create Store"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingStoreId && (
        <div className="pg-overlay">
          <div className="confirm-card" style={{ maxWidth: 400 }}>
            <div className="confirm-icon text-danger">
              <Trash2 size={36} />
            </div>
            <h3 className="confirm-title">Delete Store?</h3>
            <p className="confirm-note">
              Are you sure you want to delete this store? This action cannot be undone and will remove it from persistent storage.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button className="btn btn-ghost" onClick={() => setDeletingStoreId(null)}>
                Cancel
              </button>
              <button className="btn btn-primary text-white" style={{ background: "var(--color-danger)" }} onClick={handleDeleteConfirm}>
                Yes, Delete Store
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
