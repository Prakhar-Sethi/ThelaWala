import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendorOrder } from '@/server/db/schema.js';

export default async function handler(req: Request, res: Response) {
  try {
    const { vendorId, customerName, itemOrdered } = req.body;
    if (!vendorId || !itemOrdered) return res.status(400).json({ error: 'Missing fields' });

    await db.insert(vendorOrder).values({
      vendorId,
      customerName: customerName || 'Customer',
      itemOrdered,
    });

    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
