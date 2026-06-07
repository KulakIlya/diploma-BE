import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler.js';
import roomsRouter from './routes/rooms.js';
import bookingsRouter from './routes/bookings.js';
import guestsRouter from './routes/guests.js';
import settingsRouter from './routes/settings.js';
import { authenticate } from './middleware/authenticate.js';

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    // origin: process.env.FRONTEND_URL,
    origin: '*', // Allow all origins for development; change in production
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/rooms', roomsRouter);
app.use('/api/bookings', authenticate, bookingsRouter);
app.use('/api/guests', guestsRouter);
app.use('/api/settings', settingsRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend server is running' });
});

// Error handling
app.use(errorHandler);

export default app;
