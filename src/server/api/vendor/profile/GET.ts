import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendor } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';
import { getAuth } from '@/lib/auth/auth.js';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: new Headers(req.headers as Record<string, string>) });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const [v] = await db.select().from(vendor).where(eq(vendor.userId, session.user.id));
    if (!v) return res.status(404).json({ error: 'No vendor profile found' });

    res.json(v);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
