import guestRepository from '../repositories/guestRepository.js';
import logger from '../utils/logger.js';

class GuestService {
  // Get guest by ID
  async getGuestById(guestId) {
    try {
      const guest = await guestRepository.findById(guestId);
      if (!guest) {
        const error = new Error('Guest not found');
        error.statusCode = 404;
        throw error;
      }
      return guest;
    } catch (error) {
      logger.error(error, { context: 'GuestService.getGuestById', guestId });
      throw error;
    }
  }

  // Get guest by email
  async getGuestByEmail(email) {
    try {
      const guest = await guestRepository.findByEmail(email);
      if (!guest) {
        const error = new Error('Guest not found');
        error.statusCode = 404;
        throw error;
      }
      return guest;
    } catch (error) {
      logger.error(error, { context: 'GuestService.getGuestByEmail', email });
      throw error;
    }
  }

  // Create guest (usually from OAuth login)
  async createGuest(guestData) {
    try {
      // Validate required fields
      if (!guestData.email || !guestData.fullName) {
        const error = new Error('Missing required fields: email, fullName');
        error.statusCode = 400;
        throw error;
      }

      // Check if guest already exists
      const existingGuest = await guestRepository.findByEmail(guestData.email);
      if (existingGuest) {
        logger.info('Guest already exists', { email: guestData.email });
        return existingGuest;
      }

      const guest = await guestRepository.create(guestData);
      logger.info('New guest created', {
        guestId: guest._id,
        email: guest.email,
      });
      return guest;
    } catch (error) {
      logger.error(error, { context: 'GuestService.createGuest' });
      throw error;
    }
  }

  // Update guest profile
  async updateGuestProfile(guestId, updateData) {
    try {
      // Validate that updateData exists
      if (!updateData || typeof updateData !== 'object' || Object.keys(updateData).length === 0) {
        const error = new Error('No data provided to update');
        error.statusCode = 400;
        throw error;
      }

      // Prevent updating certain fields
      const { _id, email, createdAt, __v, ...safeData } = updateData;

      // Validate nationality ID if provided
      if (safeData.nationalID) {
        const nationalIdRegex = /^[a-zA-Z0-9]{6,12}$/;
        if (!nationalIdRegex.test(safeData.nationalID)) {
          const error = new Error(
            'Invalid national ID format. Must be 6-12 alphanumeric characters.',
          );
          error.statusCode = 400;
          throw error;
        }
      }

      const guest = await guestRepository.update(guestId, safeData);
      if (!guest) {
        const error = new Error('Guest not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info('Guest profile updated', {
        guestId,
        updates: Object.keys(safeData),
      });
      return guest;
    } catch (error) {
      logger.error(error, {
        context: 'GuestService.updateGuestProfile',
        guestId,
      });
      throw error;
    }
  }

  // Get all guests (admin only)
  async getAllGuests() {
    try {
      const guests = await guestRepository.findAll();
      logger.info(`Retrieved ${guests.length} guests`);
      return guests;
    } catch (error) {
      logger.error(error, { context: 'GuestService.getAllGuests' });
      throw error;
    }
  }

  // Delete guest (admin only)
  async deleteGuest(guestId) {
    try {
      const guest = await guestRepository.delete(guestId);
      if (!guest) {
        const error = new Error('Guest not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info('Guest deleted', { guestId, email: guest.email });
      return guest;
    } catch (error) {
      logger.error(error, { context: 'GuestService.deleteGuest', guestId });
      throw error;
    }
  }

  // Find or create guest (for OAuth login)
  async findOrCreateGuest(email, fullName) {
    try {
      const guest = await guestRepository.findOrCreate(email, fullName);
      logger.info('Guest found or created', {
        guestId: guest._id,
        email: guest.email,
      });
      return guest;
    } catch (error) {
      logger.error(error, { context: 'GuestService.findOrCreateGuest', email });
      throw error;
    }
  }

  // Check if guest exists by email
  async guestExists(email) {
    try {
      return await guestRepository.existsByEmail(email);
    } catch (error) {
      logger.error(error, { context: 'GuestService.guestExists', email });
      throw error;
    }
  }
}

export default new GuestService();
