import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Search,
  MessageCircle,
  Star,
  Clock,
  ChevronRight,
  Bell,
  Store,
  Utensils,
  Smartphone,
  UserPlus,
  ListChecks,
  Compass,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';

// ─── Colour tokens ────────────────────────────────────────────────────────────
const C = {
  paper:    'hsl(36 45% 92%)',
  card:     'hsl(38 50% 89%)',
  cardDark: 'hsl(35 40% 84%)',
  ink:      'hsl(20 30% 12%)',
  saffron:  'hsl(22 100% 45%)',
  turmeric: 'hsl(44 90% 52%)',
  border:   'hsl(30 40% 68%)',
  muted:    'hsl(25 25% 40%)',
  cream:    'hsl(38 80% 92%)',
  dark:     'hsl(20 25% 8%)',
  darkMid:  'hsl(20 25% 14%)',
};

// ─── Vendor Data ──────────────────────────────────────────────────────────────
const vendors = [
  { id: 1, name: 'Ramu Bhaiya Pani Puri',     location: 'Near Connaught Place', status: 'open'   as const, rating: 4.8, reviews: 312, menu: ['Pani Puri', 'Sev Puri', 'Dahi Puri'],       emoji: '🫧', color: C.saffron,  image: '/airo-assets/images/vendors/ramu-pani-puri',     whatsapp: '919999000001', since: '2009' },
  { id: 2, name: 'Sharma Ji Ki Chaat',         location: 'Lajpat Nagar',         status: 'open'   as const, rating: 4.7, reviews: 198, menu: ['Aloo Tikki', 'Papdi Chaat', 'Bhel Puri'],    emoji: '🍛', color: '#C04800',  image: '/airo-assets/images/vendors/sharma-chaat',       whatsapp: '919999000002', since: '2014' },
  { id: 3, name: 'Baba Ka Kulhad Chai',        location: 'Chandni Chowk',        status: 'open'   as const, rating: 4.9, reviews: 541, menu: ['Kulhad Chai', 'Masala Chai', 'Adrak Chai'],  emoji: '🍵', color: '#7A3A10',  image: '/airo-assets/images/vendors/baba-kulhad-chai',   whatsapp: '919999000003', since: '2001' },
  { id: 4, name: 'Munna Bhai Vada Pav',        location: 'Karol Bagh',           status: 'closed' as const, rating: 4.6, reviews: 87,  menu: ['Vada Pav', 'Dabeli', 'Samosa'],             emoji: '🥙', color: '#5A3010',  image: '/airo-assets/images/vendors/munna-vada-pav',     whatsapp: '919999000004', since: '2018' },
  { id: 5, name: 'Dilli 6 Ke Chole Bhature',  location: 'Old Delhi',            status: 'open'   as const, rating: 4.9, reviews: 723, menu: ['Chole Bhature', 'Puri Sabzi', 'Lassi'],      emoji: '🫓', color: '#A03000',  image: '/airo-assets/images/vendors/dilli-chole-bhature',whatsapp: '919999000005', since: '1998' },
  { id: 6, name: 'Meena Didi Ki Momos',        location: 'Saket',                status: 'open'   as const, rating: 4.7, reviews: 265, menu: ['Veg Momos', 'Paneer Momos', 'Soup'],         emoji: '🥟', color: '#6A3000',  image: '/airo-assets/images/vendors/meena-momos',        whatsapp: '919999000006', since: '2016' },
];

const mapPins = [
  { id: 1, x: 28, y: 35, name: 'Ramu Bhaiya Pani Puri',    status: 'open',   emoji: '🫧', color: C.saffron },
  { id: 2, x: 55, y: 55, name: 'Sharma Ji Ki Chaat',        status: 'open',   emoji: '🍛', color: '#C04800' },
  { id: 3, x: 42, y: 22, name: 'Baba Ka Kulhad Chai',       status: 'open',   emoji: '🍵', color: '#7A3A10' },
  { id: 4, x: 70, y: 40, name: 'Munna Bhai Vada Pav',       status: 'closed', emoji: '🥙', color: '#888'    },
  { id: 5, x: 20, y: 65, name: 'Dilli 6 Ke Chole Bhature', status: 'open',   emoji: '🫓', color: '#A03000' },
  { id: 6, x: 78, y: 68, name: 'Meena Didi Ki Momos',       status: 'open',   emoji: '🥟', color: '#6A3000' },
];

const followVendors = [
  { id: 1, name: 'Ramu Bhaiya',  image: '/airo-assets/images/vendors/ramu-pani-puri',     color: C.saffron,  followers: '2.1k', status: 'open'   },
  { id: 2, name: 'Baba Ka Chai', image: '/airo-assets/images/vendors/baba-kulhad-chai',   color: '#7A3A10',  followers: '3.4k', status: 'open'   },
  { id: 3, name: 'Sharma Chaat', image: '/airo-assets/images/vendors/sharma-chaat',       color: '#C04800',  followers: '1.8k', status: 'closed' },
  { id: 4, name: 'Dilli 6',      image: '/airo-assets/images/vendors/dilli-chole-bhature',color: '#A03000',  followers: '5.2k', status: 'open'   },
];

const tickerItems = [
  '🔥 Ramu Bhaiya Pani Puri is Open Now near Connaught Place',
  '📋 Baba Ka Kulhad Chai just updated their menu',
  '⭐ Sharma Ji Ki Chaat - 4.9 stars this week',
  '🟢 Dilli 6 Ke Chole Bhature is Open Now in Old Delhi',
  '🆕 Meena Didi Ki Momos just joined ThelaWala',
];

const testimonials = [
  {
    name: 'Ramu Prasad',
    stall: 'Ramu Bhaiya Pani Puri',
    location: 'Connaught Place, Delhi',
    image: '/airo-assets/images/vendors/ramu-pani-puri',
    color: C.saffron,
    since: 'on ThelaWala since Jan 2024',
    quote: 'Pehle log mujhe dhundh nahi paate the. Ab roz 15-20 naye customers WhatsApp karte hain. Meri kamai do guna ho gayi - aur koi commission nahi!',
    translation: "Before, people couldn't find me. Now 15-20 new customers WhatsApp me every day. My income doubled - and zero commission!",
    income: '2x income',
    orders: '20+ orders/day',
  },
  {
    name: 'Meena Devi',
    stall: 'Meena Didi Ki Momos',
    location: 'Saket, Delhi',
    image: '/airo-assets/images/vendors/meena-momos',
    color: '#6A3000',
    since: 'on ThelaWala since Mar 2024',
    quote: "Maine socha tha yeh sab mere liye nahi hai - main toh bas ek momo wali hoon. Lekin 2 minute mein mera page ban gaya. Ab log mujhe Google pe dhundh ke aate hain!",
    translation: "I thought this wasn't for me - I'm just a momo seller. But my page was ready in 2 minutes. Now people find me on Google!",
    income: 'Rs.8,000 extra/month',
    orders: '35+ orders/day',
  },
  {
    name: 'Suresh Sharma',
    stall: 'Sharma Ji Ki Chaat',
    location: 'Lajpat Nagar, Delhi',
    image: '/airo-assets/images/vendors/sharma-chaat',
    color: '#C04800',
    since: 'on ThelaWala since Feb 2024',
    quote: "Zomato pe register kiya tha - unhone 30% le liya aur phir band kar diya. ThelaWala pe free mein hoon, khud WhatsApp pe order leta hoon. Koi beech wala nahi!",
    translation: "I tried Zomato - they took 30% then shut me down. On ThelaWala I'm free, I take orders on WhatsApp myself. No middleman!",
    income: 'Saved Rs.6,000/month',
    orders: '25+ orders/day',
  },
];

