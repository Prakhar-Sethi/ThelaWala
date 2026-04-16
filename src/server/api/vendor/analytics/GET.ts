import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendorAnalytics, vendorOrder } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';
import { getAuth } from '@/lib/auth/auth.js';
import { vendor } from '@/server/db/schema.js';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: new Headers(req.headers as Record<string, string>) });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const [v] = await db.select().from(vendor).where(eq(vendor.userId, session.user.id));
    if (!v) return res.status(404).json({ error: 'Vendor not found' });

    const today = new Date().toISOString().slice(0, 10);
    const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
    const monthAgo = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);

    const allAnalytics = await db.select().from(vendorAnalytics).where(eq(vendorAnalytics.vendorId, v.id));

    const todayRow = allAnalytics.find(a => a.date === today);
    const weekRows = allAnalytics.filter(a => a.date >= weekAgo);
    const monthRows = allAnalytics.filter(a => a.date >= monthAgo);

    const sum = (rows: typeof allAnalytics, key: 'pageViews' | 'whatsappTaps') =>
      rows.reduce((s, r) => s + r[key], 0);

    // Orders
    const allOrders = await db.select().from(vendorOrder).where(eq(vendorOrder.vendorId, v.id));
    const weekOrders = allOrders.filter(o => new Date(o.createdAt) >= new Date(weekAgo));
    const monthOrders = allOrders.filter(o => new Date(o.createdAt) >= new Date(monthAgo));

    res.json({
      views: {
        today: todayRow?.pageViews ?? 0,
        week: sum(weekRows, 'pageViews'),
        month: sum(monthRows, 'pageViews'),
      },
      whatsappTaps: {
        today: todayRow?.whatsappTaps ?? 0,
        week: sum(weekRows, 'whatsappTaps'),
        month: sum(monthRows, 'whatsappTaps'),
      },
      orders: {
        week: weekOrders.length,
        month: monthOrders.length,
        estimatedEarnings: monthOrders.length * (v.avgOrderValue || 80),
        recent: allOrders.slice(-10).reverse(),
      },
    });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
