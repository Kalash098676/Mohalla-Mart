import { memoryStores } from './storeController.js';
import { memoryBookings } from './bookingController.js';
import { memoryOrders } from './orderController.js';
import { memoryActivities } from '../services/activityLogger.js';

export async function getDashboardStats(req, res) {
  const totalStores = memoryStores.filter((s) => !s.is_deleted).length;
  const totalBookings = memoryBookings.filter((b) => !b.is_deleted).length;
  const totalPurchases = memoryOrders.filter((o) => !o.is_deleted).length;

  const totalRevenue = memoryOrders
    .filter((o) => !o.is_deleted)
    .reduce((sum, o) => sum + (o.grand_total || 0), 0);

  const upcomingBookings = memoryBookings
    .filter((b) => !b.is_deleted && (b.status === 'Scheduled' || b.status === 'Confirmed'))
    .slice(0, 5);

  const recentOrders = memoryOrders
    .filter((o) => !o.is_deleted)
    .slice(0, 5);

  const recentActivities = memoryActivities.slice(0, 8);

  return res.json({
    success: true,
    data: {
      stats: {
        totalStores,
        totalBookings,
        totalPurchases,
        totalRevenue,
      },
      upcomingBookings,
      recentOrders,
      recentActivities,
    },
  });
}
