import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendorReview } from '@/server/db/schema.js';

export default async function handler(req: Request, res: Response) {
  try {
    const { vendorId, reviewerName, rating, comment } = req.body;
    if (!vendorId || !rating) return res.status(400).json({ error: 'Missing fields' });

    await db.insert(vendorReview).values({
      vendorId,
      reviewerName: reviewerName || 'Anonymous',
      rating: Math.min(5, Math.max(1, Number(rating))),
      comment: comment || null,
    });

    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
