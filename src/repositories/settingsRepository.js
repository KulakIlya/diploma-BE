import Settings from '../models/Settings.js';

class SettingsRepository {
  // Find settings (usually only one document)
  async getSettings() {
    let settings = await Settings.findOne({});
    if (!settings) {
      // Create default settings if none exist
      settings = await Settings.create({
        minBookingLength: 3,
        maxBookingLength: 30,
        maxGuestsPerBooking: 10,
        breakfastPrice: 1500,
      });
    }
    return settings;
  }

  // Update settings
  async updateSettings(updateData) {
    const settings = await Settings.findOneAndUpdate({}, updateData, {
      new: true,
      runValidators: true,
      upsert: true,
    });
    return settings;
  }

  // Get specific setting
  async getSetting(key) {
    const settings = await this.getSettings();
    return settings[key];
  }
}

export default new SettingsRepository();
