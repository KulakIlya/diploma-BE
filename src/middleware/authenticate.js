import { OAuth2Client } from 'google-auth-library';
import guestRepository from '../repositories/guestRepository.js';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function verifyGoogleToken(idToken) {
  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();

  return payload; // user info: email, sub, name, etc.
}
export async function authenticate(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    const decoded = await verifyGoogleToken(token);

    const user = await guestRepository.findByEmail(decoded.email);

    req.user = { ...user, id: user._id.toString() };

    next();
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
}
