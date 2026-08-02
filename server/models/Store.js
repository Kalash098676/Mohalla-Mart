import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema(
  {
    store_id: { type: String, required: true, unique: true },
    user_id: { type: String, required: true },
    business_name: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    locality_id: { type: String, default: 'indirapuram' },
    address: { type: String, required: true },
    lat: { type: Number, default: 28.6469 },
    lng: { type: Number, default: 77.3724 },
    delivery_radius_km: { type: Number, default: 5 },
    status: { type: String, enum: ['approved', 'pending', 'suspended', 'rejected'], default: 'approved' },
    contact_phone: { type: String },
    description: { type: String },
    image_url: { type: String, default: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500' },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Store = mongoose.models.Store || mongoose.model('Store', storeSchema);
