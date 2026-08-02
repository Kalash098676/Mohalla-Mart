import { LOCALITIES } from "../constants";
import { uid } from "../utils/format";

export function defaultSellers() {
  const [indirapuram, vaishali, vasundhara, rajnagar, kaushambi, crossing] = LOCALITIES;
  return [
    {
      id: "s1",
      business_name: "Sharma Cosmetics Store",
      category: "Cosmetics",
      locality_id: indirapuram.id,
      address: "Shop 4, Shipra Mall Road, Indirapuram",
      lat: indirapuram.lat + 0.004,
      lng: indirapuram.lng + 0.003,
      delivery_radius_km: 7,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s2",
      business_name: "City Stationery Hub",
      category: "Stationery",
      locality_id: vaishali.id,
      address: "12 Mohan Nagar Road, Vaishali",
      lat: vaishali.lat - 0.003,
      lng: vaishali.lng + 0.004,
      delivery_radius_km: 7,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s3",
      business_name: "Glow Beauty Corner",
      category: "Cosmetics",
      locality_id: vasundhara.id,
      address: "Sector 5 Market, Vasundhara",
      lat: vasundhara.lat + 0.002,
      lng: vasundhara.lng - 0.002,
      delivery_radius_km: 7,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s4",
      business_name: "SuperMart Groceries",
      category: "Grocery",
      locality_id: indirapuram.id,
      address: "G-15, Windsor Street, Indirapuram",
      lat: indirapuram.lat - 0.002,
      lng: indirapuram.lng + 0.001,
      delivery_radius_km: 8,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s5",
      business_name: "TechGear & Mobile Hub",
      category: "Electronics",
      locality_id: vaishali.id,
      address: "Sector 4 Main Road, Vaishali",
      lat: vaishali.lat + 0.002,
      lng: vaishali.lng - 0.001,
      delivery_radius_km: 8,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s7",
      business_name: "Raj Nagar Daily Store",
      category: "Grocery",
      locality_id: rajnagar.id,
      address: "Block A, Raj Nagar Extension",
      lat: rajnagar.lat + 0.001,
      lng: rajnagar.lng - 0.002,
      delivery_radius_km: 8,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s9",
      business_name: "Crossing Mart & Essentials",
      category: "Grocery",
      locality_id: crossing.id,
      address: "Galleria Market, Crossing Republik",
      lat: crossing.lat - 0.001,
      lng: crossing.lng + 0.002,
      delivery_radius_km: 8,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s10",
      business_name: "Royal Perfumes & Spa",
      category: "Cosmetics",
      locality_id: indirapuram.id,
      address: "Ahinsa Khand 2, Indirapuram",
      lat: indirapuram.lat + 0.005,
      lng: indirapuram.lng - 0.002,
      delivery_radius_km: 5,
      status: "pending",
      password: "seller123",
    },
    {
      id: "s11",
      business_name: "CleanHome Expert Pros",
      category: "HomeCleaning",
      locality_id: indirapuram.id,
      address: "Sector 14 Market, Indirapuram",
      lat: indirapuram.lat + 0.001,
      lng: indirapuram.lng + 0.002,
      delivery_radius_km: 10,
      status: "approved",
      password: "seller123",
    },
    {
      id: "s12",
      business_name: "Sparkle Kitchen & Chimney Care",
      category: "KitchenServices",
      locality_id: vaishali.id,
      address: "Sector 5 Commercial Hub, Vaishali",
      lat: vaishali.lat + 0.003,
      lng: vaishali.lng + 0.001,
      delivery_radius_km: 10,
      status: "approved",
      password: "seller123",
    },
  ];
}

