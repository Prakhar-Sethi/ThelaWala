import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  MapPin, Clock, Star, ChefHat, ArrowLeft,
  Share2, Loader2, Utensils,
} from 'lucide-react';

const C = {
  paper: '#EDE0CC', ink: '#231A10', saffron: '#E65000',
  turmeric: '#F0B020', card: '#F5ECD8', border: '#C8A96E', muted: '#7A5C3A',
};

const WASvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

interface StallData {
  id: string;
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
  avgRating: number;
  reviews: Array<{ id: number; reviewerName: string; rating: number; comment: string | null; createdAt: string }>;
}

// ─── Leave a Review form ───────────────────────────────────────────────────────
function ReviewForm({ vendorId, onSubmit }: { vendorId: string; onSubmit: () => void }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/vendor/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vendorId, reviewerName: name, rating, comment }),
      });
      setDone(true);
      onSubmit();
    } finally {
      setLoading(false);
    }
  };

  if (done) return (
    <div className="p-4 text-center" style={{ background: 'hsl(142 40% 94%)', border: '1.5px solid hsl(142 50% 72%)', borderRadius: '6px' }}>
      <p className="font-bold" style={{ color: 'hsl(142 55% 28%)' }}>Thank you for your review!</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        value={name} onChange={e => setName(e.target.value)}
        placeholder="Your name" required
        className="w-full px-4 py-3 text-sm"
        style={{ background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`, borderRadius: '4px', color: C.ink, outline: 'none' }}
      />
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold" style={{ color: C.ink }}>Rating:</span>
        <div className="flex gap-1">
          {[1,2,3,4,5].map(s => (
            <button key={s} type="button" onClick={() => setRating(s)}>
              <Star size={22} fill={s <= rating ? C.turmeric : 'none'} style={{ color: C.turmeric }} />
            </button>
          ))}
        </div>
      </div>
      <textarea
        value={comment} onChange={e => setComment(e.target.value)}
        placeholder="Tell others what you liked..."
        rows={3}
        className="w-full px-4 py-3 text-sm resize-none"
        style={{ background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`, borderRadius: '4px', color: C.ink, outline: 'none' }}
      />
      <button
        type="submit" disabled={loading || !name}
        className="flex items-center justify-center gap-2 py-3 text-sm font-black"
        style={{ background: loading || !name ? C.muted : C.saffron, color: '#fff', border: `2px solid ${C.ink}`, borderRadius: '4px', boxShadow: `3px 3px 0 ${C.ink}`, fontFamily: 'var(--font-heading)' }}
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : null}
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}

