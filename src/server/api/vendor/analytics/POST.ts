import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendorAnalytics } from '@/server/db/schema.js';
import { eq, and } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const { vendorId, type } = req.body; // type: 'view' | 'whatsapp'
    if (!vendorId || !type) return res.status(400).json({ error: 'Missing vendorId or type' });

    const today = new Date().toISOString().slice(0, 10);

    const [existing] = await db
      .select()
      .from(vendorAnalytics)
      .where(and(eq(vendorAnalytics.vendorId, vendorId), eq(vendorAnalytics.date, today)));

    if (existing) {
      if (type === 'view') {
        await db.update(vendorAnalytics)
          .set({ pageViews: sql`${vendorAnalytics.pageViews} + 1` })
          .where(eq(vendorAnalytics.id, existing.id));
      } else {
        await db.update(vendorAnalytics)
          .set({ whatsappTaps: sql`${vendorAnalytics.whatsappTaps} + 1` })
          .where(eq(vendorAnalytics.id, existing.id));
      }
    } else {
      await db.insert(vendorAnalytics).values({
        vendorId,
        date: today,
        pageViews: type === 'view' ? 1 : 0,
        whatsappTaps: type === 'whatsapp' ? 1 : 0,
      });
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
