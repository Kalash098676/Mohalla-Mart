import React from "react";
import { MapPin, Pencil, Home as HomeIcon, Store, Calendar, ShoppingBag, LayoutDashboard, Activity, ListOrdered, ShoppingCart } from "lucide-react";

export function CustomerTopBar({
  locality,
  onChangeLocality,
  cartCount,
  onCart,
  onHome,
  onTrack,
  onMyStores,
  onBookingHistory,
  onPurchaseHistory,
  onDashboard,
  onActivityHistory,
  activeScreen,
}) {
  return (
    <div className="cust-topbar">
      <button className="loc-chip" onClick={onChangeLocality} title="Change locality">
        <MapPin size={14} /> <span>{locality.name}</span> <Pencil size={12} />
      </button>
      <div className="cust-actions">
        <button className={`nav-btn-chip ${activeScreen === "home" ? "active" : ""}`} onClick={onHome} title="Home">
          <HomeIcon size={14} /> <span>Home</span>
        </button>
        <button className={`nav-btn-chip ${activeScreen === "dashboard" ? "active" : ""}`} onClick={onDashboard} title="Dashboard">
          <LayoutDashboard size={14} /> <span>Dashboard</span>
        </button>
        <button className={`nav-btn-chip ${activeScreen === "my-stores" ? "active" : ""}`} onClick={onMyStores} title="My Stores">
          <Store size={14} /> <span>My Stores</span>
        </button>
        <button className={`nav-btn-chip ${activeScreen === "booking-history" ? "active" : ""}`} onClick={onBookingHistory} title="Booking History">
          <Calendar size={14} /> <span>Bookings</span>
        </button>
        <button className={`nav-btn-chip ${activeScreen === "purchase-history" ? "active" : ""}`} onClick={onPurchaseHistory} title="Purchase History">
          <ShoppingBag size={14} /> <span>Purchases</span>
        </button>
        <button className={`nav-btn-chip ${activeScreen === "activity-history" ? "active" : ""}`} onClick={onActivityHistory} title="Activity Logs">
          <Activity size={14} /> <span>Activities</span>
        </button>
        <button className={`icon-btn ${activeScreen === "track" ? "active" : ""}`} onClick={onTrack} title="Track orders">
          <ListOrdered size={17} />
        </button>
        <button className={`icon-btn cart-btn ${activeScreen === "cart" ? "active" : ""}`} onClick={onCart} title="Cart">
          <ShoppingCart size={17} />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </div>
  );
}
