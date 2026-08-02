export const APP_NAME = "Mohalla Mart";

export const LOCALITIES = [
  { id: "indirapuram", name: "Indirapuram, Ghaziabad", lat: 28.6469, lng: 77.3724 },
  { id: "vaishali", name: "Vaishali, Ghaziabad", lat: 28.6500, lng: 77.3400 },
  { id: "vasundhara", name: "Vasundhara, Ghaziabad", lat: 28.6600, lng: 77.3580 },
  { id: "rajnagar", name: "Raj Nagar Extension, Ghaziabad", lat: 28.6890, lng: 77.4380 },
  { id: "kaushambi", name: "Kaushambi, Ghaziabad", lat: 28.6480, lng: 77.3160 },
  { id: "crossing", name: "Crossing Republik, Ghaziabad", lat: 28.6270, lng: 77.4050 },
];

export const CATEGORIES = [
  { id: "HomeCleaning", label: "Home Cleaning Services", blurb: "Deep house cleaning, sofa, carpet & bathroom sanitization", emoji: "🧹" },
  { id: "KitchenServices", label: "Kitchen Services", blurb: "Kitchen deep clean, chimney service, appliance repair & maintenance", emoji: "🍳" },
  { id: "Cosmetics", label: "Cosmetics & Personal Care", blurb: "Skincare, makeup & grooming", emoji: "💄" },
  { id: "Stationery", label: "Stationery & Office", blurb: "Notebooks, pens & supplies", emoji: "✏️" },
  { id: "Grocery", label: "Grocery & Essentials", blurb: "Pulses, rice, flour & spices", emoji: "🌾" },
  { id: "Electronics", label: "Electronics & Accessories", blurb: "Headphones, chargers & cables", emoji: "🎧" },
];

export const STATUS_STEPS = ["Placed", "Confirmed", "Out for Delivery", "Delivered"];

export const STORAGE_KEYS = {
  sellers: "mm_sellers_v10",
  products: "mm_products_v10",
  orders: "mm_orders_v10",
  bookings: "mm_bookings_v10",
  settings: "mm_settings_v10",
};
