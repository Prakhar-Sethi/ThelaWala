import { useState, useEffect } from 'react';

export interface VendorProfile {
  id: string;
  userId: string;
  stallName: string;
  ownerName: string;
  photoUrl: string | null;
  coverPhotoUrl: string | null;
  foodCategory: string;
  specialityDishes: string;
  locationArea: string;
  whatsappNumber: string;
  openingTime: string;
  closingTime: string;
  isOpen: boolean;
  todayMenu: string | null;
  avgOrderValue: number;
  setupComplete: boolean;
  createdAt: string;
  updatedAt: string;
}

export function useVendorProfile() {
  const [profile, setProfile] = useState<VendorProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/vendor/profile');
      if (res.status === 404) { setProfile(null); setLoading(false); return; }
      if (!res.ok) throw new Error('Failed to fetch profile');
      setProfile(await res.json());
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProfile(); }, []);

  const updateProfile = async (data: Partial<VendorProfile>) => {
    const res = await fetch('/api/vendor/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Update failed');
    const updated = await res.json();
    setProfile(updated);
    return updated;
  };

  return { profile, loading, error, refetch: fetchProfile, updateProfile };
}
