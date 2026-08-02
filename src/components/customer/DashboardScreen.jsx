import React from "react";
import { ChevronLeft, Store, Calendar, ShoppingBag, Activity, ArrowRight, ShieldCheck, Clock, Plus, ExternalLink } from "lucide-react";
import { formatINR } from "../../utils/format";
import { StatusPill } from "../common/StatusPill";

export function DashboardScreen({
  storesCount,
  bookingsCount,
  purchasesCount,
  recentOrders,
  upcomingBookings,
  recentActivities,
  onNavigate,
}) {
  const totalRevenue = (recentOrders || []).reduce((sum, o) => sum + (o.grand_total || 0), 0);

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={() => onNavigate("home")}>
        <ChevronLeft size={16} /> Back to Home
      </button>

      <div className="dash-header">
        <div>
          <div className="dash-eyebrow">Overview & Analytics</div>
          <h2 className="dash-title">Activity Dashboard</h2>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stat-grid" style={{ marginBottom: 20 }}>
        <div className="stat-card">
          <div className="stat-label">Total Registered Stores</div>
          <div className="stat-value" style={{ color: "var(--color-primary)" }}>{storesCount}</div>
          <button className="dash-stat-link" onClick={() => onNavigate("my-stores")}>
            Manage stores <ArrowRight size={12} />
          </button>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Bookings</div>
          <div className="stat-value text-accent">{bookingsCount}</div>
          <button className="dash-stat-link" onClick={() => onNavigate("booking-history")}>
            View bookings <ArrowRight size={12} />
          </button>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Purchases</div>
          <div className="stat-value text-success">{purchasesCount}</div>
          <button className="dash-stat-link" onClick={() => onNavigate("purchase-history")}>
            View purchases <ArrowRight size={12} />
          </button>
        </div>

        <div className="stat-card net-earnings-card">
          <div className="net-label">Activity Volume</div>
          <div className="net-value">{formatINR(totalRevenue)}</div>
          <div className="net-sub">Total Spent / Processed</div>
        </div>
      </div>

      {/* Dashboard Section Grid */}
      <div className="dashboard-sections-grid">
        {/* Upcoming Bookings Widget */}
        <div className="panel-card">
          <div className="panel-head">
            <h3><Calendar size={16} inline="true" /> Upcoming Bookings ({upcomingBookings.length})</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate("booking-history")}>
              View All
            </button>
          </div>
          {upcomingBookings.length === 0 ? (
            <div className="dash-empty-widget">No upcoming service bookings scheduled.</div>
          ) : (
            <div className="dash-widget-list">
              {upcomingBookings.map((b) => (
                <div className="dash-widget-item" key={b.id || b.booking_id}>
                  <div>
                    <div className="dash-item-title">{b.service_name}</div>
                    <div className="dash-item-sub">
                      📅 {b.date || "Scheduled"} · {b.time_slot || "Morning"}
                    </div>
                  </div>
                  <div className="dash-item-right">
                    <StatusPill status={b.status || "Scheduled"} />
                    <div className="font-semibold">{formatINR(b.price || b.grand_total || 0)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders Widget */}
        <div className="panel-card">
          <div className="panel-head">
            <h3><ShoppingBag size={16} inline="true" /> Recent Orders ({recentOrders.length})</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate("purchase-history")}>
              View All
            </button>
          </div>
          {recentOrders.length === 0 ? (
            <div className="dash-empty-widget">No recent product orders placed.</div>
          ) : (
            <div className="dash-widget-list">
              {recentOrders.map((o) => (
                <div className="dash-widget-item" key={o.id || o.order_id}>
                  <div>
                    <div className="dash-item-title">
                      Order #{ (o.id || o.order_id).slice(-6).toUpperCase() }
                    </div>
                    <div className="dash-item-sub">
                      {(o.items || []).map((it) => `${it.name} × ${it.qty}`).join(", ") || "Products"}
                    </div>
                  </div>
                  <div className="dash-item-right">
                    <StatusPill status={o.status || "Placed"} />
                    <div className="font-semibold">{formatINR(o.grand_total || 0)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Activity History Timeline Feed */}
      <div className="panel-card" style={{ marginTop: 16 }}>
        <div className="panel-head">
          <h3><Activity size={16} inline="true" /> Recent Activity Stream</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => onNavigate("activity-history")}>
            Full Activity Feed <ArrowRight size={12} />
          </button>
        </div>

        {(!recentActivities || recentActivities.length === 0) ? (
          <div className="dash-empty-widget">No activity logs recorded yet.</div>
        ) : (
          <div className="activity-timeline-feed">
            {recentActivities.map((act, idx) => (
              <div className="activity-feed-item" key={act.activity_id || idx}>
                <div className="activity-icon-badge">
                  <Activity size={14} />
                </div>
                <div className="activity-content">
                  <div className="activity-action-tag">{act.action_type}</div>
                  <div className="activity-desc">{act.description}</div>
                  <div className="activity-time">
                    <Clock size={11} inline="true" /> {new Date(act.timestamp || Date.now()).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
