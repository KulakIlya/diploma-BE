import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Cabin from '../src/models/Cabin.js';

dotenv.config();

const cabinsData = [
  {
    name: '001',
    maxCapacity: 2,
    regularPrice: 250,
    discount: 50,
    description:
      'Small luxury cabin in the woodswoodswoodsSmall luxury cabin in the woodswoodswoodsSmall luxury cabin in the woodswoodswoodsSmall luxury cabin in the woodswoodswoodsSmall luxury cabin in the woodswoodswoodsSmall luxury cabin in the woodswoodswoodsSmall luxury cabin in the woodswoodswoodsSmall luxury cabin in the woodswoods',
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
    features: ['WiFi', 'Heating', 'Kitchen', 'Bathroom'],
  },
];

async function seedCabins() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');

    // Clear existing cabins
    await Cabin.deleteMany({});
    console.log('🗑️  Cleared existing cabins');

    // Insert new cabins
    const inserted = await Cabin.insertMany(cabinsData);
    console.log(`✅ Successfully inserted ${inserted.length} cabin(s)`);
    console.log('Inserted cabins:', JSON.stringify(inserted, null, 2));

    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seedCabins();
