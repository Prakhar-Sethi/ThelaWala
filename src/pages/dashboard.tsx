import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useSession, signOut } from '@/lib/auth/auth-client';
import { useVendorProfile } from '@/lib/useVendorProfile';
import {
  Store, ToggleLeft, ToggleRight, MessageCircle, TrendingUp,
  Star, BarChart2, Eye, Phone, Edit3, LogOut, ChefHat,
  Clock, MapPin, Loader2, CheckCircle, ExternalLink, Bell,
  IndianRupee, Users, Utensils, X, Save,
} from 'lucide-react';

const C = {
  paper: '#EDE0CC', ink: '#231A10', saffron: '#E65000',
  turmeric: '#F0B020', card: '#F5ECD8', border: '#C8A96E',
  muted: '#7A5C3A', dark: '#1A1208', green: 'hsl(142 65% 32%)',
};

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, sub, accent = false }: {
  icon: React.ReactNode; label: string; value: string | number; sub?: string; accent?: boolean;
}) {
  return (
    <div
      className="p-4 flex flex-col gap-1"
      style={{
        background: accent ? C.saffron : C.card,
        border: `2px solid ${accent ? C.ink : C.border}`,
        borderRadius: '6px',
        boxShadow: `3px 3px 0 ${C.ink}`,
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span style={{ color: accent ? '#fff' : C.saffron }}>{icon}</span>
        <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: accent ? 'rgba(255,255,255,0.8)' : C.muted }}>
          {label}
        </span>
      </div>
      <p className="text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: accent ? '#fff' : C.ink }}>
        {value}
      </p>
      {sub && <p className="text-xs" style={{ color: accent ? 'rgba(255,255,255,0.7)' : C.muted }}>{sub}</p>}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ icon, title, sub }: { icon: React.ReactNode; title: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${C.saffron}18`, border: `1.5px solid ${C.saffron}40`, borderRadius: '6px' }}>
        <span style={{ color: C.saffron }}>{icon}</span>
      </div>
      <div>
        <h2 className="text-base font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>{title}</h2>
        {sub && <p className="text-xs" style={{ color: C.muted }}>{sub}</p>}
      </div>
    </div>
  );
}

// ─── Edit Profile Modal ───────────────────────────────────────────────────────
function EditProfileModal({ profile, onClose, onSave }: {
  profile: NonNullable<ReturnType<typeof useVendorProfile>['profile']>;
  onClose: () => void;
  onSave: (data: Record<string, unknown>) => Promise<void>;
}) {
  const [form, setForm] = useState({
    stallName: profile.stallName,
    locationArea: profile.locationArea,
    whatsappNumber: profile.whatsappNumber,
    specialityDishes: profile.specialityDishes,
    openingTime: profile.openingTime,
    closingTime: profile.closingTime,
    todayMenu: profile.todayMenu || '',
    avgOrderValue: profile.avgOrderValue,
  });
  const [saving, setSaving] = useState(false);
  const set = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    try { await onSave(form); onClose(); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.6)' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        className="w-full max-w-md max-h-[90vh] overflow-y-auto"
        style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '10px', boxShadow: `4px 4px 0 ${C.ink}` }}
      >
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: C.border }}>
          <h3 className="font-black text-lg" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>Edit Your Stall</h3>
          <button onClick={onClose} style={{ color: C.muted }}><X size={20} /></button>
        </div>
        <div className="p-5 flex flex-col gap-4">
          {[
            { label: 'Stall Name', key: 'stallName', placeholder: 'Your stall name' },
            { label: 'Location Area', key: 'locationArea', placeholder: 'e.g. Near Connaught Place' },
            { label: 'WhatsApp Number', key: 'whatsappNumber', placeholder: '91XXXXXXXXXX' },
            { label: 'Speciality Dishes', key: 'specialityDishes', placeholder: 'Pani Puri, Sev Puri...' },
            { label: "Today's Menu", key: 'todayMenu', placeholder: 'What are you serving today?' },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-bold mb-1" style={{ color: C.ink }}>{label}</label>
              <input
                value={String(form[key as keyof typeof form])}
                onChange={e => set(key, e.target.value)}
                placeholder={placeholder}
                className="w-full px-3 py-2.5 text-sm"
                style={{ background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`, borderRadius: '4px', color: C.ink, outline: 'none' }}
              />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            {[{ label: 'Opens At', key: 'openingTime' }, { label: 'Closes At', key: 'closingTime' }].map(({ label, key }) => (
              <div key={key}>
                <label className="block text-xs font-bold mb-1" style={{ color: C.ink }}>{label}</label>
                <input
                  type="time"
                  value={String(form[key as keyof typeof form])}
                  onChange={e => set(key, e.target.value)}
                  className="w-full px-3 py-2.5 text-sm"
                  style={{ background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`, borderRadius: '4px', color: C.ink, outline: 'none' }}
                />
              </div>
            ))}
          </div>
          <div>
            <label className="block text-xs font-bold mb-1" style={{ color: C.ink }}>Avg. Order Value (Rs.)</label>
            <input
              type="number"
              value={form.avgOrderValue}
              onChange={e => set('avgOrderValue', Number(e.target.value))}
              className="w-full px-3 py-2.5 text-sm"
              style={{ background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`, borderRadius: '4px', color: C.ink, outline: 'none' }}
            />
            <p className="text-xs mt-1" style={{ color: C.muted }}>Used to estimate your monthly earnings</p>
          </div>
        </div>
        <div className="p-5 flex gap-3 border-t" style={{ borderColor: C.border }}>
          <button onClick={onClose} className="flex-1 py-3 text-sm font-bold" style={{ background: 'hsl(38 40% 82%)', color: C.ink, border: `2px solid ${C.border}`, borderRadius: '4px' }}>
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-black"
            style={{ background: C.saffron, color: '#fff', border: `2px solid ${C.ink}`, borderRadius: '4px', boxShadow: `3px 3px 0 ${C.ink}`, fontFamily: 'var(--font-heading)' }}
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: session, isPending: sessionLoading } = useSession();
  const { profile, loading: profileLoading, updateProfile } = useVendorProfile();
  const [analytics, setAnalytics] = useState<{
    views: { today: number; week: number; month: number };
    whatsappTaps: { today: number; week: number; month: number };
    orders: { week: number; month: number; estimatedEarnings: number; recent: Array<{ id: number; customerName: string; itemOrdered: string; createdAt: string }> };
  } | null>(null);
  const [reviews, setReviews] = useState<Array<{ id: number; reviewerName: string; rating: number; comment: string | null; createdAt: string }>>([]);
  const [toggling, setToggling] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'earnings' | 'reviews' | 'analytics'>('overview');

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await fetch('/api/vendor/analytics');
      if (res.ok) setAnalytics(await res.json());
    } catch { /* silent */ }
  }, []);

  const fetchReviews = useCallback(async (vendorId: string) => {
    try {
      const res = await fetch(`/api/vendor/public/${vendorId}`);
      if (res.ok) {
        const d = await res.json();
        setReviews(d.reviews || []);
      }
    } catch { /* silent */ }
  }, []);

  useEffect(() => {
    if (profile) {
      fetchAnalytics();
      fetchReviews(profile.id);
    }
  }, [profile, fetchAnalytics, fetchReviews]);

  // Redirect logic
  if (sessionLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: C.paper }}>
        <div className="text-center">
          <Loader2 size={36} className="animate-spin mx-auto mb-3" style={{ color: C.saffron }} />
          <p className="text-sm font-semibold" style={{ color: C.muted }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) { navigate('/vendor-signup'); return null; }
  if (!profile || !profile.setupComplete) { navigate('/vendor-setup'); return null; }

  const handleToggleOpen = async () => {
    setToggling(true);
    try { await updateProfile({ isOpen: !profile.isOpen }); }
    finally { setToggling(false); }
  };

  const handleSaveProfile = async (data: Record<string, unknown>) => {
    await updateProfile(data as Parameters<typeof updateProfile>[0]);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '—';

  const tabs = [
    { id: 'overview', label: 'Home', icon: <Store size={16} /> },
    { id: 'orders', label: 'Orders', icon: <MessageCircle size={16} /> },
    { id: 'earnings', label: 'Earnings', icon: <IndianRupee size={16} /> },
    { id: 'reviews', label: 'Reviews', icon: <Star size={16} /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart2 size={16} /> },
  ] as const;

  return (
    <div className="min-h-screen" style={{ background: C.paper, fontFamily: 'var(--font-sans)' }}>
      {/* Top bar */}
      <div className="sticky top-0 z-40" style={{ background: C.dark, borderBottom: `3px solid ${C.saffron}` }}>
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <ChefHat size={20} style={{ color: C.saffron }} />
            <span className="font-black text-base" style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
              Thela<span style={{ color: C.saffron }}>Wala</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to={`/stall/${profile.id}`}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5"
              style={{ background: `${C.saffron}20`, color: C.turmeric, border: `1px solid ${C.saffron}40`, borderRadius: '4px' }}
            >
              <ExternalLink size={12} /> My Stall Page
            </Link>
            <button onClick={handleSignOut} style={{ color: 'hsl(0 0% 55%)' }}>
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-5 relative overflow-hidden"
          style={{ background: C.dark, border: `2px solid ${C.ink}`, borderRadius: '8px', boxShadow: `4px 4px 0 ${C.saffron}` }}
        >
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 18px, ${C.saffron} 18px, ${C.saffron} 20px)` }} />
          <div className="relative z-10">
            <p className="text-xs font-semibold mb-1" style={{ color: C.turmeric }}>
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
            <h1 className="text-xl font-black mb-1" style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
              Namaste, {profile.ownerName?.split(' ')[0] || 'Bhai'}! 👋
            </h1>
            <p className="text-sm" style={{ color: 'hsl(38 60% 75%)' }}>
              {analytics?.views.today
                ? `Your stall was viewed ${analytics.views.today} time${analytics.views.today !== 1 ? 's' : ''} today!`
                : 'Your stall is live on ThelaWala.'}
            </p>
          </div>
        </motion.div>

        {/* OPEN/CLOSED BIG TOGGLE */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 p-5"
          style={{
            background: profile.isOpen ? 'hsl(142 40% 94%)' : C.card,
            border: `2px solid ${profile.isOpen ? 'hsl(142 50% 60%)' : C.border}`,
            borderRadius: '8px',
            boxShadow: `4px 4px 0 ${profile.isOpen ? 'hsl(142 50% 40%)' : C.ink}`,
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: profile.isOpen ? 'hsl(142 55% 28%)' : C.muted }}>
                Your Stall Status
              </p>
              <p className="text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: profile.isOpen ? 'hsl(142 55% 22%)' : C.ink }}>
                {profile.isOpen ? 'Open for Business!' : 'Currently Closed'}
              </p>
              <p className="text-sm mt-0.5" style={{ color: profile.isOpen ? 'hsl(142 45% 35%)' : C.muted }}>
                {profile.isOpen
                  ? `Customers can find you now - ${profile.openingTime} to ${profile.closingTime}`
                  : 'Tap to open your stall and start getting orders'}
              </p>
            </div>
            <button
              onClick={handleToggleOpen}
              disabled={toggling}
              className="flex-shrink-0 ml-4"
              style={{ opacity: toggling ? 0.6 : 1 }}
            >
              {toggling
                ? <Loader2 size={48} className="animate-spin" style={{ color: C.saffron }} />
                : profile.isOpen
                  ? <ToggleRight size={56} style={{ color: 'hsl(142 65% 32%)' }} />
                  : <ToggleLeft size={56} style={{ color: C.muted }} />
              }
            </button>
          </div>
        </motion.div>

        {/* Tab nav */}
        <div className="flex gap-1 mb-6 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold whitespace-nowrap flex-shrink-0"
              style={{
                background: activeTab === tab.id ? C.saffron : C.card,
                color: activeTab === tab.id ? '#fff' : C.muted,
                border: `1.5px solid ${activeTab === tab.id ? C.ink : C.border}`,
                borderRadius: '4px',
                boxShadow: activeTab === tab.id ? `2px 2px 0 ${C.ink}` : 'none',
                fontFamily: 'var(--font-heading)',
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <StatCard icon={<Eye size={16} />} label="Views Today" value={analytics?.views.today ?? 0} sub="people saw your stall" />
              <StatCard icon={<MessageCircle size={16} />} label="WhatsApp Taps" value={analytics?.whatsappTaps.today ?? 0} sub="today" />
              <StatCard icon={<Users size={16} />} label="Orders This Week" value={analytics?.orders.week ?? 0} sub="via WhatsApp" accent />
              <StatCard icon={<Star size={16} />} label="Your Rating" value={avgRating} sub={`${reviews.length} reviews`} />
            </div>

            {/* Profile card */}
            <div className="mb-6">
              <SectionHeader icon={<Store size={16} />} title="Your Stall Profile" />
              <div
                className="p-5"
                style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '8px', boxShadow: `3px 3px 0 ${C.ink}18` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>{profile.stallName}</h3>
                    <p className="text-sm" style={{ color: C.muted }}>{profile.foodCategory}</p>
                  </div>
                  <button
                    onClick={() => setShowEdit(true)}
                    className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5"
                    style={{ background: C.paper, color: C.saffron, border: `1.5px solid ${C.saffron}`, borderRadius: '4px', boxShadow: `2px 2px 0 ${C.saffron}` }}
                  >
                    <Edit3 size={12} /> Edit
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {[
                    { icon: <MapPin size={14} />, text: profile.locationArea },
                    { icon: <Phone size={14} />, text: profile.whatsappNumber },
                    { icon: <Clock size={14} />, text: `${profile.openingTime} – ${profile.closingTime}` },
                    { icon: <Utensils size={14} />, text: profile.specialityDishes },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 flex-shrink-0" style={{ color: C.saffron }}>{item.icon}</span>
                      <span className="text-sm" style={{ color: C.muted }}>{item.text}</span>
                    </div>
                  ))}
                </div>
                {profile.todayMenu && (
                  <div className="mt-4 pt-4" style={{ borderTop: `1.5px dashed ${C.border}` }}>
                    <p className="text-xs font-bold mb-1" style={{ color: C.ink }}>Today's Menu</p>
                    <p className="text-sm" style={{ color: C.muted }}>{profile.todayMenu}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                to={`/stall/${profile.id}`}
                className="flex items-center justify-center gap-2 py-4 text-sm font-black"
                style={{ background: C.ink, color: '#fff', border: `2px solid ${C.ink}`, borderRadius: '6px', boxShadow: `3px 3px 0 ${C.saffron}`, fontFamily: 'var(--font-heading)' }}
              >
                <ExternalLink size={16} /> View My Stall Page
              </Link>
              <button
                onClick={() => setShowEdit(true)}
                className="flex items-center justify-center gap-2 py-4 text-sm font-black"
                style={{ background: C.card, color: C.ink, border: `2px solid ${C.border}`, borderRadius: '6px', boxShadow: `3px 3px 0 ${C.ink}18`, fontFamily: 'var(--font-heading)' }}
              >
                <Edit3 size={16} /> Edit Profile
              </button>
            </div>
          </motion.div>
        )}

        {/* ── ORDERS TAB ── */}
        {activeTab === 'orders' && (
          <motion.div key="orders" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionHeader
              icon={<MessageCircle size={16} />}
              title="Order Notifications"
              sub="Every time a customer taps WhatsApp on your stall page"
            />
            {analytics?.orders.recent && analytics.orders.recent.length > 0 ? (
              <div className="flex flex-col gap-3">
                {analytics.orders.recent.map((order, i) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-4 flex items-start gap-3"
                    style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '6px', boxShadow: `2px 2px 0 ${C.ink}10` }}
                  >
                    <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: `${C.saffron}18`, border: `1.5px solid ${C.saffron}40`, borderRadius: '50%' }}>
                      <Bell size={16} style={{ color: C.saffron }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm" style={{ color: C.ink }}>{order.customerName}</p>
                      <p className="text-sm" style={{ color: C.muted }}>{order.itemOrdered}</p>
                      <p className="text-xs mt-1" style={{ color: 'hsl(30 25% 55%)' }}>
                        {new Date(order.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 flex-shrink-0" style={{ background: 'hsl(142 40% 94%)', color: 'hsl(142 55% 28%)', border: '1px solid hsl(142 50% 72%)', borderRadius: '3px' }}>
                      via WhatsApp
                    </span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12" style={{ border: `2px dashed ${C.border}`, borderRadius: '8px' }}>
                <MessageCircle size={40} className="mx-auto mb-3" style={{ color: C.border }} />
                <p className="font-bold" style={{ color: C.ink }}>No orders yet</p>
                <p className="text-sm mt-1" style={{ color: C.muted }}>Share your stall page to start getting orders!</p>
                <Link
                  to={`/stall/${profile.id}`}
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 text-sm font-bold"
                  style={{ background: C.saffron, color: '#fff', border: `2px solid ${C.ink}`, borderRadius: '4px', boxShadow: `2px 2px 0 ${C.ink}` }}
                >
                  <ExternalLink size={14} /> View My Stall Page
                </Link>
              </div>
            )}
          </motion.div>
        )}

        {/* ── EARNINGS TAB ── */}
        {activeTab === 'earnings' && (
          <motion.div key="earnings" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionHeader icon={<IndianRupee size={16} />} title="Your Earnings" sub="Based on WhatsApp orders received" />
            <div className="grid grid-cols-1 gap-4 mb-6">
              <div className="p-5" style={{ background: C.saffron, border: `2px solid ${C.ink}`, borderRadius: '8px', boxShadow: `4px 4px 0 ${C.ink}` }}>
                <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: 'rgba(255,255,255,0.7)' }}>Estimated This Month</p>
                <p className="text-4xl font-black" style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
                  Rs. {(analytics?.orders.estimatedEarnings ?? 0).toLocaleString('en-IN')}
                </p>
                <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  {analytics?.orders.month ?? 0} orders × Rs. {profile.avgOrderValue} avg
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <StatCard icon={<TrendingUp size={16} />} label="Orders This Week" value={analytics?.orders.week ?? 0} sub="WhatsApp inquiries" />
                <StatCard icon={<Users size={16} />} label="Orders This Month" value={analytics?.orders.month ?? 0} sub="total inquiries" />
              </div>
            </div>
            <div className="p-4" style={{ background: 'hsl(44 80% 94%)', border: `1.5px solid hsl(44 70% 72%)`, borderRadius: '6px' }}>
              <p className="text-xs font-bold mb-1" style={{ color: 'hsl(44 60% 28%)' }}>How is this calculated?</p>
              <p className="text-xs" style={{ color: 'hsl(44 40% 38%)' }}>
                We count every WhatsApp tap on your stall page as an order inquiry and multiply by your average order value (Rs. {profile.avgOrderValue}).
                Edit your profile to update your average order value.
              </p>
            </div>
          </motion.div>
        )}

        {/* ── REVIEWS TAB ── */}
        {activeTab === 'reviews' && (
          <motion.div key="reviews" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionHeader icon={<Star size={16} />} title="Customer Reviews" sub={`${reviews.length} reviews · ${avgRating} average`} />
            {reviews.length > 0 ? (
              <>
                {/* Rating summary */}
                <div className="p-4 mb-4 flex items-center gap-4" style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '8px', boxShadow: `3px 3px 0 ${C.ink}18` }}>
                  <div className="text-center">
                    <p className="text-4xl font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>{avgRating}</p>
                    <div className="flex gap-0.5 mt-1">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={14} fill={s <= Number(avgRating) ? C.turmeric : 'none'} style={{ color: C.turmeric }} />
                      ))}
                    </div>
                    <p className="text-xs mt-1" style={{ color: C.muted }}>{reviews.length} reviews</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  {reviews.map((r, i) => (
                    <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      className="p-4" style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '6px' }}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-bold text-sm" style={{ color: C.ink }}>{r.reviewerName}</p>
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => <Star key={s} size={12} fill={s <= r.rating ? C.turmeric : 'none'} style={{ color: C.turmeric }} />)}
                        </div>
                      </div>
                      {r.comment && <p className="text-sm" style={{ color: C.muted }}>{r.comment}</p>}
                      <p className="text-xs mt-2" style={{ color: 'hsl(30 25% 55%)' }}>
                        {new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12" style={{ border: `2px dashed ${C.border}`, borderRadius: '8px' }}>
                <Star size={40} className="mx-auto mb-3" style={{ color: C.border }} />
                <p className="font-bold" style={{ color: C.ink }}>No reviews yet</p>
                <p className="text-sm mt-1" style={{ color: C.muted }}>Share your stall page with customers to get your first review!</p>
              </div>
            )}
          </motion.div>
        )}

        {/* ── ANALYTICS TAB ── */}
        {activeTab === 'analytics' && (
          <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionHeader icon={<BarChart2 size={16} />} title="Stall Analytics" sub="How many people are finding you" />
            <div className="flex flex-col gap-4">
              {/* Page views */}
              <div className="p-5" style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '8px', boxShadow: `3px 3px 0 ${C.ink}18` }}>
                <div className="flex items-center gap-2 mb-4">
                  <Eye size={18} style={{ color: C.saffron }} />
                  <h3 className="font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>Stall Page Views</h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Today', value: analytics?.views.today ?? 0 },
                    { label: 'This Week', value: analytics?.views.week ?? 0 },
                    { label: 'This Month', value: analytics?.views.month ?? 0 },
                  ].map(({ label, value }) => (
                    <div key={label} className="text-center p-3" style={{ background: C.paper, borderRadius: '4px', border: `1px solid ${C.border}` }}>
                      <p className="text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>{value}</p>
                      <p className="text-xs mt-0.5" style={{ color: C.muted }}>{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* WhatsApp taps */}
              <div className="p-5" style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '8px', boxShadow: `3px 3px 0 ${C.ink}18` }}>
                <div className="flex items-center gap-2 mb-4">
                  <Phone size={18} style={{ color: 'hsl(142 65% 32%)' }} />
                  <h3 className="font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>WhatsApp Button Taps</h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Today', value: analytics?.whatsappTaps.today ?? 0 },
                    { label: 'This Week', value: analytics?.whatsappTaps.week ?? 0 },
                    { label: 'This Month', value: analytics?.whatsappTaps.month ?? 0 },
                  ].map(({ label, value }) => (
                    <div key={label} className="text-center p-3" style={{ background: 'hsl(142 40% 94%)', borderRadius: '4px', border: '1px solid hsl(142 50% 72%)' }}>
                      <p className="text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(142 55% 22%)' }}>{value}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'hsl(142 40% 38%)' }}>{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Motivational */}
              {(analytics?.views.week ?? 0) > 0 && (
                <div className="p-4 text-center" style={{ background: `${C.saffron}12`, border: `1.5px solid ${C.saffron}40`, borderRadius: '6px' }}>
                  <p className="font-bold text-sm" style={{ color: C.saffron }}>
                    Your stall was viewed {analytics!.views.week} times this week!
                  </p>
                  <p className="text-xs mt-1" style={{ color: C.muted }}>Keep your status updated to convert views into orders.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Edit modal */}
      <AnimatePresence>
        {showEdit && (
          <EditProfileModal
            profile={profile}
            onClose={() => setShowEdit(false)}
            onSave={handleSaveProfile}
          />
        )}
      </AnimatePresence>

      {/* Save success toast */}
      <AnimatePresence>
        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-3 z-50"
            style={{ background: 'hsl(142 65% 32%)', color: '#fff', borderRadius: '6px', border: `2px solid ${C.ink}`, boxShadow: `3px 3px 0 ${C.ink}` }}
          >
            <CheckCircle size={16} /> Profile saved!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
