import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendor, vendorReview } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const { vendorId } = req.params;
    const [v] = await db.select().from(vendor).where(eq(vendor.id, vendorId));
    if (!v) return res.status(404).json({ error: 'Vendor not found' });

    const reviews = await db.select().from(vendorReview).where(eq(vendorReview.vendorId, vendorId));
    const avgRating = reviews.length
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0;

    res.json({ ...v, reviews, avgRating: Math.round(avgRating * 10) / 10 });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
