import mongoose from 'mongoose';
import logger from '../utils/logger.js';

const MONGODB_URI = process.env.MONGODB_URI;

export async function initializeDatabase() {
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  try {
    await mongoose.connect(MONGODB_URI);

    logger.info('Connected to MongoDB Atlas successfully');
    console.log('✅ MongoDB Atlas connected');

    return mongoose;
  } catch (error) {
    logger.error(error, { context: 'Database Connection' });
    console.error('❌ Failed to connect to MongoDB Atlas:', error.message);
    process.exit(1);
  }
}

export function getMongooseInstance() {
  return mongoose;
}

// Handle connection events
mongoose.connection.on('disconnected', () => {
  logger.warn('Disconnected from MongoDB Atlas');
});

mongoose.connection.on('error', (error) => {
  logger.error(error, { context: 'MongoDB Connection Error' });
});

export default {
  initializeDatabase,
  getMongooseInstance,
};
