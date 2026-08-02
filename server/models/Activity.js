import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    activity_id: { type: String, required: true },
    user_id: { type: String, required: true },
    action_type: {
      type: String,
      enum: ['Store Added', 'Store Updated', 'Store Deleted', 'Booking Created', 'Booking Cancelled', 'Order Placed', 'Order Completed'],
      required: true,
    },
    description: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    metadata: { type: Object, default: {} },
  },
  { timestamps: true }
);

export const Activity = mongoose.models.Activity || mongoose.model('Activity', activitySchema);
