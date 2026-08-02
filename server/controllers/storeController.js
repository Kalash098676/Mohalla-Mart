import { Store } from '../models/Store.js';
import { logActivity } from '../services/activityLogger.js';

// In-memory store repository for resilient fallback & initial seed
export const memoryStores = [
  {
    store_id: 's1',
    user_id: 'usr_demo',
    business_name: 'Sharma Cosmetics Store',
    category: 'Cosmetics',
    locality_id: 'indirapuram',
    address: 'Shop 4, Shipra Mall Road, Indirapuram',
    lat: 28.6509,
    lng: 77.3754,
    delivery_radius_km: 7,
    status: 'approved',
    contact_phone: '9876543210',
    description: 'Premier skincare & beauty essentials store',
    image_url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500',
    is_deleted: false,
    createdAt: new Date().toISOString(),
  },
  {
    store_id: 's2',
    user_id: 'usr_demo',
    business_name: 'City Stationery Hub',
    category: 'Stationery',
    locality_id: 'vaishali',
    address: '12 Mohan Nagar Road, Vaishali',
    lat: 28.647,
    lng: 77.344,
    delivery_radius_km: 7,
    status: 'approved',
    contact_phone: '9876543211',
    description: 'All office and student supplies',
    image_url: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500',
    is_deleted: false,
    createdAt: new Date().toISOString(),
  },
  {
    store_id: 's11',
    user_id: 'usr_demo',
    business_name: 'CleanHome Expert Pros',
    category: 'HomeCleaning',
    locality_id: 'indirapuram',
    address: 'Sector 14 Market, Indirapuram',
    lat: 28.6479,
    lng: 77.3744,
    delivery_radius_km: 10,
    status: 'approved',
    contact_phone: '9876543212',
    description: 'Verified home cleaning & sanitization experts',
    image_url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500',
    is_deleted: false,
    createdAt: new Date().toISOString(),
  },
];

export async function createStore(req, res) {
  const { business_name, category, locality_id, address, delivery_radius_km, contact_phone, description } = req.body;

  if (!business_name) {
    return res.status(400).json({ success: false, message: 'Business name is required' });
  }

  const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.image_url || 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500';

  const newStore = {
    store_id: `s_${Date.now()}`,
    user_id: req.user ? req.user.id : 'usr_demo',
    business_name: business_name.trim(),
    category: category || 'Cosmetics',
    locality_id: locality_id || 'indirapuram',
    address: address || 'Indirapuram Market',
    lat: 28.6469 + (Math.random() - 0.5) * 0.005,
    lng: 77.3724 + (Math.random() - 0.5) * 0.005,
    delivery_radius_km: Number(delivery_radius_km) || 5,
    status: 'approved',
    contact_phone: contact_phone || '',
    description: description || '',
    image_url: imageUrl,
    is_deleted: false,
    createdAt: new Date().toISOString(),
  };

  memoryStores.unshift(newStore);

  try {
    const doc = new Store(newStore);
    await doc.save();
  } catch (e) {}

  // Automatically log activity for Store Added
  await logActivity({
    user_id: newStore.user_id,
    action_type: 'Store Added',
    description: `Added new store "${newStore.business_name}" in category ${newStore.category}`,
    metadata: { store_id: newStore.store_id, name: newStore.business_name },
  });

  return res.status(201).json({ success: true, data: newStore });
}

export async function getStores(req, res) {
  let stores = [];
  try {
    stores = await Store.find({ is_deleted: { $ne: true } }).sort({ createdAt: -1 });
  } catch (e) {}

  if (!stores || stores.length === 0) {
    stores = memoryStores.filter((s) => !s.is_deleted);
  }

  return res.json({ success: true, count: stores.length, data: stores });
}

export async function getStoreById(req, res) {
  const { id } = req.params;
  let store = memoryStores.find((s) => (s.store_id === id || s._id === id) && !s.is_deleted);

  if (!store) {
    try {
      store = await Store.findOne({ $or: [{ store_id: id }, { _id: id }], is_deleted: { $ne: true } });
    } catch (e) {}
  }

  if (!store) {
    return res.status(404).json({ success: false, message: 'Store not found' });
  }

  return res.json({ success: true, data: store });
}

export async function updateStore(req, res) {
  const { id } = req.params;
  const index = memoryStores.findIndex((s) => s.store_id === id || s._id === id);

  if (index !== -1) {
    const s = memoryStores[index];
    const updated = {
      ...s,
      ...req.body,
      image_url: req.file ? `/uploads/${req.file.filename}` : req.body.image_url || s.image_url,
    };
    memoryStores[index] = updated;

    try {
      await Store.findOneAndUpdate({ $or: [{ store_id: id }, { _id: id }] }, updated);
    } catch (e) {}

    await logActivity({
      user_id: updated.user_id,
      action_type: 'Store Updated',
      description: `Updated details for store "${updated.business_name}"`,
      metadata: { store_id: updated.store_id },
    });

    return res.json({ success: true, data: updated });
  }

  return res.status(404).json({ success: false, message: 'Store not found' });
}

export async function deleteStore(req, res) {
  const { id } = req.params;
  const index = memoryStores.findIndex((s) => s.store_id === id || s._id === id);

  if (index !== -1) {
    memoryStores[index].is_deleted = true;
    const store = memoryStores[index];

    try {
      await Store.findOneAndUpdate({ $or: [{ store_id: id }, { _id: id }] }, { is_deleted: true });
    } catch (e) {}

    await logActivity({
      user_id: store.user_id,
      action_type: 'Store Deleted',
      description: `Deleted store "${store.business_name}"`,
      metadata: { store_id: store.store_id },
    });

    return res.json({ success: true, message: 'Store deleted successfully' });
  }

  return res.status(404).json({ success: false, message: 'Store not found' });
}
