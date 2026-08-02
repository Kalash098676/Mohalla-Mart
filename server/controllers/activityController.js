import { Activity } from '../models/Activity.js';
import { memoryActivities } from '../services/activityLogger.js';

export async function getActivities(req, res) {
  let activities = [];

  try {
    activities = await Activity.find().sort({ timestamp: -1 }).limit(100);
  } catch (e) {}

  if (!activities || activities.length === 0) {
    activities = [...memoryActivities];
  }

  // If memory and db are both empty, add seed activities for initial rendering
  if (activities.length === 0) {
    activities = [
      {
        activity_id: 'act_seed_1',
        user_id: 'usr_demo',
        action_type: 'Store Added',
        description: 'Added new store "Sharma Cosmetics Store" in category Cosmetics',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        activity_id: 'act_seed_2',
        user_id: 'usr_demo',
        action_type: 'Booking Created',
        description: 'Booked service "Full House Deep Cleaning (2-3 BHK)" for Tomorrow (Wed, 29 Jul)',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
      },
      {
        activity_id: 'act_seed_3',
        user_id: 'usr_demo',
        action_type: 'Order Placed',
        description: 'Placed order #DEMO101 for Matte Liquid Lipstick (2), Herbal Face Wash (1)',
        timestamp: new Date().toISOString(),
      },
    ];
  }

  return res.json({ success: true, count: activities.length, data: activities });
}
