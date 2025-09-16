import type { NextApiRequest, NextApiResponse } from 'next';
import { getRideById, updateRide } from '@/lib/firestore';

/**
 * API handler for operations on a single ride document. Supports
 * GET to fetch a ride by ID and PUT to update status/driver.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid id' });
  }
  const method = req.method?.toUpperCase();
  if (method === 'GET') {
    try {
      const ride = await getRideById(id);
      if (!ride) return res.status(404).json({ error: 'Ride not found' });
      return res.status(200).json({ ride });
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch ride' });
    }
  } else if (method === 'PUT') {
    const updates = req.body;
    try {
      const updated = await updateRide(id, updates);
      return res.status(200).json({ ride: updated });
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to update ride' });
    }
  }
  res.setHeader('Allow', ['GET', 'PUT']);
  return res.status(405).json({ error: `Method ${method} not allowed` });
}