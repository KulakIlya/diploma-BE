import roomService from '../services/roomService.js';

class RoomController {
  // GET /api/rooms - Get all rooms
  async getAllRooms(req, res, next) {
    try {
      const rooms = await roomService.getAllRooms();
      res.json(rooms);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/rooms/:id - Get room by ID
  async getRoomById(req, res, next) {
    try {
      const { id } = req.params;
      const room = await roomService.getRoomById(id);
      res.json(room);
    } catch (error) {
      next(error);
    }
  }

  // GET /api/rooms/:id/price - Get room pricing
  async getRoomPrice(req, res, next) {
    try {
      const { id } = req.params;
      const pricing = await roomService.getRoomPrice(id);
      res.json(pricing);
    } catch (error) {
      next(error);
    }
  }

  // POST /api/rooms - Create a new room (admin only)
  async createRoom(req, res, next) {
    try {
      const room = await roomService.createRoom(req.body);
      res.status(201).json(room);
    } catch (error) {
      next(error);
    }
  }

  // PATCH /api/rooms/:id - Update room (admin only)
  async updateRoom(req, res, next) {
    try {
      const { id } = req.params;
      const room = await roomService.updateRoom(id, req.body);
      res.json(room);
    } catch (error) {
      next(error);
    }
  }

  // DELETE /api/rooms/:id - Delete room (admin only)
  async deleteRoom(req, res, next) {
    try {
      const { id } = req.params;
      await roomService.deleteRoom(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // GET /api/rooms/search?q=query - Search rooms by name
  async searchRooms(req, res, next) {
    try {
      const { q } = req.query;
      const rooms = await roomService.searchRooms(q);
      res.json(rooms);
    } catch (error) {
      next(error);
    }
  }
}

export default new RoomController();
