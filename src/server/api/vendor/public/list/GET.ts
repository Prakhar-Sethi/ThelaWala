import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendor } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';

export default async function handler(_req: Request, res: Response) {
  try {
    const vendors = await db.select().from(vendor).where(eq(vendor.setupComplete, true));
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
