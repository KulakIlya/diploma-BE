import express from 'express';
import bookingController from '../controllers/bookingController.js';

const router = express.Router();

// GET booked dates for room (must come before /:id routes)
router.get('/booked-dates/:roomId', bookingController.getBookedDates);

// GET check availability
router.get('/check-availability', bookingController.checkAvailability);

// GET statistics (admin)
router.get('/statistics', bookingController.getStatistics);

// GET all bookings (admin)
router.get('/', bookingController.getAllBookings);

// GET current user's bookings
router.get('/me', bookingController.getMyBookings);

// GET booking by ID
router.get('/:id', bookingController.getBookingById);

// GET room bookings (admin)
router.get('/room/:roomId', bookingController.getRoomBookings);

// POST create booking
router.post('/', bookingController.createBooking);

// PATCH update booking
router.patch('/:id', bookingController.updateBooking);

// DELETE cancel booking
router.delete('/:id', bookingController.deleteBooking);

export default router;