export function defaultProducts() {
  return [
    // Cosmetics & Personal Care
    { id: uid("p"), seller_id: "s1", name: "Matte Liquid Lipstick", category: "Cosmetics", price: 349, stock: 24, image_url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500", description: "Long-lasting matte finish lipstick, transfer-proof formula." },
    { id: uid("p"), seller_id: "s1", name: "Herbal Face Wash 100ml", category: "Cosmetics", price: 199, stock: 40, image_url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500", description: "Gentle neem & tulsi face wash for clear, radiant skin." },
    { id: uid("p"), seller_id: "s1", name: "Kajal Pencil (12hr Stay)", category: "Cosmetics", price: 99, stock: 60, image_url: "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=500", description: "Smudge-proof deep black kohl kajal pencil." },
    { id: uid("p"), seller_id: "s1", name: "Daily SPF 15 Moisturizer 200ml", category: "Cosmetics", price: 279, stock: 18, image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500", description: "Lightweight non-greasy day lotion with sun protection." },
    { id: uid("p"), seller_id: "s1", name: "Vitamin C Glow Serum 30ml", category: "Cosmetics", price: 499, stock: 15, image_url: "https://indulgeoessentials.com/cdn/shop/files/VitaminCGlowEssence.jpg?v=1751392369&width=1946", description: "Brightening face serum enriched with Vitamin C & hyaluronic acid." },
    { id: uid("p"), seller_id: "s3", name: "Lip Balm - Organic Rose", category: "Cosmetics", price: 79, stock: 30, image_url: "https://images.unsplash.com/photo-1590330297626-d7aff25a0431?w=500", description: "Nourishing rose lip balm with shea butter & Vitamin E." },
    { id: uid("p"), seller_id: "s3", name: "Anti-Dandruff Shampoo 350ml", category: "Cosmetics", price: 320, stock: 25, image_url: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500", description: "Tea tree oil scalp care shampoo for clean, flake-free hair." },
    { id: uid("p"), seller_id: "s3", name: "Charcoal Detox Face Mask 100g", category: "Cosmetics", price: 249, stock: 20, image_url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500", description: "Deep cleansing clay mask for unclogging pores." },
    { id: uid("p"), seller_id: "s3", name: "Sunscreen Gel SPF 50 PA+++", category: "Cosmetics", price: 399, stock: 22, image_url: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500", description: "Broad-spectrum matte finish sunscreen gel." },
    { id: uid("p"), seller_id: "s1", name: "Organic Aloe Vera Skin Gel 250ml", category: "Cosmetics", price: 180, stock: 35, image_url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500", description: "Pure soothing aloe vera gel for face & hair hydration." },
    { id: uid("p"), seller_id: "s3", name: "Hydrating Facial Sheet Masks (5 Pack)", category: "Cosmetics", price: 299, stock: 25, image_url: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500", description: "Serum-infused Korean sheet masks for radiant glowing skin." },
    { id: uid("p"), seller_id: "s1", name: "Rose Water Facial Toner 200ml", category: "Cosmetics", price: 149, stock: 45, image_url: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500", description: "Steam-distilled pure natural rose water facial mist." },
    { id: uid("p"), seller_id: "s3", name: "Nourishing Coconut Body Butter 200g", category: "Cosmetics", price: 349, stock: 20, image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500", description: "Deeply moisturizing cocoa & coconut body butter." },

    // Stationery & Office
    { id: uid("p"), seller_id: "s2", name: "Spiral Notebook Set (3 pcs)", category: "Stationery", price: 149, stock: 50, image_url: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500", description: "200 pages each, ruled pages, durable spiral binding." },
    { id: uid("p"), seller_id: "s2", name: "Gel Pen Set (10 pcs)", category: "Stationery", price: 120, stock: 70, image_url: "https://images.unsplash.com/photo-1583485088034-697b5bc36b90?w=500", description: "Smooth quick-dry gel pens, 0.5mm tip." },
    { id: uid("p"), seller_id: "s2", name: "Mathematical Geometry Box", category: "Stationery", price: 89, stock: 35, image_url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500", description: "Complete metal geometry kit with compass & scale." },
    { id: uid("p"), seller_id: "s2", name: "Sketch Pens 24 Shades", category: "Stationery", price: 175, stock: 22, image_url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500", description: "Vibrant, non-toxic washable art markers." },
    { id: uid("p"), seller_id: "s2", name: "Desk Organizer Stand", category: "Stationery", price: 299, stock: 12, image_url: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500", description: "Multi-compartment mesh pen holder and desk organizer." },
    { id: uid("p"), seller_id: "s7", name: "A4 Copier Paper Rim (500 Sheets)", category: "Stationery", price: 260, stock: 40, image_url: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500", description: "75 GSM bright white laser printing paper." },
    { id: uid("p"), seller_id: "s7", name: "Highlighter Marker Set (5 Colors)", category: "Stationery", price: 110, stock: 30, image_url: "https://images.unsplash.com/photo-1569683795645-b62e50fbf103?w=500", description: "Fluorescent chisel tip highlighters." },
    { id: uid("p"), seller_id: "s2", name: "Fountain Pen Classic Series", category: "Stationery", price: 349, stock: 15, image_url: "https://images.unsplash.com/photo-1583485088034-697b5bc36b90?w=500", description: "Smooth stainless steel nib luxury writing fountain pen." },
    { id: uid("p"), seller_id: "s2", name: "B5 Hardcover Bullet Journal Notebook", category: "Stationery", price: 220, stock: 28, image_url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500", description: "160 GSM thick bleed-proof dotted pages journal." },
    { id: uid("p"), seller_id: "s2", name: "Acrylic Paint Set (12 Colors)", category: "Stationery", price: 249, stock: 30, image_url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500", description: "Rich pigment quick-dry washable acrylic paints." },
    { id: uid("p"), seller_id: "s7", name: "Heavy Duty Desktop Stapler & Pins", category: "Stationery", price: 165, stock: 35, image_url: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500", description: "All-metal construction 50-sheet capacity stapler." },

    // Grocery & Essentials
    { id: uid("p"), seller_id: "s4", name: "Premium Basmati Rice 5kg", category: "Grocery", price: 549, stock: 30, image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500", description: "Aromatic long-grain aged basmati rice." },
    { id: uid("p"), seller_id: "s4", name: "Organic Toor Dal 1kg", category: "Grocery", price: 165, stock: 45, image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500", description: "Unpolished premium yellow arhar dal." },
    { id: uid("p"), seller_id: "s4", name: "Whole Wheat Sharbati Atta 10kg", category: "Grocery", price: 420, stock: 25, image_url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500", description: "100% pure Sharbati wheat flour for soft rotis." },
    { id: uid("p"), seller_id: "s7", name: "Rock Salt (Sendha Namak) 1kg", category: "Grocery", price: 55, stock: 60, image_url: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500", description: "Natural unrefined Himalayan pink rock salt." },
    { id: uid("p"), seller_id: "s7", name: "Garam Masala Spice Mix 100g", category: "Grocery", price: 85, stock: 50, image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500", description: "Authentic roasted whole spice powder mix." },
    { id: uid("p"), seller_id: "s9", name: "Mixed Dry Fruits Pack 500g", category: "Grocery", price: 599, stock: 18, image_url: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=500", description: "Assorted almonds, cashews, raisins and walnuts." },
    { id: uid("p"), seller_id: "s4", name: "Whole Kabuli Chana Chickpeas 1kg", category: "Grocery", price: 140, stock: 40, image_url: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=500", description: "Unpolished large size premium white chickpeas." },
    { id: uid("p"), seller_id: "s9", name: "Organic Wildflower Honey 500g", category: "Grocery", price: 290, stock: 25, image_url: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=500", description: "100% pure raw unprocessed forest honey." },
    { id: uid("p"), seller_id: "s4", name: "Organic Yellow Moong Dal 1kg", category: "Grocery", price: 155, stock: 50, image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500", description: "Cleaned unpolished split yellow moong lentil." },
    { id: uid("p"), seller_id: "s7", name: "Pure Green Cardamom (Elaichi) 100g", category: "Grocery", price: 280, stock: 30, image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500", description: "8mm bold green aromatic cardamom pods." },

    // Electronics & Accessories
    { id: uid("p"), seller_id: "s5", name: "True Wireless Stereo Earbuds", category: "Electronics", price: 1299, stock: 15, image_url: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500", description: "Bluetooth 5.3 earbuds with touch control & 30hr playback." },
    { id: uid("p"), seller_id: "s5", name: "Fast Charge Type-C Cable (1.5m)", category: "Electronics", price: 249, stock: 50, image_url: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500", description: "Braided nylon 65W fast charging cable." },
    { id: uid("p"), seller_id: "s5", name: "10000mAh Power Bank (20W PD)", category: "Electronics", price: 899, stock: 20, image_url: "https://images.unsplash.com/photo-1609592424089-98319f390022?w=500", description: "Dual output compact power bank for mobile & tablets." },
    { id: uid("p"), seller_id: "s5", name: "Wireless Ergonomic Mouse", category: "Electronics", price: 499, stock: 25, image_url: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500", description: "2.4GHz optical wireless mouse with silent clicks." },
    { id: uid("p"), seller_id: "s5", name: "Smart Fitness Tracker Band", category: "Electronics", price: 1499, stock: 12, image_url: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500", description: "Heart rate monitor, step counter & AMOLED touch display." },
    { id: uid("p"), seller_id: "s5", name: "Fast Wireless Charging Pad 15W", category: "Electronics", price: 699, stock: 20, image_url: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500", description: "Universal Qi fast charging pad with LED indicator." },
    { id: uid("p"), seller_id: "s5", name: "Bluetooth Portable Speaker IPX7", category: "Electronics", price: 1199, stock: 15, image_url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500", description: "Compact waterproof speaker with deep bass & 12hr battery." },
    { id: uid("p"), seller_id: "s5", name: "High Speed USB 3.0 Flash Drive 64GB", category: "Electronics", price: 499, stock: 40, image_url: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500", description: "Metal casing shockproof high-speed data transfer drive." },
    { id: uid("p"), seller_id: "s5", name: "Adjustable Ergonomic Aluminum Laptop Stand", category: "Electronics", price: 899, stock: 18, image_url: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500", description: "Foldable heat-dissipating desk riser for laptops up to 17 inch." },

    // Home Cleaning Services
    { 
      id: uid("p"), seller_id: "s11", name: "Full House Deep Cleaning (2-3 BHK)", category: "HomeCleaning", price: 2499, stock: 10, 
      image_url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500", 
      description: "Complete room-by-room deep sanitization, vacuuming, floor scrubbing & dust extraction.",
      is_service: true, duration: "3-4 Hours", rating: 4.9,
      includes: ["Living room & bedroom vacuuming", "Bathroom scrubbing & sanitization", "Balcony & window cleaning", "Hard floor machine scrubbing"]
    },
    { 
      id: uid("p"), seller_id: "s11", name: "Sofa & Upholstery Shampoo Cleaning (5 Seater)", category: "HomeCleaning", price: 1199, stock: 15, 
      image_url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500", 
      description: "Injection-extraction deep foam wash for fabric sofas & cushions to eliminate stains & odors.",
      is_service: true, duration: "1.5-2 Hours", rating: 4.8,
      includes: ["Dust & pet hair removal", "Eco-friendly shampooing", "Stain removal treatment", "Moisture extraction"]
    },
    { 
      id: uid("p"), seller_id: "s11", name: "Bathroom Deep Cleaning & Sanitization (2 Baths)", category: "HomeCleaning", price: 899, stock: 20, 
      image_url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500", 
      description: "Hard water scale removal, tile scrubbing, mirror polishing & germ disinfection.",
      is_service: true, duration: "1.5 Hours", rating: 4.9,
      includes: ["Tile & grout steam scrubbing", "Hard water stain removal", "Toilet & basin sanitization", "Tap & shower chrome polishing"]
    },
    { 
      id: uid("p"), seller_id: "s11", name: "Carpet & Heavy Rug Deep Shampooing", category: "HomeCleaning", price: 699, stock: 15, 
      image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500", 
      description: "High-suction dust extraction, deep fiber shampooing and anti-allergen treatment.",
      is_service: true, duration: "1 Hour", rating: 4.8,
      includes: ["High-suction dust extraction", "Antimicrobial shampooing", "Stain spotter treatment", "Quick-dry moisture vacuuming"]
    },
    { 
      id: uid("p"), seller_id: "s11", name: "Balcony & Exterior Window Pressure Wash", category: "HomeCleaning", price: 599, stock: 20, 
      image_url: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=500", 
      description: "High-pressure water jet washing for balcony tiles, grilles & streak-free window cleaning.",
      is_service: true, duration: "1.5 Hours", rating: 4.7,
      includes: ["High-pressure jet wash", "Streak-free glass cleaning", "Grille & ledge wiping", "Drainage clearing"]
    },
    { 
      id: uid("p"), seller_id: "s11", name: "Full Home Herbal Pest Control", category: "HomeCleaning", price: 1299, stock: 25, 
      image_url: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=500", 
      description: "Odorless herbal gel & spray treatment for cockroaches, ants & bedbugs.",
      is_service: true, duration: "1 Hour", rating: 4.9,
      includes: ["Cockroach gel application", "Ants & silverfish spray", "Odorless herbal formula", "90-Day service warranty"]
    },
    { 
      id: uid("p"), seller_id: "s11", name: "Hardwood & Marble Floor Buffing & Polishing", category: "HomeCleaning", price: 1499, stock: 10, 
      image_url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=500", 
      description: "Heavy single-disc machine scrubbing, shine polisher application & protective coating.",
      is_service: true, duration: "2 Hours", rating: 4.8,
      includes: ["Machine floor scrubbing", "Shine polisher application", "Scuff & mark buffing", "Protective sealant coat"]
    },

    // Kitchen Services
    { 
      id: uid("p"), seller_id: "s12", name: "Kitchen Chimney Deep Cleaning & Degreasing", category: "KitchenServices", price: 799, stock: 15, 
      image_url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500", 
      description: "Filter dismantle, heavy oil degreasing, duct inspection & blower cleaning.",
      is_service: true, duration: "1-1.5 Hours", rating: 4.9,
      includes: ["Baffle/mesh filter degreasing", "Blower fan oil removal", "Outer hood polishing", "Suction efficiency check"]
    },
    { 
      id: uid("p"), seller_id: "s12", name: "Full Kitchen Deep Cleaning & Cabinet Scrubbing", category: "KitchenServices", price: 1599, stock: 10, 
      image_url: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=500", 
      description: "Countertop degreasing, internal/external cabinet scrubbing, sink sanitization & pest spray.",
      is_service: true, duration: "2-3 Hours", rating: 4.8,
      includes: ["Cabinet inner & outer wipe", "Tiles & wall oil degreasing", "Stainless steel sink polishing", "Gas stove burner unclogging"]
    },
    { 
      id: uid("p"), seller_id: "s12", name: "Kitchen Appliance & Microwave Repair / Service", category: "KitchenServices", price: 499, stock: 25, 
      image_url: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500", 
      description: "Expert diagnostic check & servicing for microwaves, food processors & hobs.",
      is_service: true, duration: "45 Mins", rating: 4.7,
      includes: ["Diagnostic inspection", "Burner/wiring cleaning", "Component safety check", "30-Day service warranty"]
    },
    { 
      id: uid("p"), seller_id: "s12", name: "Kitchen Sink & Pipe Drainage Unclogging", category: "KitchenServices", price: 399, stock: 30, 
      image_url: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500", 
      description: "High-pressure pipe jetting, de-sludging & anti-odour trap chemical flushing.",
      is_service: true, duration: "45 Mins", rating: 4.9,
      includes: ["High-pressure pipe jetting", "Trap de-sludging", "Anti-odour chemical flush", "Leak prevention check"]
    },
    { 
      id: uid("p"), seller_id: "s12", name: "Modular Kitchen Hardware & Trolley Alignment", category: "KitchenServices", price: 649, stock: 20, 
      image_url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500", 
      description: "Trolley track alignment, rust removal, oiling & hinge adjustment.",
      is_service: true, duration: "1.5 Hours", rating: 4.8,
      includes: ["Trolley track lubrication", "Hinge adjustment & tightening", "Rust removal & anti-corrosion spray", "Soft-close hinge check"]
    },
    { 
      id: uid("p"), seller_id: "s12", name: "RO Water Purifier Servicing & Filter Change", category: "KitchenServices", price: 599, stock: 20, 
      image_url: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=500", 
      description: "Sediment & carbon filter replacement, TDS water check & membrane flushing.",
      is_service: true, duration: "1 Hour", rating: 4.9,
      includes: ["Sediment & carbon filter replacement", "TDS water check", "UV lamp & membrane inspection", "Sanitization check"]
    },
    { 
      id: uid("p"), seller_id: "s12", name: "Gas Stove & Hob Deep Servicing & Burner Unclogging", category: "KitchenServices", price: 449, stock: 25, 
      image_url: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=500", 
      description: "High-pressure nozzle unclogging, flame calibration & gas pipe safety leak check.",
      is_service: true, duration: "45 Mins", rating: 4.8,
      includes: ["Burner jet unclogging", "Flame calibration & blue flame adjustment", "Gas pipe safety leak check", "Knob lubrication"]
    },
  ];
}

export function defaultSettings() {
  return { deliveryRadiusKm: 8, platformFeePercent: 5 };
}