export default function StallPage() {
  const { id } = useParams<{ id: string }>();
  const [stall, setStall] = useState<StallData | null>(null);
  const [loading, setLoading] = useState(true);
  const [waRevealed, setWaRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const fetchStall = async () => {
    try {
      const res = await fetch(`/api/vendor/public/${id}`);
      if (res.ok) setStall(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchStall();
      // Track page view
      fetch('/api/vendor/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vendorId: id, type: 'view' }),
      }).catch(() => {});
    }
  }, [id]);

  const handleWhatsApp = async () => {
    if (!stall) return;
    setWaRevealed(true);
    // Track tap + log order
    await Promise.all([
      fetch('/api/vendor/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vendorId: stall.id, type: 'whatsapp' }),
      }),
      fetch('/api/vendor/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vendorId: stall.id, customerName: 'Customer', itemOrdered: 'Order inquiry via ThelaWala' }),
      }),
    ]).catch(() => {});
  };

  const handleCopy = () => {
    if (!stall) return;
    navigator.clipboard.writeText(stall.whatsappNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: stall?.stallName, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: C.paper }}>
      <Loader2 size={36} className="animate-spin" style={{ color: C.saffron }} />
    </div>
  );

  if (!stall) return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: C.paper }}>
      <ChefHat size={48} style={{ color: C.border }} className="mb-4" />
      <h1 className="text-2xl font-black mb-2" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>Stall not found</h1>
      <Link to="/" className="text-sm underline" style={{ color: C.saffron }}>Back to ThelaWala</Link>
    </div>
  );

  const dishes = stall.specialityDishes.split(',').map(d => d.trim()).filter(Boolean);

  return (
    <div className="min-h-screen" style={{ background: C.paper }}>
      {/* Top bar */}
      <div className="sticky top-0 z-40" style={{ background: C.ink, borderBottom: `3px solid ${C.saffron}` }}>
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft size={18} style={{ color: 'hsl(0 0% 70%)' }} />
            <span className="font-black text-sm" style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
              Thela<span style={{ color: C.saffron }}>Wala</span>
            </span>
          </Link>
          <button onClick={handleShare} className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5" style={{ background: `${C.saffron}20`, color: C.turmeric, border: `1px solid ${C.saffron}40`, borderRadius: '4px' }}>
            <Share2 size={12} /> Share
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto">
        {/* Cover / Hero */}
        <div className="relative h-48 overflow-hidden" style={{ background: `linear-gradient(135deg, hsl(22 60% 35%), hsl(38 70% 45%))` }}>
          {stall.coverPhotoUrl && (
            <img src={stall.coverPhotoUrl} alt={stall.stallName} className="w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {/* Status badge */}
          <div className="absolute top-4 right-4">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5"
              style={{
                background: stall.isOpen ? 'hsl(142 65% 32%)' : 'hsl(0 0% 30%)',
                color: '#fff',
                border: `1.5px solid ${stall.isOpen ? 'hsl(142 65% 22%)' : 'hsl(0 0% 20%)'}`,
                borderRadius: '4px',
                boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
              }}
            >
              {stall.isOpen && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: 'hsl(142 70% 65%)' }} />
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'hsl(142 70% 65%)' }} />
                </span>
              )}
              {stall.isOpen ? 'Open Now' : 'Closed'}
            </span>
          </div>
        </div>

        {/* Main info card */}
        <div className="px-4 -mt-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 mb-4"
            style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '10px', boxShadow: `4px 4px 0 ${C.ink}` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h1 className="text-2xl font-black leading-tight" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
                  {stall.stallName}
                </h1>
                <p className="text-sm mt-0.5" style={{ color: C.muted }}>{stall.foodCategory} · by {stall.ownerName}</p>
              </div>
              {stall.avgRating > 0 && (
                <div className="flex items-center gap-1 px-2.5 py-1.5 flex-shrink-0" style={{ background: C.turmeric, border: `1.5px solid ${C.ink}`, borderRadius: '4px', boxShadow: `2px 2px 0 ${C.ink}` }}>
                  <Star size={14} fill={C.ink} style={{ color: C.ink }} />
                  <span className="text-sm font-black" style={{ color: C.ink }}>{stall.avgRating}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2 mb-4">
              <div className="flex items-center gap-2">
                <MapPin size={14} style={{ color: C.saffron }} />
                <span className="text-sm" style={{ color: C.muted }}>{stall.locationArea}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} style={{ color: C.saffron }} />
                <span className="text-sm" style={{ color: C.muted }}>{stall.openingTime} – {stall.closingTime}</span>
              </div>
            </div>

            {/* WhatsApp CTA */}
            {!waRevealed ? (
              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-4 text-base font-black"
                style={{ background: 'hsl(142 65% 32%)', color: '#fff', border: `2px solid ${C.ink}`, borderRadius: '6px', boxShadow: `3px 3px 0 ${C.ink}`, fontFamily: 'var(--font-heading)' }}
              >
                <WASvg size={20} /> Order on WhatsApp
              </button>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="p-4 text-center" style={{ background: 'hsl(142 40% 94%)', border: '2px solid hsl(142 50% 60%)', borderRadius: '6px', boxShadow: `3px 3px 0 hsl(142 50% 40%)` }}>
                <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(142 45% 35%)' }}>WhatsApp Number</p>
                <p className="text-2xl font-black mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(142 55% 22%)' }}>
                  +{stall.whatsappNumber}
                </p>
                <button
                  onClick={handleCopy}
                  className="text-xs font-bold px-4 py-2"
                  style={{ background: copied ? 'hsl(142 65% 32%)' : C.card, color: copied ? '#fff' : C.ink, border: `1.5px solid ${C.border}`, borderRadius: '4px' }}
                >
                  {copied ? 'Copied!' : 'Copy Number'}
                </button>
                <p className="text-xs mt-2" style={{ color: 'hsl(142 40% 38%)' }}>
                  Save this number and send a WhatsApp message to place your order
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Menu / Dishes */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="p-5 mb-4"
            style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '8px', boxShadow: `3px 3px 0 ${C.ink}18` }}>
            <div className="flex items-center gap-2 mb-4">
              <Utensils size={16} style={{ color: C.saffron }} />
              <h2 className="font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
                {stall.todayMenu ? "Today's Menu" : 'Speciality Dishes'}
              </h2>
            </div>
            {stall.todayMenu ? (
              <p className="text-sm" style={{ color: C.muted }}>{stall.todayMenu}</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {dishes.map((dish, i) => (
                  <span key={i} className="px-3 py-1.5 text-sm font-semibold"
                    style={{ background: C.paper, color: C.ink, border: `1.5px solid ${C.border}`, borderRadius: '3px', boxShadow: `2px 2px 0 ${C.ink}10` }}>
                    {dish}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Reviews */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="p-5 mb-4"
            style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '8px', boxShadow: `3px 3px 0 ${C.ink}18` }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Star size={16} style={{ color: C.saffron }} />
                <h2 className="font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
                  Reviews {stall.reviews.length > 0 && `(${stall.reviews.length})`}
                </h2>
              </div>
              <button
                onClick={() => setShowReviewForm(v => !v)}
                className="text-xs font-bold px-3 py-1.5"
                style={{ background: C.paper, color: C.saffron, border: `1.5px solid ${C.saffron}`, borderRadius: '4px' }}
              >
                + Write a Review
              </button>
            </div>

            {showReviewForm && (
              <div className="mb-4 pb-4" style={{ borderBottom: `1.5px dashed ${C.border}` }}>
                <ReviewForm vendorId={stall.id} onSubmit={() => { setShowReviewForm(false); fetchStall(); }} />
              </div>
            )}

            {stall.reviews.length > 0 ? (
              <div className="flex flex-col gap-3">
                {stall.reviews.slice(0, 5).map(r => (
                  <div key={r.id} className="p-3" style={{ background: C.paper, borderRadius: '4px', border: `1px solid ${C.border}` }}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-bold text-sm" style={{ color: C.ink }}>{r.reviewerName}</p>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => <Star key={s} size={11} fill={s <= r.rating ? C.turmeric : 'none'} style={{ color: C.turmeric }} />)}
                      </div>
                    </div>
                    {r.comment && <p className="text-sm" style={{ color: C.muted }}>{r.comment}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-center py-4" style={{ color: C.muted }}>
                No reviews yet. Be the first to review!
              </p>
            )}
          </motion.div>

          {/* Footer CTA */}
          <div className="pb-8 text-center">
            <p className="text-xs mb-2" style={{ color: C.muted }}>Powered by</p>
            <Link to="/" className="inline-flex items-center gap-1.5">
              <ChefHat size={16} style={{ color: C.saffron }} />
              <span className="font-black text-sm" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
                Thela<span style={{ color: C.saffron }}>Wala</span>
              </span>
            </Link>
            <p className="text-xs mt-1" style={{ color: C.muted }}>List your stall for free</p>
          </div>
        </div>
      </div>
    </div>
  );
}
