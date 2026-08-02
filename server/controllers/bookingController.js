import { Booking } from '../models/Booking.js';
import { logActivity } from '../services/activityLogger.js';

export const memoryBookings = [
  {
    booking_id: 'BKG-10101',
    order_id: 'ord_demo_1',
    user_id: 'usr_demo',
    store_id: 's11',
    service_name: 'Full House Deep Cleaning (2-3 BHK)',
    customer_name: 'Priya Sharma',
    customer_phone: '9876543210',
    customer_address: 'Flat 402, Shipra Riviera, Indirapuram',
    date: 'Tomorrow (Wed, 29 Jul)',
    time_slot: 'Morning (09:00 AM - 12:00 PM)',
    price: 2499,
    status: 'Scheduled',
    notes: 'Please bring extra extension cord',
    payment_status: 'SUCCESS',
    payment_method: 'UPI',
    is_deleted: false,
    createdAt: new Date().toISOString(),
  },
];

export async function createBooking(req, res) {
  const { service_name, store_id, date, time_slot, price, customer_name, customer_phone, customer_address, notes } = req.body;

  if (!service_name || !store_id || !date || !time_slot) {
    return res.status(400).json({ success: false, message: 'Service name, store ID, date, and time slot are required.' });
  }

  const newBooking = {
    booking_id: `BKG-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    order_id: req.body.order_id || null,
    user_id: req.user ? req.user.id : customer_phone || 'usr_demo',
    store_id,
    service_name,
    customer_name: customer_name || 'Customer',
    customer_phone: customer_phone || '9876543210',
    customer_address: customer_address || 'Address',
    date,
    time_slot,
    price: Number(price) || 499,
    status: 'Scheduled',
    notes: notes || '',
    payment_status: req.body.payment_status || 'SUCCESS',
    payment_method: req.body.payment_method || 'UPI',
    is_deleted: false,
    createdAt: new Date().toISOString(),
  };

  memoryBookings.unshift(newBooking);

  try {
    const doc = new Booking(newBooking);
    await doc.save();
  } catch (e) {}

  await logActivity({
    user_id: newBooking.user_id,
    action_type: 'Booking Created',
    description: `Booked service "${newBooking.service_name}" for ${newBooking.date} (${newBooking.time_slot})`,
    metadata: { booking_id: newBooking.booking_id, service: newBooking.service_name },
  });

  return res.status(201).json({ success: true, data: newBooking });
}

export async function getBookings(req, res) {
  let bookings = [];
  try {
    bookings = await Booking.find({ is_deleted: { $ne: true } }).sort({ createdAt: -1 });
  } catch (e) {}

  if (!bookings || bookings.length === 0) {
    bookings = memoryBookings.filter((b) => !b.is_deleted);
  }

  return res.json({ success: true, count: bookings.length, data: bookings });
}

export async function getBookingById(req, res) {
  const { id } = req.params;
  let booking = memoryBookings.find((b) => (b.booking_id === id || b._id === id) && !b.is_deleted);

  if (!booking) {
    try {
      booking = await Booking.findOne({ $or: [{ booking_id: id }, { _id: id }], is_deleted: { $ne: true } });
    } catch (e) {}
  }

  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }

  return res.json({ success: true, data: booking });
}

export async function updateBooking(req, res) {
  const { id } = req.params;
  const index = memoryBookings.findIndex((b) => b.booking_id === id || b._id === id);

  if (index !== -1) {
    const prevStatus = memoryBookings[index].status;
    const updated = { ...memoryBookings[index], ...req.body };
    memoryBookings[index] = updated;

    try {
      await Booking.findOneAndUpdate({ $or: [{ booking_id: id }, { _id: id }] }, updated);
    } catch (e) {}

    if (req.body.status && req.body.status === 'Cancelled' && prevStatus !== 'Cancelled') {
      await logActivity({
        user_id: updated.user_id,
        action_type: 'Booking Cancelled',
        description: `Cancelled booking #${updated.booking_id} for "${updated.service_name}"`,
        metadata: { booking_id: updated.booking_id },
      });
    }

    return res.json({ success: true, data: updated });
  }

  return res.status(404).json({ success: false, message: 'Booking not found' });
}

export async function deleteBooking(req, res) {
  const { id } = req.params;
  const index = memoryBookings.findIndex((b) => b.booking_id === id || b._id === id);

  if (index !== -1) {
    memoryBookings[index].is_deleted = true;
    const b = memoryBookings[index];

    try {
      await Booking.findOneAndUpdate({ $or: [{ booking_id: id }, { _id: id }] }, { is_deleted: true });
    } catch (e) {}

    await logActivity({
      user_id: b.user_id,
      action_type: 'Booking Cancelled',
      description: `Removed booking #${b.booking_id}`,
      metadata: { booking_id: b.booking_id },
    });

    return res.json({ success: true, message: 'Booking cancelled & soft-deleted successfully' });
  }

  return res.status(404).json({ success: false, message: 'Booking not found' });
}
