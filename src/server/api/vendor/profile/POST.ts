import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import { vendor } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';
import { getAuth } from '@/lib/auth/auth.js';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: new Headers(req.headers as Record<string, string>) });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const existing = await db.select().from(vendor).where(eq(vendor.userId, session.user.id));
    if (existing.length > 0) return res.status(409).json({ error: 'Vendor profile already exists' });

    const {
      stallName, ownerName, photoUrl, coverPhotoUrl, foodCategory,
      specialityDishes, locationArea, whatsappNumber, openingTime, closingTime,
    } = req.body;

    const id = randomUUID();
    await db.insert(vendor).values({
      id,
      userId: session.user.id,
      stallName,
      ownerName: ownerName || session.user.name,
      photoUrl: photoUrl || null,
      coverPhotoUrl: coverPhotoUrl || null,
      foodCategory,
      specialityDishes,
      locationArea,
      whatsappNumber,
      openingTime,
      closingTime,
      isOpen: false,
      setupComplete: true,
    });

    const [created] = await db.select().from(vendor).where(eq(vendor.id, id));
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}
