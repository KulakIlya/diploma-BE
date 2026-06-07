import bookingService from '../services/bookingService.js';

class BookingController {
  // GET /api/bookings - Get all bookings (admin only)
  async getAllBookings(req, res, next) {
    try {
      const bookings = await bookingService.getAllBookings();
      res.json(bookings);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/bookings/me - Get current user's bookings
  async getMyBookings(req, res, next) {
    try {
      const guestId = req.user?.id || req.user?.guestId;
      if (!guestId) {
        const error = new Error('Unauthorized');
        error.statusCode = 401;
        throw error;
      }

      const bookings = await bookingService.getGuestBookings(guestId);
      res.json(bookings);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/bookings/booked-dates/:roomId - Get booked dates for a room
  async getBookedDates(req, res, next) {
    try {
      const { roomId } = req.params;
      const result = await bookingService.getBookedDates(roomId);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/bookings/:id - Get booking by ID
  async getBookingById(req, res, next) {
    try {
      const { id } = req.params;
      const booking = await bookingService.getBookingById(id);
      res.json(booking);
    } catch (error) {
      next(error);
    }
  }

  // POST /api/bookings - Create a new booking
  async createBooking(req, res, next) {
    try {
      const guestId = req.user?.id || req.user?.guestId;
      if (!guestId) {
        const error = new Error('Unauthorized');
        error.statusCode = 401;
        throw error;
      }

      const bookingData = {
        ...req.body,
        guest: guestId,
      };

      const booking = await bookingService.createBooking(bookingData);
      res.status(201).json(booking);
    } catch (error) {
      next(error);
    }
  }

  // PATCH /api/bookings/:id - Update booking
  async updateBooking(req, res, next) {
    try {
      const { id } = req.params;
      const booking = await bookingService.updateBooking(id, req.body);
      res.json(booking);
    } catch (error) {
      next(error);
    }
  }

  // DELETE /api/bookings/:id - Delete booking
  async deleteBooking(req, res, next) {
    try {
      const { id } = req.params;
      await bookingService.deleteBooking(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // GET /api/bookings/room/:roomId - Get bookings for a room (admin)
  async getRoomBookings(req, res, next) {
    try {
      const { roomId } = req.params;
      const bookings = await bookingService.getRoomBookings(roomId);
      res.json(bookings);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/bookings/check-availability - Check if dates are available
  async checkAvailability(req, res, next) {
    try {
      const { roomId, startDate, endDate } = req.query;
      const available = await bookingService.checkAvailability(
        roomId,
        startDate,
        endDate,
      );
      res.json({ roomId, startDate, endDate, available });
    } catch (error) {
      next(error);
    }
  }

  // GET /api/bookings/statistics - Get booking statistics (admin)
  async getStatistics(req, res, next) {
    try {
      const stats = await bookingService.getStatistics();
      res.json(stats);
    } catch (error) {
      next(error);
    }
  }
}

export default new BookingController();
