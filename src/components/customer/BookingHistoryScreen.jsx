import React, { useState } from "react";
import { ChevronLeft, Calendar, Clock, MapPin, Search, ShieldCheck, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { formatINR } from "../../utils/format";
import { EmptyState } from "../common/EmptyState";
import { StatusPill } from "../common/StatusPill";
import { PaymentReceiptModal } from "../common/PaymentReceiptModal";

export function BookingHistoryScreen({ bookings, orders, sellerById, onBack }) {
  const [filterTab, setFilterTab] = useState("all"); // all | upcoming | completed | cancelled
  const [searchTerm, setSearchTerm] = useState("");
  const [activeReceiptOrder, setActiveReceiptOrder] = useState(null);

  // Combine bookings from explicit bookings state and orders containing slotData/service items
  const allBookings = [...bookings];

  // Add any service orders that might not be in bookings array explicitly
  orders.forEach((o) => {
    const serviceItems = (o.items || []).filter((it) => it.slotData || it.is_service);
    if (serviceItems.length > 0) {
      serviceItems.forEach((it) => {
        const bookingId = `BKG-${o.id.slice(-6).toUpperCase()}`;
        if (!allBookings.some((b) => b.id === bookingId || b.order_id === o.id)) {
          allBookings.push({
            id: bookingId,
            order_id: o.id,
            service_name: it.name,
            store_id: o.seller_id,
            customer_name: o.customer_name,
            customer_phone: o.customer_id,
            customer_address: o.customer_address,
            date: it.slotData?.selectedDate || o.created_at,
            time_slot: it.slotData?.selectedSlot || "Standard Slot",
            price: it.price * it.qty,
            grand_total: o.grand_total,
            status: o.status === "Delivered" ? "Completed" : "Scheduled",
            created_at: o.created_at,
            payment_status: o.payment_status || "SUCCESS",
            payment_method: o.payment_method || "UPI",
            raw_order: o,
          });
        }
      });
    }
  });

  const filteredBookings = allBookings.filter((b) => {
    // Tab filter
    if (filterTab === "upcoming" && b.status !== "Scheduled" && b.status !== "Placed" && b.status !== "Confirmed") return false;
    if (filterTab === "completed" && b.status !== "Completed" && b.status !== "Delivered") return false;
    if (filterTab === "cancelled" && b.status !== "Cancelled") return false;

    // Search query
    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;
    const seller = sellerById(b.store_id);
    const sellerName = seller ? seller.business_name.toLowerCase() : "";
    return (
      b.id.toLowerCase().includes(q) ||
      b.service_name.toLowerCase().includes(q) ||
      (b.customer_phone && b.customer_phone.includes(q)) ||
      (b.customer_name && b.customer_name.toLowerCase().includes(q)) ||
      sellerName.includes(q)
    );
  });

  return (
    <div className="screen-pad">
      <button className="back-link" onClick={onBack}>
        <ChevronLeft size={16} /> Back to Home
      </button>

      <div className="dash-header">
        <div>
          <div className="dash-eyebrow">Service Activity</div>
          <h2 className="dash-title">Booking History ({allBookings.length})</h2>
        </div>
      </div>

      <div className="search-row">
        <Search size={16} className="search-icon" />
        <input
          className="search-input"
          placeholder="Search by Booking ID, service name, phone, or store..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="tab-row" style={{ marginBottom: 16 }}>
        <button className={`tab ${filterTab === "all" ? "active" : ""}`} onClick={() => setFilterTab("all")}>
          All Bookings
        </button>
        <button className={`tab ${filterTab === "upcoming" ? "active" : ""}`} onClick={() => setFilterTab("upcoming")}>
          Upcoming / Scheduled
        </button>
        <button className={`tab ${filterTab === "completed" ? "active" : ""}`} onClick={() => setFilterTab("completed")}>
          Completed
        </button>
      </div>

      {filteredBookings.length === 0 ? (
        <EmptyState
          icon={<Calendar size={32} />}
          title={allBookings.length === 0 ? "No service bookings yet" : "No bookings match your filter"}
          subtitle={
            allBookings.length === 0
              ? "Book professional home cleaning or kitchen services to see them listed here."
              : "Try switching tabs or adjusting your search term."
          }
        />
      ) : (
        <div className="booking-history-list">
          {filteredBookings.map((b) => {
            const seller = sellerById(b.store_id);
            const isUpcoming = b.status === "Scheduled" || b.status === "Placed" || b.status === "Confirmed";

            return (
              <div className="booking-card" key={b.id}>
                <div className="booking-card-head">
                  <div>
                    <span className="booking-id-badge">{b.id}</span>
                    <div className="booking-service-title">{b.service_name}</div>
                    <div className="booking-seller-name">
                      <ShieldCheck size={13} className="text-primary" /> {seller ? seller.business_name : "Partner Store"}
                    </div>
                  </div>
                  <div className="booking-head-right">
                    <StatusPill status={isUpcoming ? "Confirmed" : b.status} />
                    <div className="booking-price-val">{formatINR(b.price || b.grand_total || 0)}</div>
                  </div>
                </div>

                <div className="booking-card-body">
                  <div className="booking-slot-box">
                    <div className="booking-slot-row">
                      <Calendar size={14} className="text-primary" />
                      <span><strong>Date:</strong> {b.date || "Scheduled Date"}</span>
                    </div>
                    <div className="booking-slot-row">
                      <Clock size={14} className="text-accent" />
                      <span><strong>Time Slot:</strong> {b.time_slot || "Morning (09:00 AM - 12:00 PM)"}</span>
                    </div>
                  </div>

                  {b.customer_name && (
                    <div className="booking-customer-row">
                      <span><strong>Customer:</strong> {b.customer_name} ({b.customer_phone})</span>
                      {b.customer_address && <span> · <MapPin size={12} inline="true" /> {b.customer_address}</span>}
                    </div>
                  )}
                </div>

                <div className="booking-card-foot">
                  <span className="otc-pay-tag paid">
                    <ShieldCheck size={12} /> {b.payment_method || "Paid via Gateway"} ({b.payment_status || "SUCCESS"})
                  </span>
                  {b.raw_order && (
                    <button className="btn btn-ghost btn-sm" onClick={() => setActiveReceiptOrder(b.raw_order)}>
                      <FileText size={13} /> View Receipt
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Payment Receipt Modal */}
      <PaymentReceiptModal
        isOpen={!!activeReceiptOrder}
        onClose={() => setActiveReceiptOrder(null)}
        order={activeReceiptOrder}
        sellerName={activeReceiptOrder ? sellerById(activeReceiptOrder.seller_id)?.business_name : ""}
      />
    </div>
  );
}
