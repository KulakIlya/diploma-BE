import Guest from '../models/Guest.js';

class GuestRepository {
  // Create a new guest
  async create(guestData) {
    const guest = new Guest(guestData);
    return guest.save();
  }

  // Find all guests
  async findAll() {
    return Guest.find({});
  }

  // Find guest by ID
  async findById(id) {
    return Guest.findById(id);
  }

  // Find guest by email
  async findByEmail(email) {
    return Guest.findOne({ email: email.toLowerCase() });
  }

  // Update guest by ID
  async update(id, updateData) {
    return Guest.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  }

  // Delete guest by ID
  async delete(id) {
    return Guest.findByIdAndDelete(id);
  }

  // Check if guest exists by email
  async existsByEmail(email) {
    const guest = await Guest.findOne({ email: email.toLowerCase() });
    return !!guest;
  }

  // Find or create guest
  async findOrCreate(email, fullName) {
    let guest = await this.findByEmail(email);
    if (!guest) {
      guest = await this.create({ email, fullName });
    }
    return guest;
  }

  // Get guest with limited fields
  async findByIdWithLimitedFields(id) {
    return Guest.findById(id, 'email fullName nationality countryFlag');
  }
}

export default new GuestRepository();
