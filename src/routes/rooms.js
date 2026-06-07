import express from 'express';
import roomController from '../controllers/roomController.js';

const router = express.Router();

// GET all rooms (public)
router.get('/', roomController.getAllRooms);

// GET room by ID (public)
router.get('/:id', roomController.getRoomById);

// GET room pricing (public)
router.get('/:id/price', roomController.getRoomPrice);

// POST create room (admin only)
router.post('/', roomController.createRoom);

// PATCH update room (admin only)
router.patch('/:id', roomController.updateRoom);

// DELETE room (admin only)
router.delete('/:id', roomController.deleteRoom);

// GET search rooms (public)
router.get('/search', roomController.searchRooms);

export default router;
