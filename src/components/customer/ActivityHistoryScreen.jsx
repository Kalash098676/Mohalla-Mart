import React, { useState } from "react";
import { ChevronLeft, Activity, Search, Clock, ShieldCheck, Filter } from "lucide-react";
import { EmptyState } from "../common/EmptyState";

export function ActivityHistoryScreen({ activities, onBack }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("all"); // all | Store | Booking | Order

  const filteredActivities = (activities || []).filter((act) => {
    if (actionFilter === "Store" && !act.action_type.includes("Store")) return false;
    if (actionFilter === "Booking" && !act.action_type.includes("Booking")) return false;
    if (actionFilter === "Order" && !act.action_type.includes("Order")) return false;

    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;

    return (
      act.action_type.toLowerCase().includes(q) ||
      act.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}>
        <ChevronLeft size={16} /> Back to Home
      </button>

      <div className="dash-header">
        <div>
          <div className="dash-eyebrow">Audit & Event Log</div>
          <h2 className="dash-title">Activity History ({activities.length})</h2>
        </div>
      </div>

      <div className="search-row">
        <Search size={16} className="search-icon" />
        <input
          className="search-input"
          placeholder="Search activity description or action type..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="tab-row" style={{ marginBottom: 16 }}>
        <button className={`tab ${actionFilter === "all" ? "active" : ""}`} onClick={() => setActionFilter("all")}>
          All Activities
        </button>
        <button className={`tab ${actionFilter === "Store" ? "active" : ""}`} onClick={() => setActionFilter("Store")}>
          Store Activity
        </button>
        <button className={`tab ${actionFilter === "Booking" ? "active" : ""}`} onClick={() => setActionFilter("Booking")}>
          Booking Activity
        </button>
        <button className={`tab ${actionFilter === "Order" ? "active" : ""}`} onClick={() => setActionFilter("Order")}>
          Order Activity
        </button>
      </div>

      {filteredActivities.length === 0 ? (
        <EmptyState
          icon={<Activity size={32} />}
          title={activities.length === 0 ? "No activity logged yet" : "No matching activities found"}
          subtitle={activities.length === 0 ? "Activity logs will appear automatically as you add stores, book services, or place orders." : "Try adjusting your search query or filter."}
        />
      ) : (
        <div className="activity-timeline-feed full-history">
          {filteredActivities.map((act, idx) => (
            <div className="activity-card-log" key={act.activity_id || idx}>
              <div className="activity-log-left">
                <div className="activity-log-icon">
                  <Activity size={16} />
                </div>
                <div>
                  <div className="activity-action-pill">{act.action_type}</div>
                  <div className="activity-log-desc">{act.description}</div>
                </div>
              </div>
              <div className="activity-log-time">
                <Clock size={12} inline="true" /> {new Date(act.timestamp || Date.now()).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
