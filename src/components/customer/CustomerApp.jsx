import React, { useState, useMemo, useCallback, useEffect } from "react";
import { haversineKm } from "../../utils/geo";
import { computeDeliveryCharge } from "../../utils/delivery";
import { uid, todayISO } from "../../utils/format";
import { api } from "../../services/api";

import { LocalityPicker } from "./LocalityPicker";
import { CustomerTopBar } from "./CustomerTopBar";
import { CustomerHome } from "./CustomerHome";
import { ProductListing } from "./ProductListing";
import { ProductDetail } from "./ProductDetail";
import { CartScreen } from "./CartScreen";
import { CheckoutScreen } from "./CheckoutScreen";
import { ConfirmScreen } from "./ConfirmScreen";
import { TrackScreen } from "./TrackScreen";
import { MyStoresScreen } from "./MyStoresScreen";
import { BookingHistoryScreen } from "./BookingHistoryScreen";
import { PurchaseHistoryScreen } from "./PurchaseHistoryScreen";
import { DashboardScreen } from "./DashboardScreen";
import { ActivityHistoryScreen } from "./ActivityHistoryScreen";

export function CustomerApp({ sellers, products, orders, bookings, settings, setSellers, setOrders, setBookings }) {
  const [locality, setLocality] = useState(null);
  const [screen, setScreen] = useState("home"); // home | listing | product | cart | checkout | confirm | track | my-stores | booking-history | purchase-history | dashboard | activity-history
  const [category, setCategory] = useState(null);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [activeProductId, setActiveProductId] = useState(null);
  const [cart, setCart] = useState([]); // {productId, qty}
  const [cartSellerId, setCartSellerId] = useState(null);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [lastOrder, setLastOrder] = useState(null);
  const [trackPhone, setTrackPhone] = useState("");
  const [trackInput, setTrackInput] = useState("");
  const [activities, setActivities] = useState([
    {
      activity_id: "act_1",
      action_type: "Store Added",
      description: 'Added store "Sharma Cosmetics Store" in category Cosmetics',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      activity_id: "act_2",
      action_type: "Booking Created",
      description: 'Booked service "Full House Deep Cleaning (2-3 BHK)" for Tomorrow (Wed, 29 Jul)',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
    },
  ]);

  // Sync with API backend on mount for complete persistent state across refresh/restarts
  useEffect(() => {
    (async () => {
      try {
        const [actRes, stRes, bkRes, ordRes] = await Promise.all([
          api.getActivities(),
          api.getStores(),
          api.getBookings(),
          api.getOrders(),
        ]);

        if (actRes && actRes.success && actRes.data && actRes.data.length > 0) {
          setActivities(actRes.data);
        }
        if (stRes && stRes.success && stRes.data && stRes.data.length > 0) {
          const formattedBackendSellers = stRes.data.map((s) => ({
            id: s.store_id || s._id || s.id,
            store_id: s.store_id || s._id || s.id,
            business_name: s.business_name,
            category: s.category,
            locality_id: s.locality_id || "indirapuram",
            address: s.address || "",
            lat: s.lat || 28.6509,
            lng: s.lng || 77.3754,
            delivery_radius_km: s.delivery_radius_km || 7,
            status: s.status || "approved",
            password: s.password || "seller123",
          }));
          setSellers((prev) => {
            const existingIds = new Set(prev.map((item) => item.id || item.store_id));
            const newFromBackend = formattedBackendSellers.filter((item) => !existingIds.has(item.id));
            return [...newFromBackend, ...prev];
          });
        }
        if (bkRes && bkRes.success && bkRes.data && bkRes.data.length > 0) {
          const formattedBackendBookings = bkRes.data.map((b) => ({
            id: b.booking_id || b.id,
            order_id: b.order_id,
            service_name: b.service_name,
            store_id: b.store_id,
            customer_name: b.customer_name,
            customer_phone: b.customer_phone,
            customer_address: b.customer_address,
            date: b.date,
            time_slot: b.time_slot,
            price: b.price,
            status: b.status,
            payment_status: b.payment_status || "SUCCESS",
            payment_method: b.payment_method || "UPI",
            created_at: b.createdAt || b.created_at,
          }));
          setBookings((prev) => {
            const existingIds = new Set((prev || []).map((item) => item.id || item.booking_id));
            const newFromBackend = formattedBackendBookings.filter((item) => !existingIds.has(item.id));
            return [...newFromBackend, ...(prev || [])];
          });
        }
        if (ordRes && ordRes.success && ordRes.data && ordRes.data.length > 0) {
          const formattedBackendOrders = ordRes.data.map((o) => ({
            id: o.order_id || o.id,
            customer_id: o.customer_phone || o.customer_id,
            customer_name: o.customer_name,
            customer_address: o.customer_address,
            seller_id: o.seller_id,
            items: o.items || [],
            item_total: o.item_total,
            platform_fee: o.platform_fee,
            delivery_charge: o.delivery_charge,
            grand_total: o.grand_total,
            status: o.status,
            created_at: o.createdAt || o.created_at,
            payment_method: o.payment_method,
            payment_status: o.payment_status,
          }));
          setOrders((prev) => {
            const existingIds = new Set((prev || []).map((item) => item.id || item.order_id));
            const newFromBackend = formattedBackendOrders.filter((item) => !existingIds.has(item.id));
            return [...newFromBackend, ...(prev || [])];
          });
        }
      } catch (e) {
        console.warn("Backend sync fallback initialized.");
      }
    })();
  }, [setSellers, setBookings, setOrders]);

  const sellersWithDistance = useMemo(() => {
    if (!locality) return [];
    return sellers
      .filter((s) => s.status === "approved")
      .map((s) => ({ ...s, distance: haversineKm(locality.lat, locality.lng, s.lat, s.lng) }))
      .filter((s) => s.distance <= settings.deliveryRadiusKm);
  }, [sellers, locality, settings.deliveryRadiusKm]);

  const sellerIdsInRange = useMemo(() => new Set(sellersWithDistance.map((s) => s.id)), [sellersWithDistance]);

  const visibleProducts = useMemo(() => {
    return products.filter((p) => sellerIdsInRange.has(p.seller_id));
  }, [products, sellerIdsInRange]);

  const listingProducts = useMemo(() => {
    let list = visibleProducts;
    if (category) list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    
    // Apply sorting
    const sorted = [...list];
    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [visibleProducts, category, query, sortBy]);

  const sellerById = useCallback((id) => sellersWithDistance.find((s) => s.id === id) || sellers.find((s) => s.id === id), [sellersWithDistance, sellers]);

  const activeProduct = products.find((p) => p.id === activeProductId);

  function goHome() { setScreen("home"); setCategory(null); setQuery(""); }

  function openCategory(catId) { setCategory(catId); setScreen("listing"); }

  function openProduct(id) { setActiveProductId(id); setScreen("product"); }

  function addMultipleToCart(items) {
    if (!items || !items.length) return;
    
    const primarySellerId = items[0]?.product?.seller_id;
    if (primarySellerId) {
      setCartSellerId(primarySellerId);
    }
    
    setCart((prev) => {
      let nextCart = [...prev];
      items.forEach(({ product, qty = 1, slotData = null }) => {
        if (!product) return;
        const existingIdx = nextCart.findIndex((c) => c.productId === product.id);
        const maxQty = Math.max(product.stock || 100, 100);
        if (existingIdx >= 0) {
          const current = nextCart[existingIdx];
          nextCart[existingIdx] = {
            ...current,
            qty: Math.min(current.qty + qty, maxQty),
            slotData: slotData || current.slotData,
          };
        } else {
          nextCart.push({
            productId: product.id,
            qty: Math.min(qty, maxQty),
            slotData,
          });
        }
      });
      return nextCart;
    });
  }

  function addToCart(product, qty = 1, slotData = null) {
    addMultipleToCart([{ product, qty, slotData }]);
  }

  function updateQty(productId, qty) {
    setCart((prev) => {
      if (qty <= 0) return prev.filter((c) => c.productId !== productId);
      return prev.map((c) => (c.productId === productId ? { ...c, qty } : c));
    });
  }

  function removeFromCart(productId) {
    setCart((prev) => {
      const next = prev.filter((c) => c.productId !== productId);
      if (next.length === 0) setCartSellerId(null);
      return next;
    });
  }

  const cartLines = cart.map((c) => {
    const product = products.find((p) => p.id === c.productId);
    return product ? { ...c, product } : null;
  }).filter(Boolean);

  const primarySellerId = cartLines[0]?.product?.seller_id || cartSellerId;
  const itemTotal = cartLines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const platformFee = itemTotal * (settings.platformFeePercent / 100);
  const cartSeller = primarySellerId ? sellerById(primarySellerId) : null;
  const distance = locality && cartSeller ? haversineKm(locality.lat, locality.lng, cartSeller.lat, cartSeller.lng) : 0;
  const deliveryCharge = cartLines.length ? computeDeliveryCharge(distance) : 0;
  const grandTotal = itemTotal + platformFee + deliveryCharge;

  async function placeOrder(paymentDetails = {}) {
    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim()) {
      window.alert("Please fill in your name, phone and address.");
      return;
    }
    const order = {
      id: uid("ord"),
      customer_id: customer.phone.trim(),
      customer_name: customer.name.trim(),
      customer_address: customer.address.trim(),
      seller_id: primarySellerId,
      items: cartLines.map((l) => ({ 
        product_id: l.product.id, 
        name: l.product.name, 
        price: l.product.price, 
        qty: l.qty,
        slotData: l.slotData || null
      })),
      item_total: itemTotal,
      platform_fee: platformFee,
      delivery_charge: deliveryCharge,
      grand_total: grandTotal,
      status: "Placed",
      created_at: todayISO(),
      payment_id: paymentDetails.payment_id || `pay_${uid("mh")}`,
      payment_method: paymentDetails.payment_method || "UPI",
      payment_status: paymentDetails.payment_status || "SUCCESS",
      paid_at: paymentDetails.paid_at || new Date().toISOString()
    };

    setOrders([order, ...orders]);

    // Extract any service bookings and save to persistent bookings state
    const newBookings = [];
    cartLines.forEach((l) => {
      if (l.product.is_service || l.slotData) {
        newBookings.push({
          id: `BKG-${uid("bk")}`,
          order_id: order.id,
          service_name: l.product.name,
          store_id: l.product.seller_id || primarySellerId,
          customer_name: customer.name.trim(),
          customer_phone: customer.phone.trim(),
          customer_address: customer.address.trim(),
          date: l.slotData?.selectedDate || todayISO(),
          time_slot: l.slotData?.selectedSlot || "Standard Slot",
          price: l.product.price * l.qty,
          grand_total: grandTotal,
          status: "Scheduled",
          created_at: todayISO(),
          payment_status: paymentDetails.payment_status || "SUCCESS",
          payment_method: paymentDetails.payment_method || "UPI",
          raw_order: order,
        });
      }
    });

    if (newBookings.length > 0 && setBookings) {
      setBookings([...newBookings, ...(bookings || [])]);
      newBookings.forEach((b) => api.createBooking(b));
    }

    // Record activity log locally and send to API
    const newAct = {
      activity_id: `act_${Date.now()}`,
      action_type: "Order Placed",
      description: `Placed order #${order.id.slice(-6).toUpperCase()} (${cartLines.length} item lines) total ${order.grand_total}`,
      timestamp: new Date().toISOString(),
    };
    setActivities((prev) => [newAct, ...prev]);
    api.placeOrder(order);

    setLastOrder(order);
    setCart([]); setCartSellerId(null);
    setScreen("confirm");
  }

  const myOrders = useMemo(() => orders.filter((o) => o.customer_id === trackPhone), [orders, trackPhone]);

  if (!locality) {
    return <LocalityPicker onPick={(l) => setLocality(l)} />;
  }

  return (
    <div className="customer-shell">
      <CustomerTopBar
        locality={locality}
        onChangeLocality={() => setLocality(null)}
        cartCount={cart.reduce((s, c) => s + c.qty, 0)}
        onCart={() => setScreen("cart")}
        onHome={goHome}
        onTrack={() => setScreen("track")}
        onMyStores={() => setScreen("my-stores")}
        onBookingHistory={() => setScreen("booking-history")}
        onPurchaseHistory={() => setScreen("purchase-history")}
        onDashboard={() => setScreen("dashboard")}
        onActivityHistory={() => setScreen("activity-history")}
        activeScreen={screen}
      />

      {screen === "home" && (
        <CustomerHome
          sellersCount={sellersWithDistance.length}
          radiusKm={settings.deliveryRadiusKm}
          onOpenCategory={openCategory}
          products={visibleProducts}
          onOpenProduct={openProduct}
        />
      )}

      {screen === "listing" && (
        <ProductListing
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          products={listingProducts}
          sellerById={sellerById}
          onOpenProduct={openProduct}
          onBack={goHome}
          onAddMultiple={addMultipleToCart}
          onAddToCart={addToCart}
          onGoCart={() => setScreen("cart")}
        />
      )}

      {screen === "product" && activeProduct && (
        <ProductDetail
          product={activeProduct}
          allProducts={visibleProducts}
          seller={sellerById(activeProduct.seller_id)}
          onBack={() => setScreen("listing")}
          onAdd={(qty, slotData) => addToCart(activeProduct, qty, slotData)}
          onAddMultiple={addMultipleToCart}
          onGoCart={() => setScreen("cart")}
        />
      )}

      {screen === "cart" && (
        <CartScreen
          lines={cartLines}
          updateQty={updateQty}
          removeFromCart={removeFromCart}
          itemTotal={itemTotal}
          platformFee={platformFee}
          deliveryCharge={deliveryCharge}
          grandTotal={grandTotal}
          feePercent={settings.platformFeePercent}
          sellerName={cartSeller?.business_name}
          distance={distance}
          onBack={goHome}
          onCheckout={() => setScreen("checkout")}
          allProducts={visibleProducts}
          onAddToCart={addToCart}
          onAddMultiple={addMultipleToCart}
        />
      )}

      {screen === "checkout" && (
        <CheckoutScreen
          customer={customer}
          setCustomer={setCustomer}
          sellerName={cartSeller?.business_name}
          itemTotal={itemTotal}
          platformFee={platformFee}
          deliveryCharge={deliveryCharge}
          grandTotal={grandTotal}
          feePercent={settings.platformFeePercent}
          onBack={() => setScreen("cart")}
          onPay={placeOrder}
        />
      )}

      {screen === "confirm" && lastOrder && (
        <ConfirmScreen order={lastOrder} onTrack={() => { setTrackPhone(lastOrder.customer_id); setScreen("track"); }} onHome={goHome} />
      )}

      {screen === "track" && (
        <TrackScreen
          trackInput={trackInput}
          setTrackInput={setTrackInput}
          onSearch={() => setTrackPhone(trackInput.trim())}
          phone={trackPhone}
          myOrders={myOrders}
          sellerById={sellerById}
          onBack={goHome}
        />
      )}

      {screen === "my-stores" && (
        <MyStoresScreen
          sellers={sellers}
          setSellers={setSellers}
          products={products}
          onBack={goHome}
          onOpenCategory={openCategory}
        />
      )}

      {screen === "booking-history" && (
        <BookingHistoryScreen
          bookings={bookings || []}
          orders={orders}
          sellerById={sellerById}
          onBack={goHome}
        />
      )}

      {screen === "purchase-history" && (
        <PurchaseHistoryScreen
          orders={orders}
          sellerById={sellerById}
          onBack={goHome}
        />
      )}

      {screen === "dashboard" && (
        <DashboardScreen
          storesCount={sellers.length}
          bookingsCount={(bookings || []).length}
          purchasesCount={orders.length}
          recentOrders={orders.slice(0, 5)}
          upcomingBookings={(bookings || []).filter((b) => b.status === "Scheduled" || b.status === "Confirmed").slice(0, 5)}
          recentActivities={activities}
          onNavigate={(targetScreen) => setScreen(targetScreen)}
        />
      )}

      {screen === "activity-history" && (
        <ActivityHistoryScreen
          activities={activities}
          onBack={goHome}
        />
      )}
    </div>
  );
}
