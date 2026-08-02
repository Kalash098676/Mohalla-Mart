import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product_id: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  qty: { type: Number, required: true, default: 1 },
  slotData: { type: Object, default: null },
});

const orderSchema = new mongoose.Schema(
  {
    order_id: { type: String, required: true, unique: true },
    user_id: { type: String, required: true },
    seller_id: { type: String, required: true },
    customer_name: { type: String, required: true },
    customer_phone: { type: String, required: true },
    customer_address: { type: String, required: true },
    items: [orderItemSchema],
    item_total: { type: Number, required: true },
    platform_fee: { type: Number, default: 0 },
    delivery_charge: { type: Number, default: 0 },
    grand_total: { type: Number, required: true },
    payment_method: { type: String, default: 'UPI' },
    payment_status: { type: String, default: 'SUCCESS' },
    payment_id: { type: String },
    status: { type: String, enum: ['Placed', 'Confirmed', 'Out for Delivery', 'Delivered', 'Cancelled'], default: 'Placed' },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
