import React from "react";
import { Store, Check, Ban, PauseCircle } from "lucide-react";
import { StatusPill } from "../common/StatusPill";
import { EmptyState } from "../common/EmptyState";

export function AdminSellers({ sellers, setSellers, products }) {
  function setStatus(id, status) {
    setSellers(sellers.map((s) => s.id === id ? { ...s, status } : s));
  }
  return (
    <div className="admin-table-wrap">
      {sellers.length === 0 ? (
        <EmptyState icon={<Store size={26} />} title="No sellers yet" />
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Shop</th><th>Category</th><th>Products</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {sellers.map((s) => {
              const count = products.filter((p) => p.seller_id === s.id).length;
              return (
                <tr key={s.id}>
                  <td>
                    <div className="cell-title">{s.business_name}</div>
                    <div className="cell-sub">{s.address}</div>
                  </td>
                  <td>{s.category}</td>
                  <td>{count}</td>
                  <td><StatusPill status={s.status} /></td>
                  <td>
                    <div className="row-actions">
                      {s.status !== "approved" && <button className="mini-btn mini-approve" onClick={() => setStatus(s.id, "approved")}><Check size={13} /> Approve</button>}
                      {s.status !== "rejected" && <button className="mini-btn mini-reject" onClick={() => setStatus(s.id, "rejected")}><Ban size={13} /> Reject</button>}
                      {s.status !== "suspended" && <button className="mini-btn mini-suspend" onClick={() => setStatus(s.id, "suspended")}><PauseCircle size={13} /> Suspend</button>}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
