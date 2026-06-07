import express from 'express';
import guestController from '../controllers/guestController.js';

const router = express.Router();

// GET current guest profile (authenticated)
router.get('/profile', guestController.getProfile);

// PATCH update current guest profile (authenticated)
router.patch('/profile', guestController.updateProfile);

// GET all guests (admin only)
router.get('/', guestController.getAllGuests);

// GET guest by ID (admin only)
router.get('/:id', guestController.getGuestById);

// GET guest by email (admin only)
router.get('/email/:email', guestController.getGuestByEmail);

// POST create guest
router.post('/', guestController.createGuest);

// PATCH update guest (admin only)
router.patch('/:id', guestController.updateGuest);

// DELETE guest (admin only)
router.delete('/:id', guestController.deleteGuest);

export default router;
