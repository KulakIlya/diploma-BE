import cabinService from '../services/cabinService.js';

class CabinController {
  // GET /api/rooms - Get all cabins
  async getAllCabins(req, res, next) {
    try {
      const cabins = await cabinService.getAllCabins();
      res.json(cabins);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/rooms/:id - Get cabin by ID
  async getCabinById(req, res, next) {
    try {
      const { id } = req.params;
      const cabin = await cabinService.getCabinById(id);
      res.json(cabin);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/rooms/:id/price - Get cabin pricing
  async getCabinPrice(req, res, next) {
    try {
      const { id } = req.params;
      const pricing = await cabinService.getCabinPrice(id);
      res.json(pricing);
    } catch (error) {
      next(error);
    }
  }

  // POST /api/rooms - Create a new cabin (admin only)
  async createCabin(req, res, next) {
    try {
      const cabin = await cabinService.createCabin(req.body);
      res.status(201).json(cabin);
    } catch (error) {
      next(error);
    }
  }

  // PATCH /api/rooms/:id - Update cabin (admin only)
  async updateCabin(req, res, next) {
    try {
      const { id } = req.params;
      const cabin = await cabinService.updateCabin(id, req.body);
      res.json(cabin);
    } catch (error) {
      next(error);
    }
  }

  // DELETE /api/rooms/:id - Delete cabin (admin only)
  async deleteCabin(req, res, next) {
    try {
      const { id } = req.params;
      await cabinService.deleteCabin(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // GET /api/rooms/search?q=query - Search cabins by name
  async searchCabins(req, res, next) {
    try {
      const { q } = req.query;
      const cabins = await cabinService.searchCabins(q);
      res.json(cabins);
    } catch (error) {
      next(error);
    }
  }
}

export default new CabinController();
