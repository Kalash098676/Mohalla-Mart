import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    booking_id: { type: String, required: true, unique: true },
    order_id: { type: String },
    user_id: { type: String, required: true },
    store_id: { type: String, required: true },
    service_name: { type: String, required: true },
    customer_name: { type: String },
    customer_phone: { type: String },
    customer_address: { type: String },
    date: { type: String, required: true },
    time_slot: { type: String, required: true },
    price: { type: Number, required: true },
    status: { type: String, enum: ['Scheduled', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'], default: 'Scheduled' },
    notes: { type: String },
    payment_status: { type: String, default: 'SUCCESS' },
    payment_method: { type: String, default: 'UPI' },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
