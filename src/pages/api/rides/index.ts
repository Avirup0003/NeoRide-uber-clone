import type { NextApiRequest, NextApiResponse } from 'next';
import {
  createRide,
  getRidesForUser,
  getPendingRides,
  getRidesForDriver,
  RideDoc
} from '@/lib/firestore';

/**
 * API handler for ride creation and listing. Supports GET and POST
 * methods. GET returns rides based on query parameters:
 * - pending=true returns pending rides.
 * - userId returns rides for a specific user.
 * - driverId returns rides for a specific driver.
 * POST creates a new ride with the given userId, origin, destination
 * and type.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const method = req.method?.toUpperCase();
  if (method === 'GET') {
    const { pending, userId, driverId } = req.query;
    try {
      if (pending === 'true') {
        const rides = await getPendingRides();
        return res.status(200).json({ rides });
      }
      if (typeof userId === 'string') {
        const rides = await getRidesForUser(userId);
        return res.status(200).json({ rides });
      }
      if (typeof driverId === 'string') {
        const rides = await getRidesForDriver(driverId);
        return res.status(200).json({ rides });
      }
      return res.status(400).json({ error: 'Missing query parameters' });
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch rides' });
    }
  } else if (method === 'POST') {
    const { userId, origin, destination, type } = req.body;
    if (!userId || !origin || !destination || !type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
      const ride = await createRide({ userId, origin, destination, type });
      return res.status(201).json({ ride });
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to create ride' });
    }
  }
  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ error: `Method ${method} not allowed` });
}