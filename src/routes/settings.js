import express from 'express';
import settingsController from '../controllers/settingsController.js';

const router = express.Router();

// GET booking constraints (public)
router.get('/constraints', settingsController.getBookingConstraints);

// GET pricing settings (public)
router.get('/pricing', settingsController.getPricingSettings);

// GET all settings (public)
router.get('/', settingsController.getSettings);

// GET specific setting (admin only)
router.get('/:key', settingsController.getSetting);

// PATCH update settings (admin only)
router.patch('/', settingsController.updateSettings);

export default router;
