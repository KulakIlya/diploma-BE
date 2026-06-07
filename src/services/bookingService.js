import bookingRepository from '../repositories/bookingRepository.js';
import logger from '../utils/logger.js';

class BookingService {
  // Get all bookings (admin)
  async getAllBookings(filters = {}) {
    try {
      const bookings = await bookingRepository.findAll(filters);
      logger.info(`Retrieved ${bookings.length} bookings`);
      return bookings;
    } catch (error) {
      logger.error(error, { context: 'BookingService.getAllBookings' });
      throw error;
    }
  }

  // Get booking by ID
  async getBookingById(bookingId) {
    try {
      const booking = await bookingRepository.findById(bookingId);
      if (!booking) {
        const error = new Error('Booking not found');
        error.statusCode = 404;
        throw error;
      }
      return booking;
    } catch (error) {
      logger.error(error, {
        context: 'BookingService.getBookingById',
        bookingId,
      });
      throw error;
    }
  }

  // Get guest's bookings
  async getGuestBookings(guestId) {
    try {
      const bookings = await bookingRepository.findByGuestId(guestId);
      logger.info(`Retrieved ${bookings.length} bookings for guest ${guestId}`);
      return bookings;
    } catch (error) {
      logger.error(error, {
        context: 'BookingService.getGuestBookings',
        guestId,
      });
      throw error;
    }
  }

  // Get room's bookings
  async getRoomBookings(roomId) {
    try {
      const bookings = await bookingRepository.findByRoomId(roomId);
      return bookings;
    } catch (error) {
      logger.error(error, {
        context: 'BookingService.getRoomBookings',
        roomId,
      });
      throw error;
    }
  }

  // Create booking
  async createBooking(bookingData) {
    try {
      // Validate required fields
      const required = [
        'guest',
        'room',
        'startDate',
        'endDate',
        'numNights',
        'numGuests',
        'totalPrice',
      ];
      for (const field of required) {
        if (!bookingData[field]) {
          const error = new Error(`Missing required field: ${field}`);
          error.statusCode = 400;
          throw error;
        }
      }

      // Check for overlapping bookings
      const overlapping = await bookingRepository.findOverlappingBookings(
        bookingData.room,
        new Date(bookingData.startDate),
        new Date(bookingData.endDate),
      );

      if (overlapping.length > 0) {
        const error = new Error('Room is already booked for these dates');
        error.statusCode = 409;
        throw error;
      }

      const booking = await bookingRepository.create(bookingData);
      logger.info('New booking created', {
        bookingId: booking._id,
        guestId: booking.guest,
      });
      return booking;
    } catch (error) {
      logger.error(error, { context: 'BookingService.createBooking' });
      throw error;
    }
  }

  // Update booking
  async updateBooking(bookingId, updateData) {
    try {
      // Validate that updateData exists
      if (
        !updateData ||
        typeof updateData !== 'object' ||
        Object.keys(updateData).length === 0
      ) {
        const error = new Error('No data provided to update');
        error.statusCode = 400;
        throw error;
      }

      // Prevent updating certain fields
      const { _id, guest, room, createdAt, __v, ...safeData } = updateData;

      const booking = await bookingRepository.update(bookingId, safeData);
      if (!booking) {
        const error = new Error('Booking not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info('Booking updated', {
        bookingId,
        updates: Object.keys(safeData),
      });
      return booking;
    } catch (error) {
      logger.error(error, {
        context: 'BookingService.updateBooking',
        bookingId,
      });
      throw error;
    }
  }

  // Delete booking
  async deleteBooking(bookingId) {
    try {
      const booking = await bookingRepository.delete(bookingId);
      if (!booking) {
        const error = new Error('Booking not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info('Booking deleted', { bookingId });
      return booking;
    } catch (error) {
      logger.error(error, {
        context: 'BookingService.deleteBooking',
        bookingId,
      });
      throw error;
    }
  }

  // Get booked dates for a room
  async getBookedDates(roomId) {
    try {
      const bookings = await bookingRepository.getBookedDatesByRoomId(roomId);
      const dates = bookings.flatMap((booking) => {
        const dates = [];
        const current = new Date(booking.startDate);
        while (current <= booking.endDate) {
          dates.push(new Date(current));
          current.setDate(current.getDate() + 1);
        }
        return dates;
      });

      return {
        roomId,
        bookedDates: dates,
        count: dates.length,
      };
    } catch (error) {
      logger.error(error, {
        context: 'BookingService.getBookedDates',
        roomId,
      });
      throw error;
    }
  }

  // Get booking statistics
  async getStatistics(filters = {}) {
    try {
      const stats = await bookingRepository.getStatistics(filters);
      return (
        stats[0] || {
          totalBookings: 0,
          totalRevenue: 0,
          avgPrice: 0,
          paidBookings: 0,
        }
      );
    } catch (error) {
      logger.error(error, { context: 'BookingService.getStatistics' });
      throw error;
    }
  }

  // Check if dates are available
  async checkAvailability(roomId, startDate, endDate) {
    try {
      const overlapping = await bookingRepository.findOverlappingBookings(
        roomId,
        new Date(startDate),
        new Date(endDate),
      );

      return overlapping.length === 0;
    } catch (error) {
      logger.error(error, {
        context: 'BookingService.checkAvailability',
        roomId,
      });
      throw error;
    }
  }
}

export default new BookingService();
