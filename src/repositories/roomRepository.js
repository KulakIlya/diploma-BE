import Room from '../models/Room.js';

class RoomRepository {
  // Create a new room
  async create(roomData) {
    const room = new Room(roomData);
    return room.save();
  }

  // Find all rooms
  async findAll() {
    return Room.find({});
  }

  // Find room by ID
  async findById(id) {
    return Room.findById(id);
  }

  // Update room by ID
  async update(id, updateData) {
    return Room.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  }

  // Delete room by ID
  async delete(id) {
    return Room.findByIdAndDelete(id);
  }

  // Find room with limited fields (for list view)
  async findAllWithLimitedFields() {
    return Room.find({}, 'name maxCapacity regularPrice discount image');
  }

  // Get room pricing info
  async getRoomPrice(id) {
    return Room.findById(id, 'regularPrice discount');
  }

  // Search rooms by name
  async searchByName(name) {
    return Room.find({ name: { $regex: name, $options: 'i' } });
  }
}

export default new RoomRepository();
