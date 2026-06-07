import settingsService from '../services/settingsService.js';

class SettingsController {
  // GET /api/settings - Get all settings
  async getSettings(req, res, next) {
    try {
      const settings = await settingsService.getSettings();
      res.json(settings);
    } catch (error) {
      next(error);
    }
  }

  // PATCH /api/settings - Update settings (admin only)
  async updateSettings(req, res, next) {
    try {
      const settings = await settingsService.updateSettings(req.body);
      res.json(settings);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/settings/constraints - Get booking constraints
  async getBookingConstraints(req, res, next) {
    try {
      const constraints = await settingsService.getBookingConstraints();
      res.json(constraints);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/settings/pricing - Get pricing settings
  async getPricingSettings(req, res, next) {
    try {
      const pricing = await settingsService.getPricingSettings();
      res.json(pricing);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/settings/:key - Get specific setting (admin)
  async getSetting(req, res, next) {
    try {
      const { key } = req.params;
      const value = await settingsService.getSetting(key);
      res.json({ key, value });
    } catch (error) {
      next(error);
    }
  }
}

export default new SettingsController();