// ─── Illustrated SVG Elements ─────────────────────────────────────────────────

const ChaiGlassSvg = ({ size = 48, color = C.saffron }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8h24l-3 24H15L12 8z" />
    <path d="M9 8h30" />
    <path d="M16 32c0 3 2.5 5 8 5s8-2 8-5" />
    <path d="M36 14c3 0 5 1.5 5 4s-2 4-5 4" />
    <path d="M16 14 Q18 11 21 14 Q24 17 27 14" strokeWidth="1.5" opacity="0.7" />
    <path d="M20 6 Q22 3 24 6" strokeWidth="1.5" opacity="0.5" />
  </svg>
);

const PaniPuriBowlSvg = ({ size = 48, color = C.saffron }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 22 Q8 38 24 38 Q40 38 40 22" />
    <path d="M6 22h36" />
    <circle cx="18" cy="18" r="5" />
    <circle cx="30" cy="16" r="4" />
    <circle cx="24" cy="20" r="3.5" />
    <path d="M18 18 Q20 14 22 18" strokeWidth="1.2" opacity="0.6" />
    <path d="M30 16 Q32 12 34 16" strokeWidth="1.2" opacity="0.6" />
  </svg>
);

const ThelaCartSvg = ({ size = 64, color = C.saffron }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 80 48" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Cart body */}
    <rect x="10" y="12" width="50" height="22" rx="2" />
    {/* Awning */}
    <path d="M8 12 L40 4 L72 12" />
    <path d="M8 12 L14 12 M20 12 L26 12 M32 12 L38 12 M44 12 L50 12 M56 12 L62 12 M68 12 L72 12" strokeWidth="1.2" opacity="0.5" />
    {/* Wheels */}
    <circle cx="22" cy="38" r="6" />
    <circle cx="22" cy="38" r="2" />
    <circle cx="58" cy="38" r="6" />
    <circle cx="58" cy="38" r="2" />
    {/* Handle */}
    <path d="M60 20 L74 14" />
    {/* Items on cart */}
    <circle cx="25" cy="22" r="4" opacity="0.6" />
    <circle cx="38" cy="20" r="5" opacity="0.6" />
    <circle cx="51" cy="22" r="4" opacity="0.6" />
  </svg>
);

// Section divider with illustrated element
function SectionDivider({ element = 'chai' }: { element?: 'chai' | 'puri' | 'cart' }) {
  const icons = {
    chai: <ChaiGlassSvg size={36} color={C.saffron} />,
    puri: <PaniPuriBowlSvg size={36} color={C.saffron} />,
    cart: <ThelaCartSvg size={52} color={C.saffron} />,
  };
  return (
    <div className="flex items-center justify-center gap-4 py-2 overflow-hidden px-4">
      <hr className="divider-hand flex-1" />
      <div style={{ color: C.saffron, opacity: 0.8 }}>{icons[element]}</div>
      <hr className="divider-hand flex-1" />
    </div>
  );
}

