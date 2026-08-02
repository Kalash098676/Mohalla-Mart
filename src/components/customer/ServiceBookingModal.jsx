import React, { useState } from "react";
import { X, Calendar, Clock, ShieldCheck, Star, MapPin, CheckCircle2 } from "lucide-react";
import { formatINR } from "../../utils/format";

export function ServiceBookingModal({ isOpen, onClose, product, seller, onConfirmBooking }) {
  const [selectedDateOption, setSelectedDateOption] = useState("Tomorrow"); // Today | Tomorrow | DayAfter
  const [selectedSlot, setSelectedSlot] = useState("Morning (09:00 AM - 12:00 PM)");
  const [notes, setNotes] = useState("");

  if (!isOpen || !product) return null;

  const dates = [
    { label: "Today", value: new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) },
    { label: "Tomorrow", value: new Date(Date.now() + 86400000).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) },
    { label: "Day After", value: new Date(Date.now() + 172800000).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) },
  ];

  const timeSlots = [
    "Morning (09:00 AM - 12:00 PM)",
    "Afternoon (12:00 PM - 03:00 PM)",
    "Evening (03:00 PM - 06:00 PM)",
    "Late Evening (06:00 PM - 08:00 PM)"
  ];

  const activeDateObj = dates.find((d) => d.label === selectedDateOption) || dates[1];

  function handleBookingSubmit(e) {
    e.preventDefault();
    onConfirmBooking({
      selectedDate: `${activeDateObj.label} (${activeDateObj.value})`,
      selectedSlot,
      notes: notes.trim(),
    });
  }

  return (
    <div className="pg-overlay">
      <div className="service-modal">
        <div className="service-modal-header">
          <div>
            <span className="service-pro-badge"><ShieldCheck size={13} /> Verified Local Professional</span>
            <h3 className="service-modal-title">{product.name}</h3>
            <div className="service-modal-meta">
              <span>By {seller?.business_name || "Certified Partner"}</span>
              <span className="dot">•</span>
              <span className="text-warning"><Star size={13} fill="#F59E0B" /> {product.rating || 4.9}</span>
              <span className="dot">•</span>
              <span className="service-duration-pill"><Clock size={12} /> {product.duration || "2 Hours"}</span>
            </div>
          </div>
          <button className="pg-close-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleBookingSubmit} className="service-modal-body">
          {/* Included Checklist */}
          {product.includes && product.includes.length > 0 && (
            <div className="service-inc-box">
              <h4 className="service-box-title">Service Inclusions</h4>
              <div className="service-inc-grid">
                {product.includes.map((inc, idx) => (
                  <div key={idx} className="service-inc-item">
                    <CheckCircle2 size={14} className="text-success" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Date Picker */}
          <div className="service-section">
            <label className="field-label"><Calendar size={15} /> Select Service Date</label>
            <div className="service-date-grid">
              {dates.map((d) => (
                <button
                  type="button"
                  key={d.label}
                  className={`service-date-card ${selectedDateOption === d.label ? "selected" : ""}`}
                  onClick={() => setSelectedDateOption(d.label)}
                >
                  <div className="service-date-lbl">{d.label}</div>
                  <div className="service-date-val">{d.value}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Picker */}
          <div className="service-section">
            <label className="field-label"><Clock size={15} /> Select Time Slot</label>
            <div className="service-slot-grid">
              {timeSlots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  className={`service-slot-btn ${selectedSlot === slot ? "selected" : ""}`}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          <div className="service-section">
            <label className="field-label">Special Instructions for Service Pro (Optional)</label>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Please bring extra long extension cord / Water supply available on balcony"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {/* Action Footer */}
          <div className="service-modal-footer">
            <div>
              <div className="service-price-lbl">Total Service Fee</div>
              <div className="service-price-val">{formatINR(product.price)}</div>
            </div>
            <button type="submit" className="btn btn-accent btn-lg">
              Confirm Slot & Book Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
