import Booking from '../models/Booking.js';

class BookingRepository {
  // Create a new booking
  async create(bookingData) {
    const booking = new Booking(bookingData);
    return booking.save();
  }

  // Find all bookings
  async findAll(filters = {}) {
    return Booking.find(filters)
      .populate('guest', 'email fullName')
      .populate('room', 'name image maxCapacity')
      .sort({ createdAt: -1 });
  }

  // Find booking by ID
  async findById(id) {
    return Booking.findById(id).populate('guest').populate('room');
  }

  // Find bookings by guest ID
  async findByGuestId(guestId) {
    return Booking.find({ guest: guestId })
      .populate('room', 'name image maxCapacity regularPrice discount')
      .sort({ startDate: -1 });
  }

  // Find bookings by room ID
  async findByRoomId(roomId) {
    return Booking.find({ room: roomId })
      .populate('guest', 'email fullName')
      .sort({ startDate: 1 });
  }

  // Update booking by ID
  async update(id, updateData) {
    return Booking.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    })
      .populate('guest')
      .populate('room');
  }

  // Delete booking by ID
  async delete(id) {
    return Booking.findByIdAndDelete(id);
  }

  // Find booked dates for a room
  async getBookedDatesByRoomId(roomId, startDate = new Date()) {
    return Booking.find({
      room: roomId,
      $or: [
        { endDate: { $gte: startDate } },
        { status: { $in: ['checked-in', 'checked-out'] } },
      ],
    }).select('startDate endDate');
  }

  // Find overlapping bookings
  async findOverlappingBookings(
    roomId,
    startDate,
    endDate,
    excludeBookingId = null,
  ) {
    const query = {
      room: roomId,
      startDate: { $lt: endDate },
      endDate: { $gt: startDate },
      status: { $ne: 'cancelled' },
    };

    if (excludeBookingId) {
      query._id = { $ne: excludeBookingId };
    }

    return Booking.find(query);
  }

  // Get booking statistics
  async getStatistics(filters = {}) {
    return Booking.aggregate([
      { $match: filters },
      {
        $group: {
          _id: null,
          totalBookings: { $sum: 1 },
          totalRevenue: { $sum: '$totalPrice' },
          avgPrice: { $avg: '$totalPrice' },
          paidBookings: { $sum: { $cond: ['$isPaid', 1, 0] } },
        },
      },
    ]);
  }
}

export default new BookingRepository();
