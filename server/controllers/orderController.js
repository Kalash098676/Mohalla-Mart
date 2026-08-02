import { Order } from '../models/Order.js';
import { logActivity } from '../services/activityLogger.js';
import { createBooking } from './bookingController.js';

export const memoryOrders = [
  {
    order_id: 'ord_demo_101',
    user_id: 'usr_demo',
    seller_id: 's1',
    customer_name: 'Priya Sharma',
    customer_phone: '9876543210',
    customer_address: 'Flat 402, Shipra Riviera, Indirapuram',
    items: [
      { product_id: 'p1', name: 'Matte Liquid Lipstick', price: 349, qty: 2 },
      { product_id: 'p2', name: 'Herbal Face Wash 100ml', price: 199, qty: 1 },
    ],
    item_total: 897,
    platform_fee: 45,
    delivery_charge: 30,
    grand_total: 972,
    payment_method: 'UPI',
    payment_status: 'SUCCESS',
    payment_id: 'pay_mh_101',
    status: 'Confirmed',
    is_deleted: false,
    createdAt: new Date().toISOString(),
  },
];

export async function createOrder(req, res) {
  const { customer_name, customer_phone, customer_address, seller_id, items, grand_total, payment_method, payment_status } = req.body;

  if (!customer_name || !customer_phone || !items || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Please provide complete order details.' });
  }

  const newOrder = {
    order_id: `ord_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    user_id: req.user ? req.user.id : customer_phone.trim(),
    seller_id: seller_id || 's1',
    customer_name: customer_name.trim(),
    customer_phone: customer_phone.trim(),
    customer_address: customer_address.trim(),
    items: items || [],
    item_total: req.body.item_total || grand_total || 0,
    platform_fee: req.body.platform_fee || 0,
    delivery_charge: req.body.delivery_charge || 0,
    grand_total: Number(grand_total) || 0,
    payment_method: payment_method || 'UPI',
    payment_status: payment_status || 'SUCCESS',
    payment_id: req.body.payment_id || `pay_${Date.now()}`,
    status: 'Placed',
    is_deleted: false,
    createdAt: new Date().toISOString(),
  };

  memoryOrders.unshift(newOrder);

  try {
    const doc = new Order(newOrder);
    await doc.save();
  } catch (e) {}

  // Log activity for Order Placed
  const itemNames = newOrder.items.map((i) => `${i.name} (${i.qty})`).join(', ');
  await logActivity({
    user_id: newOrder.user_id,
    action_type: 'Order Placed',
    description: `Placed order #${newOrder.order_id.slice(-6).toUpperCase()} for ${itemNames}`,
    metadata: { order_id: newOrder.order_id, total: newOrder.grand_total },
  });

  return res.status(201).json({ success: true, data: newOrder });
}

export async function getOrders(req, res) {
  let orders = [];
  try {
    orders = await Order.find({ is_deleted: { $ne: true } }).sort({ createdAt: -1 });
  } catch (e) {}

  if (!orders || orders.length === 0) {
    orders = memoryOrders.filter((o) => !o.is_deleted);
  }

  return res.json({ success: true, count: orders.length, data: orders });
}

export async function getOrderById(req, res) {
  const { id } = req.params;
  let order = memoryOrders.find((o) => (o.order_id === id || o._id === id) && !o.is_deleted);

  if (!order) {
    try {
      order = await Order.findOne({ $or: [{ order_id: id }, { _id: id }], is_deleted: { $ne: true } });
    } catch (e) {}
  }

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  return res.json({ success: true, data: order });
}

export async function updateOrder(req, res) {
  const { id } = req.params;
  const index = memoryOrders.findIndex((o) => o.order_id === id || o._id === id);

  if (index !== -1) {
    const prevStatus = memoryOrders[index].status;
    const updated = { ...memoryOrders[index], ...req.body };
    memoryOrders[index] = updated;

    try {
      await Order.findOneAndUpdate({ $or: [{ order_id: id }, { _id: id }] }, updated);
    } catch (e) {}

    if (req.body.status && req.body.status === 'Delivered' && prevStatus !== 'Delivered') {
      await logActivity({
        user_id: updated.user_id,
        action_type: 'Order Completed',
        description: `Order #${updated.order_id.slice(-6).toUpperCase()} was marked as Delivered`,
        metadata: { order_id: updated.order_id },
      });
    }

    return res.json({ success: true, data: updated });
  }

  return res.status(404).json({ success: false, message: 'Order not found' });
}

export async function deleteOrder(req, res) {
  const { id } = req.params;
  const index = memoryOrders.findIndex((o) => o.order_id === id || o._id === id);

  if (index !== -1) {
    memoryOrders[index].is_deleted = true;
    try {
      await Order.findOneAndUpdate({ $or: [{ order_id: id }, { _id: id }] }, { is_deleted: true });
    } catch (e) {}

    return res.json({ success: true, message: 'Order soft-deleted successfully' });
  }

  return res.status(404).json({ success: false, message: 'Order not found' });
}
