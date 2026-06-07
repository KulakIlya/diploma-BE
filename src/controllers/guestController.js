import guestService from '../services/guestService.js';

class GuestController {
  // GET /api/guests/profile - Get current guest profile
  async getProfile(req, res, next) {
    try {
      const guestId = req.user?.id || req.user?.guestId; // Support both formats
      if (!guestId) {
        const error = new Error('Unauthorized');
        error.statusCode = 401;
        throw error;
      }

      const guest = await guestService.getGuestById(guestId);
      res.json(guest);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/guests/:id - Get guest by ID (admin only)
  async getGuestById(req, res, next) {
    try {
      const { id } = req.params;
      const guest = await guestService.getGuestById(id);
      res.json(guest);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/guests - Get all guests (admin only)
  async getAllGuests(req, res, next) {
    try {
      const guests = await guestService.getAllGuests();
      res.json(guests);
    } catch (error) {
      next(error);
    }
  }

  // PATCH /api/guests/profile - Update current guest profile
  async updateProfile(req, res, next) {
    try {
      const guestId = req.user?.id || req.user?.guestId;
      if (!guestId) {
        const error = new Error('Unauthorized');
        error.statusCode = 401;
        throw error;
      }

      const guest = await guestService.updateGuestProfile(guestId, req.body);
      res.json(guest);
    } catch (error) {
      next(error);
    }
  }

  // PATCH /api/guests/:id - Update guest (admin only)
  async updateGuest(req, res, next) {
    try {
      const { id } = req.params;
      const guest = await guestService.updateGuestProfile(id, req.body);
      res.json(guest);
    } catch (error) {
      next(error);
    }
  }

  // DELETE /api/guests/:id - Delete guest (admin only)
  async deleteGuest(req, res, next) {
    try {
      const { id } = req.params;
      await guestService.deleteGuest(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // POST /api/guests - Create guest (usually from OAuth)
  async createGuest(req, res, next) {
    try {
      const guest = await guestService.createGuest(req.body);
      res.status(201).json(guest);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/guests/email/:email - Get guest by email (admin only)
  async getGuestByEmail(req, res, next) {
    try {
      const { email } = req.params;
      const guest = await guestService.getGuestByEmail(email);
      res.json(guest);
    } catch (error) {
      next(error);
    }
  }
}

export default new GuestController();
