import { Activity } from '../models/Activity.js';

// In-memory activity store fallback for instant response and resilience
export const memoryActivities = [];

export async function logActivity({ user_id = 'user_default', action_type, description, metadata = {} }) {
  const activityData = {
    activity_id: `act_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    user_id,
    action_type,
    description,
    timestamp: new Date(),
    metadata,
  };

  memoryActivities.unshift(activityData);

  try {
    const doc = new Activity(activityData);
    await doc.save();
  } catch (err) {
    // If DB is offline, memoryActivities holds the log entry.
  }

  return activityData;
}
