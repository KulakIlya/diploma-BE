import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    minBookingLength: {
      type: Number,
      default: 3,
      min: 1,
    },
    maxBookingLength: {
      type: Number,
      default: 30,
      min: 1,
    },
    maxGuestsPerBooking: {
      type: Number,
      default: 10,
      min: 1,
    },
    breakfastPrice: {
      type: Number,
      default: 1500,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Settings', settingsSchema);
