import roomRepository from '../repositories/roomRepository.js';
import logger from '../utils/logger.js';

class RoomService {
  // Get all rooms (with limited fields for frontend list view)
  async getAllRooms() {
    try {
      const rooms = await roomRepository.findAllWithLimitedFields();
      logger.info(`Retrieved ${rooms.length} rooms`);
      return rooms;
    } catch (error) {
      logger.error(error, { context: 'RoomService.getAllRooms' });
      throw error;
    }
  }

  // Get room by ID with full details
  async getRoomById(roomId) {
    try {
      const room = await roomRepository.findById(roomId);
      if (!room) {
        const error = new Error('Room not found');
        error.statusCode = 404;
        throw error;
      }
      return room;
    } catch (error) {
      logger.error(error, { context: 'RoomService.getRoomById', roomId });
      throw error;
    }
  }

  // Get room pricing information
  async getRoomPrice(roomId) {
    try {
      const pricing = await roomRepository.getRoomPrice(roomId);
      if (!pricing) {
        const error = new Error('Room not found');
        error.statusCode = 404;
        throw error;
      }
      return {
        regularPrice: pricing.regularPrice,
        discount: pricing.discount,
        finalPrice: pricing.regularPrice - pricing.discount,
      };
    } catch (error) {
      logger.error(error, { context: 'RoomService.getRoomPrice', roomId });
      throw error;
    }
  }

  // Create a new room (admin only)
  async createRoom(roomData) {
    try {
      // Validate required fields
      if (
        !roomData.name ||
        !roomData.maxCapacity ||
        !roomData.regularPrice ||
        !roomData.image
      ) {
        const error = new Error(
          'Missing required fields: name, maxCapacity, regularPrice, image',
        );
        error.statusCode = 400;
        throw error;
      }

      const room = await roomRepository.create(roomData);
      logger.info('New room created', {
        roomId: room._id,
        name: room.name,
      });
      return room;
    } catch (error) {
      logger.error(error, { context: 'RoomService.createRoom' });
      throw error;
    }
  }

  // Update room (admin only)
  async updateRoom(roomId, updateData) {
    try {
      // Validate that updateData exists
      if (
        !updateData ||
        typeof updateData !== 'object' ||
        Object.keys(updateData).length === 0
      ) {
        const error = new Error('No data provided to update');
        error.statusCode = 400;
        throw error;
      }

      // Prevent updating certain fields
      const { _id, createdAt, __v, ...safeData } = updateData;

      const room = await roomRepository.update(roomId, safeData);
      if (!room) {
        const error = new Error('Room not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info('Room updated', { roomId, updates: Object.keys(safeData) });
      return room;
    } catch (error) {
      logger.error(error, { context: 'RoomService.updateRoom', roomId });
      throw error;
    }
  }

  // Delete room (admin only)
  async deleteRoom(roomId) {
    try {
      const room = await roomRepository.delete(roomId);
      if (!room) {
        const error = new Error('Room not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info('Room deleted', { roomId, name: room.name });
      return room;
    } catch (error) {
      logger.error(error, { context: 'RoomService.deleteRoom', roomId });
      throw error;
    }
  }

  // Search rooms by name
  async searchRooms(query) {
    try {
      if (!query || query.trim().length === 0) {
        return [];
      }

      const rooms = await roomRepository.searchByName(query);
      logger.info(`Found ${rooms.length} rooms matching query: ${query}`);
      return rooms;
    } catch (error) {
      logger.error(error, { context: 'RoomService.searchRooms', query });
      throw error;
    }
  }
}
export default new RoomService();
