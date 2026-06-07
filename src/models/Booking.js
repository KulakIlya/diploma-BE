import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    guest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Guest',
      required: true,
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    numNights: {
      type: Number,
      required: true,
      min: 1,
    },
    numGuests: {
      type: Number,
      required: true,
      min: 1,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['unconfirmed', 'checked-in', 'checked-out'],
      default: 'unconfirmed',
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    hasBreakfast: {
      type: Boolean,
      default: false,
    },
    extrasPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    observations: {
      type: String,
      maxlength: 1000,
      default: '',
    },
  },
  {
    timestamps: true,
  },
);

// Index for frequent queries
bookingSchema.index({ guest: 1 });
bookingSchema.index({ room: 1 });
bookingSchema.index({ startDate: 1, endDate: 1 });
bookingSchema.index({ status: 1 });

export default mongoose.model('Booking', bookingSchema);
