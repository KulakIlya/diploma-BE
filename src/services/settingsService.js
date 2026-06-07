import settingsRepository from '../repositories/settingsRepository.js';
import logger from '../utils/logger.js';

class SettingsService {
  // Get all settings
  async getSettings() {
    try {
      const settings = await settingsRepository.getSettings();
      logger.info('Settings retrieved');
      return settings;
    } catch (error) {
      logger.error(error, { context: 'SettingsService.getSettings' });
      throw error;
    }
  }

  // Update settings (admin only)
  async updateSettings(updateData) {
    try {
      // Validate that updateData exists
      if (!updateData || typeof updateData !== 'object' || Object.keys(updateData).length === 0) {
        const error = new Error('No data provided to update');
        error.statusCode = 400;
        throw error;
      }

      // Validate numeric values are positive
      const validations = {
        minBookingLength: 'min: 1',
        maxBookingLength: 'min: 1',
        maxGuestsPerBooking: 'min: 1',
        breakfastPrice: 'min: 0',
      };

      for (const [field, rule] of Object.entries(validations)) {
        if (updateData[field] !== undefined) {
          if (rule === 'min: 1' && updateData[field] < 1) {
            const error = new Error(`${field} must be at least 1`);
            error.statusCode = 400;
            throw error;
          }
          if (rule === 'min: 0' && updateData[field] < 0) {
            const error = new Error(`${field} must be at least 0`);
            error.statusCode = 400;
            throw error;
          }
        }
      }

      // Prevent updating certain fields
      const { _id, createdAt, __v, ...safeData } = updateData;

      const settings = await settingsRepository.updateSettings(safeData);
      logger.info('Settings updated', { updates: Object.keys(safeData) });
      return settings;
    } catch (error) {
      logger.error(error, { context: 'SettingsService.updateSettings' });
      throw error;
    }
  }

  // Get specific setting
  async getSetting(key) {
    try {
      const value = await settingsRepository.getSetting(key);
      if (value === undefined) {
        const error = new Error(`Setting '${key}' not found`);
        error.statusCode = 404;
        throw error;
      }
      return value;
    } catch (error) {
      logger.error(error, { context: 'SettingsService.getSetting', key });
      throw error;
    }
  }

  // Get booking constraints
  async getBookingConstraints() {
    try {
      const settings = await this.getSettings();
      return {
        minBookingLength: settings.minBookingLength,
        maxBookingLength: settings.maxBookingLength,
        maxGuestsPerBooking: settings.maxGuestsPerBooking,
      };
    } catch (error) {
      logger.error(error, { context: 'SettingsService.getBookingConstraints' });
      throw error;
    }
  }

  // Get pricing settings
  async getPricingSettings() {
    try {
      const settings = await this.getSettings();
      return {
        breakfastPrice: settings.breakfastPrice,
      };
    } catch (error) {
      logger.error(error, { context: 'SettingsService.getPricingSettings' });
      throw error;
    }
  }
}

export default new SettingsService();
