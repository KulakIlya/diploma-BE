import mongoose from 'mongoose';

const guestSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    nationality: {
      type: String,
      default: null,
    },
    countryFlag: {
      type: String,
      default: null,
    },
    nationalID: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Guest', guestSchema);