// ─── WhatsApp SVG ─────────────────────────────────────────────────────────────
const WASvg = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ─── Status Badge — Open Now is always green ──────────────────────────────────
function StatusBadge({ status }: { status: 'open' | 'closed' }) {
  if (status === 'open') {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5"
        style={{
          background: 'hsl(142 65% 32%)',
          color: '#fff',
          border: '1.5px solid hsl(142 65% 22%)',
          borderRadius: '3px',
          boxShadow: '1.5px 1.5px 0 hsl(142 65% 18%)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        <span className="relative flex h-2 w-2 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: 'hsl(142 70% 65%)' }} />
          <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'hsl(142 70% 65%)' }} />
        </span>
        Open Now
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5"
      style={{
        background: 'hsl(0 0% 88%)',
        color: 'hsl(0 0% 38%)',
        border: '1.5px solid hsl(0 0% 72%)',
        borderRadius: '3px',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <span className="h-2 w-2 rounded-full inline-block flex-shrink-0" style={{ background: 'hsl(0 0% 60%)' }} />
      Closed
    </span>
  );
}

// ─── WhatsApp Reveal ──────────────────────────────────────────────────────────
function WhatsAppReveal({ vendor }: { vendor: (typeof vendors)[0] }) {
  const [revealed, setRevealed] = useState(false);

  if (vendor.status === 'closed') {
    return (
      <div
        className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-bold"
        style={{
          background: 'hsl(0 0% 88%)',
          color: 'hsl(0 0% 50%)',
          border: '1.5px solid hsl(0 0% 75%)',
          borderRadius: '4px',
          fontFamily: 'var(--font-heading)',
        }}
      >
        <span className="h-2 w-2 rounded-full bg-gray-400 inline-block" />
        Currently Closed
      </div>
    );
  }

  return (
    <div className="w-full">
      {!revealed ? (
        <motion.button
          whileHover={{ x: 2, y: 2, boxShadow: '1px 1px 0 hsl(20 30% 12%)' }}
          whileTap={{ x: 3, y: 3, boxShadow: '0 0 0 hsl(20 30% 12%)' }}
          onClick={() => setRevealed(true)}
          className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-bold"
          style={{
            background: 'hsl(142 60% 38%)',
            color: 'white',
            border: `2px solid ${C.ink}`,
            borderRadius: '4px',
            boxShadow: `3px 3px 0 ${C.ink}`,
            fontFamily: 'var(--font-heading)',
          }}
        >
          <WASvg size={15} />
          Show WhatsApp Number
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' as const }}
          className="overflow-hidden"
          style={{ border: `2px solid hsl(142 60% 38%)`, borderRadius: '4px' }}
        >
          <div
            className="flex items-center justify-center gap-2 py-1.5 text-xs font-bold"
            style={{ background: 'hsl(142 60% 38%)', color: 'white', fontFamily: 'var(--font-heading)' }}
          >
            <WASvg size={12} />
            WhatsApp Number
          </div>
          <div className="flex items-center justify-between px-3 py-2.5 gap-2" style={{ background: C.card }}>
            <span className="text-sm font-black tracking-wide select-all" style={{ color: C.ink, fontFamily: 'var(--font-heading)' }}>
              +{vendor.whatsapp}
            </span>
            <button
              onClick={() => navigator.clipboard.writeText(`+${vendor.whatsapp}`)}
              className="text-xs font-semibold px-2.5 py-1 transition-all"
              style={{
                background: 'hsl(142 40% 88%)',
                color: 'hsl(142 60% 25%)',
                border: '1px solid hsl(142 40% 70%)',
                borderRadius: '3px',
              }}
            >
              Copy
            </button>
          </div>
          <p className="text-center text-xs pb-2 pt-1" style={{ color: 'hsl(142 50% 30%)', background: C.card }}>
            Save and message on WhatsApp to order
          </p>
        </motion.div>
      )}
    </div>
  );
}

// ─── Vendor Card — physical menu board pinned to wall ────────────────────────
function VendorCard({ vendor, index }: { vendor: (typeof vendors)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' as const }}
      className="flex flex-col"
      style={{ position: 'relative' }}
    >
      {/* Pin at top */}
      <div className="flex justify-center mb-1 z-10 relative">
        <div
          className="w-4 h-4 rounded-full border-2 shadow-sm"
          style={{ background: C.turmeric, borderColor: C.ink, boxShadow: `0 2px 4px ${C.ink}40` }}
        />
      </div>

      {/* Card body */}
      <div
        className="rounded-sm overflow-hidden flex flex-col flex-1 group"
        style={{
          background: C.card,
          border: `2px solid ${C.saffron}`,
          boxShadow: `4px 4px 0 ${C.ink}22, 0 2px 8px ${C.ink}18`,
        }}
      >
        {/* Full-bleed food image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={vendor.image}
            alt={vendor.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Status badge */}
          <div className="absolute top-3 left-3">
            <StatusBadge status={vendor.status} />
          </div>

          {/* Rating */}
          <div
            className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1"
            style={{
              background: 'hsl(20 30% 12% / 0.75)',
              backdropFilter: 'blur(4px)',
              borderRadius: '3px',
              border: `1px solid ${C.turmeric}60`,
            }}
          >
            <Star size={11} style={{ color: C.turmeric, fill: C.turmeric }} />
            <span className="text-xs font-bold text-white">{vendor.rating}</span>
            <span className="text-xs text-white/60">({vendor.reviews})</span>
          </div>

          {/* Vendor name overlaid */}
          <div className="absolute bottom-3 left-3">
            <h3
              className="text-white font-black text-base leading-tight"
              style={{ fontFamily: 'var(--font-heading)', textShadow: '0 1px 6px rgba(0,0,0,0.7)' }}
            >
              {vendor.name}
            </h3>
          </div>
        </div>

        {/* Card body */}
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center gap-1.5 text-xs mb-3" style={{ color: C.muted }}>
            <MapPin size={11} />
            <span>{vendor.location}</span>
            <span style={{ color: C.border }}>|</span>
            <Clock size={11} />
            <span>Since {vendor.since}</span>
          </div>

          {/* Menu tags — hand-stamp style */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {vendor.menu.map((item) => (
              <span
                key={item}
                className="text-xs px-2 py-0.5 font-semibold"
                style={{
                  background: 'hsl(38 60% 84%)',
                  color: C.ink,
                  border: `1px solid ${C.border}`,
                  borderRadius: '3px',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-auto">
            <WhatsAppReveal vendor={vendor} />
          </div>
        </div>

        {/* Torn paper bottom edge */}
        <div
          className="h-3 w-full"
          style={{
            background: C.card,
            clipPath: 'polygon(0% 0%, 3% 100%, 6% 20%, 9% 90%, 12% 10%, 15% 80%, 18% 30%, 21% 95%, 24% 15%, 27% 85%, 30% 25%, 33% 75%, 36% 5%, 39% 90%, 42% 20%, 45% 70%, 48% 10%, 51% 85%, 54% 30%, 57% 95%, 60% 15%, 63% 80%, 66% 25%, 69% 70%, 72% 5%, 75% 90%, 78% 20%, 81% 75%, 84% 10%, 87% 85%, 90% 30%, 93% 95%, 96% 15%, 100% 60%, 100% 0%)',
            borderTop: `1px dashed ${C.border}`,
          }}
        />
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [liveVendors, setLiveVendors] = useState(vendors);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'open' | string>('all');

  // Fetch real vendors from DB and prepend to hardcoded list
  useEffect(() => {
    fetch('/api/vendor/public/list')
      .then(r => r.ok ? r.json() : [])
      .then((dbVendors: Array<{
        id: string; stallName: string; locationArea: string; isOpen: boolean;
        foodCategory: string; specialityDishes: string; whatsappNumber: string;
        openingTime: string; closingTime: string;
      }>) => {
        if (!dbVendors.length) return;
        const mapped = dbVendors.map(v => ({
          id: v.id as unknown as number,
          name: v.stallName,
          location: v.locationArea,
          status: (v.isOpen ? 'open' : 'closed') as 'open' | 'closed',
          rating: 0,
          reviews: 0,
          menu: v.specialityDishes.split(',').map((s: string) => s.trim()),
          emoji: '🍽️',
          color: '#E65000',
          image: '',
          whatsapp: v.whatsappNumber,
          since: new Date().getFullYear().toString(),
          isLive: true,
          stallId: v.id,
        }));
        setLiveVendors(prev => [...mapped, ...prev]);
      })
      .catch(() => {});
  }, []);

  const foodFilters = ['All', 'Open Now', 'Chaat', 'Chai', 'Momos', 'Vada Pav', 'Chole Bhature'];

  const filteredVendors = liveVendors.filter((v) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      v.name.toLowerCase().includes(q) ||
      v.location.toLowerCase().includes(q) ||
      v.menu.some((m) => m.toLowerCase().includes(q));
    const matchesFilter =
      activeFilter === 'all' ||
      activeFilter === 'All' ||
      (activeFilter === 'Open Now' && v.status === 'open') ||
      v.menu.some((m) => m.toLowerCase().includes(activeFilter.toLowerCase())) ||
      v.name.toLowerCase().includes(activeFilter.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ background: C.paper }}>
      <title>ThelaWala - Every Vendor Deserves To Be Found</title>
      <meta name="description" content="Give India's street food vendors their first digital identity. Free forever. No commission. No app needed." />

      {/* ── TICKER BANNER - hand-painted hoarding ── */}
      <div
        className="overflow-hidden py-3 relative grain"
        style={{
          background: C.ink,
          borderBottom: `3px solid ${C.saffron}`,
        }}
      >
        {/* Hoarding texture lines */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 18px, rgba(255,255,255,0.15) 18px, rgba(255,255,255,0.15) 19px)',
        }} />
        <div className="flex whitespace-nowrap ticker-scroll">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              className="text-sm font-bold mx-8 flex-shrink-0 hoarding-text"
              style={{ color: C.turmeric, textShadow: `1px 1px 0 ${C.ink}` }}
            >
              {item}
              <span className="mx-6 opacity-40" style={{ color: C.saffron }}>*</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── HERO - awning stripes ── */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 grain">
        {/* Diagonal awning stripes */}
        <div className="absolute inset-0 awning-stripes" />
        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-[0.035]" style={{
          backgroundImage: `radial-gradient(circle, ${C.ink} 1.5px, transparent 1.5px)`,
          backgroundSize: '28px 28px',
        }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' as const }}
                className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 mb-5"
                style={{
                  background: C.turmeric,
                  color: C.ink,
                  border: `2px solid ${C.ink}`,
                  borderRadius: '3px',
                  boxShadow: `2px 2px 0 ${C.ink}`,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: C.ink }} />
                A movement for India's street vendors
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5"
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: C.ink,
                  textShadow: `2px 2px 0 ${C.saffron}30`,
                }}
              >
                Every Vendor{' '}
                <span style={{ color: C.saffron }} className="relative inline-block">
                  Deserves
                  <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none">
                    <path d="M0 5 Q25 1 50 4 Q75 7 100 3 Q125 -1 150 4 Q175 7 200 3" stroke={C.saffron} strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  </svg>
                </span>{' '}
                <br />
                To Be{' '}
                <span style={{ color: C.saffron }}>Found.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' as const }}
                className="text-lg mb-8 leading-relaxed max-w-md"
                style={{ color: C.muted }}
              >
                Give India's street food vendors their first digital identity.{' '}
                <span className="font-semibold" style={{ color: C.ink }}>
                  Free forever. No commission. No app needed.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' as const }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <a href="/vendor-signup" className="btn-stamp btn-stamp-primary inline-flex items-center justify-center gap-2 text-sm px-7 py-3.5">
                  Get Your Free Vendor Page
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#discover"
                  className="btn-stamp inline-flex items-center justify-center gap-2 text-sm px-7 py-3.5"
                  style={{ background: C.paper, color: C.ink, borderColor: C.ink, boxShadow: `3px 3px 0 ${C.ink}` }}
                >
                  <Search size={15} />
                  Find Vendors Near Me
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5, ease: 'easeOut' as const }}
                className="flex flex-wrap gap-4 mt-8"
              >
                {['100% Free, Always', 'No Commission', 'WhatsApp Orders'].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} style={{ color: C.saffron }} />
                    <span className="text-xs font-medium" style={{ color: C.muted }}>{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: illustrated map preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' as const }}
              className="relative hidden md:block"
            >
              <div
                className="relative overflow-hidden"
                style={{
                  background: 'hsl(38 45% 82%)',
                  height: '340px',
                  border: `3px solid ${C.ink}`,
                  borderRadius: '6px',
                  boxShadow: `6px 6px 0 ${C.ink}`,
                }}
              >
                {/* Map illustration */}
                <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 400 340">
                  <line x1="0" y1="120" x2="400" y2="120" stroke={C.ink} strokeWidth="8" />
                  <line x1="0" y1="220" x2="400" y2="220" stroke={C.ink} strokeWidth="6" />
                  <line x1="130" y1="0" x2="130" y2="340" stroke={C.ink} strokeWidth="8" />
                  <line x1="280" y1="0" x2="280" y2="340" stroke={C.ink} strokeWidth="6" />
                  <rect x="130" y="120" width="150" height="100" fill={C.border} rx="2" />
                  <rect x="0" y="0" width="130" height="120" fill="hsl(38 40% 78%)" rx="2" />
                  <rect x="280" y="220" width="120" height="120" fill="hsl(38 40% 78%)" rx="2" />
                </svg>
                {mapPins.slice(0, 4).map((pin) => (
                  <div key={pin.id} className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%,-50%)' }}>
                    {pin.status === 'open' && (
                      <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: pin.color, transform: 'scale(2)' }} />
                    )}
                    <div className="relative w-9 h-9 rounded-full flex items-center justify-center text-base border-2 border-white" style={{ background: pin.status === 'open' ? pin.color : '#9CA3AF', boxShadow: `2px 2px 0 ${C.ink}` }}>
                      {pin.emoji}
                    </div>
                  </div>
                ))}
                <div
                  className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1.5"
                  style={{ background: C.paper, border: `1.5px solid ${C.ink}`, borderRadius: '3px', boxShadow: `2px 2px 0 ${C.ink}` }}
                >
                  <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: C.saffron }} />
                  <span className="text-xs font-bold" style={{ color: C.ink, fontFamily: 'var(--font-sans)' }}>Live Map</span>
                </div>
                <div
                  className="absolute bottom-4 right-4 p-3 w-48"
                  style={{ background: C.paper, border: `2px solid ${C.saffron}`, borderRadius: '4px', boxShadow: `3px 3px 0 ${C.ink}` }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">🫧</span>
                    <div>
                      <p className="text-xs font-bold leading-tight" style={{ color: C.ink, fontFamily: 'var(--font-heading)' }}>Ramu Bhaiya Pani Puri</p>
                      <StatusBadge status="open" />
                    </div>
                  </div>
                  <p className="text-xs" style={{ color: C.muted }}>Pani Puri · Sev Puri · Dahi Puri</p>
                </div>
              </div>
              <div
                className="absolute -top-4 -right-4 px-3 py-2"
                style={{ background: C.turmeric, border: `2px solid ${C.ink}`, borderRadius: '4px', boxShadow: `2px 2px 0 ${C.ink}` }}
              >
                <p className="text-xs font-bold" style={{ color: C.ink, fontFamily: 'var(--font-sans)' }}>24 vendors open near you</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="py-4 px-4" style={{ background: C.paper }}>
        <SectionDivider element="cart" />
      </div>

      {/* ── IMPACT STATS ── */}
      <section style={{ background: C.dark }} className="py-16 md:py-20 relative overflow-hidden grain">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: `radial-gradient(circle, ${C.saffron} 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }} />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x max-w-5xl mx-auto" style={{ borderColor: 'hsl(22 100% 45% / 0.15)' }}>
            {[
              { number: '10 Million', label: 'Vendors', sub: 'across India selling street food every single day', color: C.saffron },
              { number: 'Zero', label: 'Digital Presence', sub: 'most have no online identity - invisible to the world', color: C.turmeric },
              { number: 'Until Now.', label: '', sub: 'ThelaWala gives every vendor their first digital home - free, forever', color: 'hsl(22 90% 65%)', cta: true },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' as const }}
                className="px-8 py-12 text-center"
              >
                <p className="text-6xl md:text-7xl font-black mb-2 leading-none hoarding-text" style={{ color: stat.color }}>
                  {stat.number}
                </p>
                {stat.label && (
                  <p className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>{stat.label}</p>
                )}
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(30 15% 45%)' }}>{stat.sub}</p>
                {stat.cta && (
                  <a href="/vendor-signup" className="inline-flex items-center gap-1.5 mt-5 font-bold text-sm hover:gap-3 transition-all" style={{ color: C.saffron }}>
                    Join the movement <ArrowRight size={14} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="py-4 px-4" style={{ background: C.paper }}>
        <SectionDivider element="puri" />
      </div>

      {/* ── BEFORE / AFTER ── */}
      <section className="py-16 md:py-24 relative overflow-hidden grain" style={{ background: C.paper }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2 hoarding-text" style={{ color: C.saffron }}>The Transformation</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              Your Vendor Page, In 2 Minutes
            </h2>
            <p className="mt-3 max-w-lg mx-auto text-sm" style={{ color: C.muted }}>
              From a handwritten board that nobody sees - to a live digital page that thousands find every day.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
            {/* BEFORE */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="overflow-hidden"
              style={{ border: `2px dashed ${C.border}`, borderRadius: '6px', background: 'hsl(38 30% 94%)' }}
            >
              <div className="px-5 py-3 flex items-center gap-2" style={{ background: 'hsl(38 20% 88%)', borderBottom: `1px solid ${C.border}` }}>
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-gray-300" />
                <span className="ml-2 text-xs font-semibold uppercase tracking-wider" style={{ color: C.muted, fontFamily: 'var(--font-sans)' }}>Before ThelaWala</span>
              </div>
              <div className="p-8 flex flex-col items-center justify-center text-center min-h-[320px]">
                <div className="w-48 h-36 rounded-sm flex flex-col items-center justify-center mb-6 shadow-inner relative" style={{ background: 'hsl(40 30% 90%)', border: `3px solid ${C.border}` }}>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gray-400 shadow" />
                  <p className="text-gray-500 text-xs font-medium mb-1" style={{ fontFamily: 'var(--font-sans)' }}>Handwritten Board</p>
                  <p className="text-gray-700 text-sm font-bold leading-tight" style={{ fontFamily: 'var(--font-sans)' }}>
                    "Ramu Bhaiya<br />Pani Puri"
                  </p>
                  <p className="text-gray-400 text-xs mt-2">Rs.10 per plate</p>
                </div>
                <div className="space-y-2 w-full max-w-xs">
                  {["No online presence", "Customers can't find you", "No way to share menu", "Lost when you move spots"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-left">
                      <span className="h-4 w-4 rounded-sm bg-red-100 text-red-500 flex items-center justify-center text-xs flex-shrink-0">x</span>
                      <span className="text-sm text-gray-500">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* AFTER */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' as const }}
              className="overflow-hidden"
              style={{ border: `2.5px solid ${C.saffron}`, borderRadius: '6px', background: C.card, boxShadow: `5px 5px 0 ${C.ink}` }}
            >
              <div className="px-5 py-3 flex items-center gap-2" style={{ background: C.saffron }}>
                <span className="h-3 w-3 rounded-full bg-white/40" />
                <span className="h-3 w-3 rounded-full bg-white/40" />
                <span className="h-3 w-3 rounded-full bg-white/40" />
                <span className="ml-2 text-xs font-bold uppercase tracking-wider text-white hoarding-text">After ThelaWala - Live Page</span>
              </div>
              <div className="p-6">
                <div className="overflow-hidden" style={{ border: `1.5px solid ${C.border}`, borderRadius: '4px' }}>
                  <div className="h-28 relative overflow-hidden" style={{ background: 'hsl(38 40% 78%)' }}>
                    <img src="/airo-assets/images/vendors/ramu-pani-puri" alt="Pani Puri" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="absolute top-2 right-2"><StatusBadge status="open" /></div>
                  </div>
                  <div className="p-4" style={{ background: C.card }}>
                    <h3 className="font-bold text-base mb-0.5" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>Ramu Bhaiya Pani Puri</h3>
                    <div className="flex items-center gap-1 text-xs mb-3" style={{ color: C.muted }}>
                      <MapPin size={10} /><span>Near Connaught Place, Delhi</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {['Pani Puri Rs.20', 'Sev Puri Rs.25', 'Dahi Puri Rs.30'].map((item) => (
                        <span key={item} className="text-xs px-2 py-0.5" style={{ background: 'hsl(38 60% 84%)', color: C.ink, border: `1px solid ${C.border}`, borderRadius: '3px', fontFamily: 'var(--font-sans)' }}>{item}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-white text-xs font-bold px-3 py-2 justify-center" style={{ background: 'hsl(142 60% 38%)', borderRadius: '4px', border: `1.5px solid ${C.ink}` }}>
                      <WASvg size={13} /> Show WhatsApp Number
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {['Found by 1,000s of customers daily', 'Live menu and open/closed status', 'WhatsApp orders, zero commission', 'Share your page link anywhere'].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={14} style={{ color: C.saffron, flexShrink: 0 }} />
                      <span className="text-sm font-medium" style={{ color: C.ink }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <a href="#for-vendors" className="btn-stamp btn-stamp-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Create My Free Vendor Page <ArrowRight size={18} />
            </a>
            <p className="text-xs mt-3" style={{ color: C.muted }}>Takes 2 minutes. No credit card. No app download.</p>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="py-4 px-4" style={{ background: C.paper }}>
        <SectionDivider element="chai" />
      </div>

      {/* ── VENDOR CARDS ── */}
      <section id="discover" className="py-16 md:py-20" style={{ background: C.paper }}>
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: C.saffron }}>Near You</p>
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
                Vendors On ThelaWala
              </h2>
            </div>
            <button className="hidden md:flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all" style={{ color: C.saffron, fontFamily: 'var(--font-heading)' }}>
              View All <ChevronRight size={16} />
            </button>
          </div>

          {/* ── Search + Filter Bar ── */}
          <div
            className="mb-8 p-4 flex flex-col sm:flex-row gap-3"
            style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '6px', boxShadow: `3px 3px 0 ${C.ink}18` }}
          >
            {/* Search input */}
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.muted }} />
              <input
                type="text"
                placeholder="Search by name, area or food..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  paddingLeft: '36px',
                  paddingRight: '12px',
                  paddingTop: '9px',
                  paddingBottom: '9px',
                  fontSize: '14px',
                  background: 'hsl(38 55% 93%)',
                  border: `2px solid ${C.border}`,
                  borderRadius: '4px',
                  color: C.ink,
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: C.muted }}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Filter chips */}
            <div className="flex flex-wrap gap-2 items-center">
              {foodFilters.map((f) => {
                const isActive = activeFilter === f || (f === 'All' && activeFilter === 'all');
                return (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(isActive ? 'all' : f)}
                    className="text-xs font-semibold px-3 py-1.5 transition-all"
                    style={{
                      background: isActive ? C.saffron : 'hsl(38 55% 93%)',
                      color: isActive ? '#fff' : C.ink,
                      border: `1.5px solid ${isActive ? C.ink : C.border}`,
                      borderRadius: '3px',
                      boxShadow: isActive ? `2px 2px 0 ${C.ink}` : 'none',
                      fontFamily: 'var(--font-sans)',
                    }}
                  >
                    {f === 'Open Now' ? (
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full inline-block" style={{ background: isActive ? 'hsl(142 70% 65%)' : 'hsl(142 60% 40%)' }} />
                        {f}
                      </span>
                    ) : f}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results count */}
          {(searchQuery || activeFilter !== 'all') && (
            <p className="text-sm mb-5" style={{ color: C.muted }}>
              {filteredVendors.length === 0
                ? 'No vendors found. Try a different search.'
                : `${filteredVendors.length} vendor${filteredVendors.length !== 1 ? 's' : ''} found`}
            </p>
          )}

          {filteredVendors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVendors.map((vendor, i) => (
                <VendorCard key={vendor.id} vendor={vendor} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16" style={{ border: `2px dashed ${C.border}`, borderRadius: '6px' }}>
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-semibold text-lg mb-1" style={{ color: C.ink, fontFamily: 'var(--font-heading)' }}>No vendors found</p>
              <p className="text-sm" style={{ color: C.muted }}>Try searching for a different area or food type</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}
                className="mt-4 btn-stamp text-sm px-5 py-2"
                style={{ background: C.paper, color: C.ink, borderColor: C.ink, boxShadow: `2px 2px 0 ${C.ink}` }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── MAP SECTION ── */}
      <section className="py-16 md:py-20 grain" style={{ background: 'hsl(35 40% 88%)' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2 hoarding-text" style={{ color: C.saffron }}>Live</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              Vendors On The Map
            </h2>
            <p className="mt-3 max-w-md mx-auto text-sm" style={{ color: C.muted }}>
              See exactly where your favourite thelawallas are right now.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div
              className="relative overflow-hidden w-full"
              style={{ height: '460px', background: 'hsl(38 45% 82%)', border: `3px solid ${C.ink}`, borderRadius: '6px', boxShadow: `6px 6px 0 ${C.ink}` }}
            >
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 460" preserveAspectRatio="xMidYMid slice">
                <rect width="800" height="460" fill="hsl(38 40% 80%)" />
                <rect x="0" y="0" width="220" height="180" fill="hsl(38 35% 76%)" rx="3" />
                <rect x="260" y="0" width="260" height="180" fill="hsl(38 40% 82%)" rx="3" />
                <rect x="560" y="0" width="240" height="180" fill="hsl(38 35% 76%)" rx="3" />
                <rect x="0" y="220" width="180" height="240" fill="hsl(38 40% 82%)" rx="3" />
                <rect x="220" y="220" width="340" height="240" fill="hsl(38 35% 76%)" rx="3" />
                <rect x="600" y="220" width="200" height="240" fill="hsl(38 40% 82%)" rx="3" />
                <rect x="220" y="0" width="40" height="460" fill="hsl(38 30% 70%)" />
                <rect x="560" y="0" width="40" height="460" fill="hsl(38 30% 70%)" />
                <rect x="0" y="180" width="800" height="40" fill="hsl(38 30% 70%)" />
                {[0,80,160,240,320,400].map((y) => <rect key={y} x="235" y={y} width="10" height="30" fill="hsl(38 25% 62%)" opacity="0.6" />)}
                {[0,80,160,240,320,400].map((y) => <rect key={y} x="575" y={y} width="10" height="30" fill="hsl(38 25% 62%)" opacity="0.6" />)}
                {[0,100,200,300,400,500,600,700].map((x) => <rect key={x} x={x} y="195" width="50" height="10" fill="hsl(38 25% 62%)" opacity="0.6" />)}
                <ellipse cx="110" cy="90" rx="60" ry="40" fill="hsl(90 30% 60%)" opacity="0.4" />
                <text x="110" y="95" textAnchor="middle" fontSize="11" fill="hsl(90 40% 30%)" fontFamily="sans-serif">Park</text>
                <text x="390" y="100" textAnchor="middle" fontSize="12" fill={C.muted} fontFamily="sans-serif" fontWeight="bold">Connaught Place</text>
                <text x="680" y="100" textAnchor="middle" fontSize="10" fill={C.muted} fontFamily="sans-serif">Chandni Chowk</text>
                <text x="110" y="330" textAnchor="middle" fontSize="10" fill={C.muted} fontFamily="sans-serif">Lajpat Nagar</text>
                <text x="390" y="330" textAnchor="middle" fontSize="10" fill={C.muted} fontFamily="sans-serif">Karol Bagh</text>
                <text x="680" y="330" textAnchor="middle" fontSize="10" fill={C.muted} fontFamily="sans-serif">Saket</text>
              </svg>

              {mapPins.map((pin) => (
                <div key={pin.id} className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%,-50%)' }}>
                  {pin.status === 'open' && (
                    <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: pin.color, transform: 'scale(2.2)' }} />
                  )}
                  <div
                    className="relative w-10 h-10 rounded-full flex items-center justify-center text-lg cursor-pointer hover:scale-110 transition-transform border-2 border-white"
                    style={{ background: pin.status === 'open' ? pin.color : '#9CA3AF', boxShadow: `2px 2px 0 ${C.ink}` }}
                    title={pin.name}
                  >
                    {pin.emoji}
                  </div>
                </div>
              ))}

              <div
                className="absolute top-3 left-3 flex items-center gap-2 px-3 py-2"
                style={{ background: C.paper, border: `2px solid ${C.ink}`, borderRadius: '4px', boxShadow: `2px 2px 0 ${C.ink}` }}
              >
                <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: C.saffron }} />
                <span className="text-xs font-bold" style={{ color: C.ink, fontFamily: 'var(--font-sans)' }}>
                  {mapPins.filter((p) => p.status === 'open').length} vendors open now
                </span>
              </div>

              <div className="absolute bottom-3 right-3 flex flex-col gap-1.5">
                {[
                  { emoji: '🫧', name: 'Ramu Bhaiya', area: 'Connaught Place' },
                  { emoji: '🍛', name: 'Sharma Ji', area: 'Lajpat Nagar' },
                  { emoji: '🍵', name: 'Baba Ka Chai', area: 'Chandni Chowk' },
                ].map((v) => (
                  <div key={v.name} className="flex items-center gap-2 px-2.5 py-1.5" style={{ background: C.paper, border: `1.5px solid ${C.border}`, borderRadius: '4px', boxShadow: `2px 2px 0 ${C.ink}20` }}>
                    <span className="text-sm">{v.emoji}</span>
                    <div>
                      <p className="text-xs font-bold leading-none" style={{ color: C.ink, fontFamily: 'var(--font-heading)' }}>{v.name}</p>
                      <p className="text-xs" style={{ color: C.muted }}>{v.area}</p>
                    </div>
                    <span className="text-xs font-bold ml-1" style={{ color: C.saffron }}>Open</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-8">
              <a
                href="https://maps.google.com/?q=street+food+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-stamp btn-stamp-primary inline-flex items-center gap-2 text-sm px-8 py-3.5"
              >
                <Compass size={18} />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-16 md:py-24 relative overflow-hidden grain" style={{ background: C.ink }}>
        <div className="absolute inset-0 opacity-[0.07]" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0, rgba(255,255,255,0.1) 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }} />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.cream, textShadow: `2px 2px 0 ${C.saffron}60` }}>
              How ThelaWala Works
            </h2>
            <p className="mt-3 text-base" style={{ color: 'hsl(38 30% 55%)' }}>Simple for everyone - vendors and food lovers alike.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {[
              {
                icon: Store, title: 'For Vendors', color: C.saffron,
                steps: [
                  { step: '01', icon: UserPlus, title: 'Register Free', desc: 'Create your vendor page in minutes - no tech skills needed. 100% free, always.' },
                  { step: '02', icon: ListChecks, title: 'Add Your Menu', desc: "Upload your daily menu, set your location, and mark yourself open when you're ready." },
                  { step: '03', icon: Smartphone, title: 'Get Discovered', desc: 'Thousands of hungry customers in your area will find you on the map and WhatsApp you.' },
                ],
              },
              {
                icon: Utensils, title: 'For Food Lovers', color: C.turmeric,
                steps: [
                  { step: '01', icon: Search, title: 'Search Your Area', desc: 'Enter your neighbourhood or use GPS to find vendors near you right now.' },
                  { step: '02', icon: Store, title: 'Find Open Vendors', desc: "See live status, today's menu, ratings, and exact location on the map." },
                  { step: '03', icon: MessageCircle, title: 'Order on WhatsApp', desc: 'Tap the WhatsApp button to get the number and message the vendor directly.' },
                ],
              },
            ].map((panel) => (
              <div
                key={panel.title}
                className="p-8"
                style={{ background: 'hsl(20 25% 14%)', border: `2px solid ${panel.color}40`, borderRadius: '6px', boxShadow: `4px 4px 0 ${panel.color}30` }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 flex items-center justify-center" style={{ background: `${panel.color}20`, border: `2px solid ${panel.color}60`, borderRadius: '4px' }}>
                    <panel.icon size={20} style={{ color: panel.color }} />
                  </div>
                  <h3 className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.cream }}>{panel.title}</h3>
                </div>
                <div className="space-y-7">
                  {panel.steps.map((item, i) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.12, ease: 'easeOut' as const }}
                      className="flex gap-4 items-start"
                    >
                      <div
                        className="flex-shrink-0 w-10 h-10 flex items-center justify-center font-black text-sm"
                        style={{
                          background: panel.color,
                          color: C.ink,
                          border: `2px solid ${C.ink}`,
                          borderRadius: '4px',
                          boxShadow: `2px 2px 0 ${C.ink}`,
                          fontFamily: 'var(--font-heading)',
                        }}
                      >
                        {item.step}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <item.icon size={14} style={{ color: `${panel.color}90` }} />
                          <h4 className="font-bold text-base" style={{ fontFamily: 'var(--font-heading)', color: C.cream }}>{item.title}</h4>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: 'hsl(38 20% 50%)' }}>{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VENDOR JOIN CTA ── */}
      <section id="for-vendors" className="py-16 md:py-24 relative overflow-hidden grain" style={{ background: C.paper }}>
        <div className="absolute inset-0 awning-stripes opacity-40" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: C.saffron }}>Free Forever</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              List Your Stall - It's Free
            </h2>
            <p className="text-sm mb-8 max-w-md mx-auto" style={{ color: C.muted }}>
              Create your vendor account in 2 minutes. Your stall goes live instantly - no commission, no monthly fees, ever.
            </p>
            <div
              className="p-8 text-center"
              style={{ background: C.card, border: `2.5px solid ${C.saffron}`, borderRadius: '8px', boxShadow: `6px 6px 0 ${C.ink}` }}
            >
              <div className="flex flex-col items-center gap-3 mb-6">
                {['Zero commission - keep 100% of your earnings', '2-minute setup from any phone', 'Customers WhatsApp you directly', 'Your own stall page with reviews'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 size={16} style={{ color: C.saffron, flexShrink: 0 }} />
                    <span className="text-sm" style={{ color: C.muted }}>{item}</span>
                  </div>
                ))}
              </div>
              <a
                href="/vendor-signup"
                className="btn-stamp btn-stamp-primary inline-flex items-center justify-center gap-2 text-lg px-10 py-4 w-full"
              >
                Get My Free Vendor Page <ArrowRight size={20} />
              </a>
              <p className="text-xs mt-4" style={{ color: C.muted }}>
                Already registered?{' '}
                <a href="/dashboard" className="font-bold underline" style={{ color: C.saffron }}>Go to your dashboard</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOLLOW VENDORS ── */}
      <section className="py-16 md:py-20 grain" style={{ background: 'hsl(35 40% 88%)' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2 hoarding-text" style={{ color: C.saffron }}>Follow and Get Notified</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              Never Miss Your Favourite Thela Again
            </h2>
            <p className="mt-3 max-w-md mx-auto text-sm" style={{ color: C.muted }}>
              Follow your favourite vendors and get a WhatsApp ping the moment they open for the day.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-3xl mx-auto">
            {followVendors.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' as const }}
                className="p-4 text-center"
                style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '6px', boxShadow: `3px 3px 0 ${C.ink}18` }}
              >
                <div
                  className="w-16 h-16 mx-auto mb-3 overflow-hidden"
                  style={{ border: `2px solid ${v.color}60`, borderRadius: '6px' }}
                >
                  <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                </div>
                <p className="font-bold text-sm mb-1 leading-tight" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>{v.name}</p>
                <p className="text-xs mb-2" style={{ color: C.muted }}>{v.followers} followers</p>
                <div className="mb-3">
                  <StatusBadge status={v.status as 'open' | 'closed'} />
                </div>
                <button
                  className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold py-2 transition-all btn-stamp"
                  style={{ borderColor: C.saffron, color: C.saffron, background: 'transparent', boxShadow: `2px 2px 0 ${C.saffron}` }}
                >
                  <Bell size={12} />
                  Follow
                </button>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-sm" style={{ color: C.muted }}>
              Get notified via WhatsApp when your favourite vendor opens.{' '}
              <a href="#" className="font-semibold hover:underline" style={{ color: C.saffron }}>Set up alerts</a>
            </p>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="py-4 px-4" style={{ background: C.paper }}>
        <SectionDivider element="puri" />
      </div>

      {/* ── VENDOR SUCCESS STORIES ── */}
      <section className="py-16 md:py-24 relative overflow-hidden grain" style={{ background: C.paper }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2 hoarding-text" style={{ color: C.saffron }}>Real Stories</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              Vendors Whose Lives Changed
            </h2>
            <p className="mt-3 max-w-lg mx-auto text-sm" style={{ color: C.muted }}>
              Hear directly from the thelawallas who went digital - and never looked back.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: 'easeOut' as const }}
                className="flex flex-col"
                style={{ position: 'relative' }}
              >
                {/* Pin */}
                <div className="flex justify-center mb-1 z-10 relative">
                  <div className="w-4 h-4 rounded-full border-2 shadow-sm" style={{ background: C.turmeric, borderColor: C.ink }} />
                </div>
                <div
                  className="flex flex-col flex-1"
                  style={{ background: C.card, border: `2px solid ${t.color}`, borderRadius: '4px', boxShadow: `4px 4px 0 ${C.ink}20` }}
                >
                  {/* Accent bar */}
                  <div className="h-1.5 w-full" style={{ background: t.color }} />

                  <div className="p-6 flex flex-col flex-1">
                    {/* Vendor identity */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-14 h-14 flex-shrink-0 overflow-hidden" style={{ border: `2px solid ${t.color}40`, borderRadius: '4px' }}>
                        <img src={t.image} alt={t.stall} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-black text-base leading-tight" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>{t.name}</p>
                        <p className="text-xs font-medium" style={{ color: t.color }}>{t.stall}</p>
                        <p className="text-xs flex items-center gap-1 mt-0.5" style={{ color: C.muted }}>
                          <MapPin size={9} />{t.location}
                        </p>
                      </div>
                    </div>

                    {/* Quote */}
                    <div className="p-4 mb-3 flex-1 relative" style={{ background: 'hsl(38 40% 93%)', border: `1px solid ${C.border}`, borderRadius: '4px' }}>
                      <span className="absolute -top-3 left-4 text-4xl leading-none" style={{ color: C.saffron, opacity: 0.5, fontFamily: 'Georgia, serif' }}>"</span>
                      <p className="text-sm leading-relaxed font-medium italic pt-2 hoarding-text" style={{ color: C.ink }}>
                        {t.quote}
                      </p>
                      <p className="text-xs mt-2 leading-relaxed pt-2" style={{ color: C.muted, borderTop: `1px solid ${C.border}` }}>
                        {t.translation}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-2 mt-3">
                      {[{ val: t.income, label: 'income' }, { val: t.orders, label: 'orders' }].map((s) => (
                        <div key={s.label} className="flex-1 text-center py-2 px-3" style={{ background: 'hsl(38 55% 86%)', border: `1px solid ${C.border}`, borderRadius: '3px' }}>
                          <p className="text-xs font-black" style={{ color: C.saffron, fontFamily: 'var(--font-heading)' }}>{s.val}</p>
                          <p className="text-xs" style={{ color: C.muted }}>{s.label}</p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-center mt-3 italic hoarding-text" style={{ color: C.muted }}>{t.since}</p>
                  </div>

                  {/* Torn bottom */}
                  <div className="h-3 w-full" style={{
                    background: C.card,
                    clipPath: 'polygon(0% 0%, 3% 100%, 6% 20%, 9% 90%, 12% 10%, 15% 80%, 18% 30%, 21% 95%, 24% 15%, 27% 85%, 30% 25%, 33% 75%, 36% 5%, 39% 90%, 42% 20%, 45% 70%, 48% 10%, 51% 85%, 54% 30%, 57% 95%, 60% 15%, 63% 80%, 66% 25%, 69% 70%, 72% 5%, 75% 90%, 78% 20%, 81% 75%, 84% 10%, 87% 85%, 90% 30%, 93% 95%, 96% 15%, 100% 60%, 100% 0%)',
                    borderTop: `1px dashed ${C.border}`,
                  }} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#for-vendors" className="btn-stamp btn-stamp-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Write Your Own Success Story <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="py-4 px-4" style={{ background: C.paper }}>
        <SectionDivider element="cart" />
      </div>

      {/* ── WHY THELAWALA BEATS DELIVERY APPS ── */}
      <section className="py-16 md:py-24 relative overflow-hidden grain" style={{ background: C.paper }}>
        <div className="absolute inset-0 awning-stripes opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: C.saffron }}>The Real Difference</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              Why ThelaWala Beats Other Delivery Apps
            </h2>
            <p className="mt-3 max-w-md mx-auto text-sm" style={{ color: C.muted }}>
              Other delivery apps were built for restaurants. ThelaWala was built for the streets.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Column headers */}
            <div className="grid grid-cols-3 gap-4 mb-4 px-2">
              <div />
              <div className="text-center">
                <span
                  className="text-sm font-bold px-4 py-1.5 inline-block"
                  style={{
                    background: 'hsl(0 0% 90%)',
                    color: 'hsl(0 0% 35%)',
                    border: '1.5px solid hsl(0 0% 72%)',
                    borderRadius: '3px',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  Other Apps
                </span>
              </div>
              <div className="text-center">
                <span
                  className="text-sm font-black px-4 py-1.5 inline-block"
                  style={{
                    background: C.saffron,
                    color: '#fff',
                    border: `2px solid ${C.ink}`,
                    borderRadius: '3px',
                    boxShadow: `2px 2px 0 ${C.ink}`,
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  ThelaWala
                </span>
              </div>
            </div>

            {[
              { feature: 'Commission', other: '25–30% per order', thela: 'Zero. Always.' },
              { feature: 'Built for', other: 'Restaurants & cloud kitchens', thela: 'Street vendors & thelawallas' },
              { feature: 'Setup', other: 'Needs tech skills + approval', thela: '2 minutes, any phone, instant' },
              { feature: 'Cost', other: 'Monthly fees + commissions', thela: '100% free, forever' },
            ].map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' as const }}
                className="grid grid-cols-3 gap-4 mb-3"
              >
                {/* Feature label */}
                <div
                  className="flex items-center px-4 py-4"
                  style={{ background: C.card, borderRadius: '4px', border: `1.5px solid ${C.border}`, boxShadow: `2px 2px 0 ${C.ink}10` }}
                >
                  <span className="text-sm font-bold" style={{ color: C.ink, fontFamily: 'var(--font-heading)' }}>{row.feature}</span>
                </div>
                {/* Other apps */}
                <div
                  className="flex items-center px-4 py-4"
                  style={{ background: 'hsl(0 0% 96%)', borderRadius: '4px', border: '1.5px solid hsl(0 0% 82%)' }}
                >
                  <div className="flex items-start gap-2">
                    <X size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#ef4444' }} />
                    <span className="text-sm" style={{ color: 'hsl(0 0% 40%)' }}>{row.other}</span>
                  </div>
                </div>
                {/* ThelaWala */}
                <div
                  className="flex items-center px-4 py-4"
                  style={{ background: 'hsl(142 40% 94%)', borderRadius: '4px', border: '1.5px solid hsl(142 50% 72%)', boxShadow: `2px 2px 0 hsl(142 50% 60% / 0.3)` }}
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5" style={{ color: 'hsl(142 65% 32%)' }} />
                    <span className="text-sm font-semibold" style={{ color: 'hsl(142 55% 22%)' }}>{row.thela}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="/vendor-signup" className="btn-stamp btn-stamp-primary inline-flex items-center gap-2 text-base px-8 py-4">
              Join the Movement - It's Free <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
