import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChefHat, ArrowRight, Loader2, MapPin, Phone, Clock, Utensils } from 'lucide-react';
import { useSession } from '@/lib/auth/auth-client';

const C = {
  paper: '#EDE0CC', ink: '#231A10', saffron: '#E65000',
  turmeric: '#F0B020', card: '#F5ECD8', border: '#C8A96E', muted: '#7A5C3A',
};

const FOOD_CATEGORIES = [
  'Chaat', 'Chai & Beverages', 'Pani Puri', 'Vada Pav', 'Momos',
  'Chole Bhature', 'Rolls & Wraps', 'Biryani', 'Dosa', 'Paratha',
  'Juice & Shakes', 'Ice Cream & Kulfi', 'Sweets & Mithai', 'Other',
];

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-sm font-bold mb-1.5" style={{ color: C.ink, fontFamily: 'var(--font-heading)' }}>
      {children}
    </label>
  );
}

function StyledInput({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full px-4 py-3 text-sm"
      style={{
        background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`,
        borderRadius: '4px', color: C.ink, outline: 'none', fontFamily: 'var(--font-sans)',
      }}
    />
  );
}

export default function VendorSetupPage() {
  const navigate = useNavigate();
  const { data: session, isPending } = useSession();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    stallName: '', ownerName: '', foodCategory: '',
    specialityDishes: '', locationArea: '',
    whatsappNumber: '', openingTime: '08:00', closingTime: '22:00',
  });

  if (isPending) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: C.paper }}>
      <Loader2 size={32} className="animate-spin" style={{ color: C.saffron }} />
    </div>
  );

  if (!session) {
    navigate('/vendor-signup');
    return null;
  }

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/vendor/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ownerName: form.ownerName || session.user.name }),
      });
      if (!res.ok) {
        const d = await res.json();
        // If already exists, just go to dashboard
        if (res.status === 409) { navigate('/dashboard'); return; }
        throw new Error(d.error || 'Setup failed');
      }
      navigate('/dashboard');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const step1Valid = form.stallName && form.foodCategory && form.specialityDishes;
  const step2Valid = form.locationArea && form.whatsappNumber && form.openingTime && form.closingTime;

  return (
    <div className="min-h-screen py-10 px-4" style={{ background: C.paper }}>
      <div className="fixed top-0 left-0 right-0 h-1.5" style={{ background: C.saffron }} />

      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <ChefHat size={24} style={{ color: C.saffron }} />
            <span className="text-xl font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              Thela<span style={{ color: C.saffron }}>Wala</span>
            </span>
          </Link>
          <h1 className="text-2xl font-black mb-1" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
            Set Up Your Stall
          </h1>
          <p className="text-sm" style={{ color: C.muted }}>
            Namaste {session.user.name?.split(' ')[0]}! Just 2 quick steps.
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-8">
          {[1, 2].map(s => (
            <div key={s} className="flex items-center gap-3 flex-1">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black flex-shrink-0"
                style={{
                  background: step >= s ? C.saffron : 'hsl(38 40% 82%)',
                  color: step >= s ? '#fff' : C.muted,
                  border: `2px solid ${step >= s ? C.ink : C.border}`,
                  boxShadow: step >= s ? `2px 2px 0 ${C.ink}` : 'none',
                }}
              >
                {s}
              </div>
              <span className="text-xs font-semibold" style={{ color: step >= s ? C.ink : C.muted }}>
                {s === 1 ? 'Your Stall' : 'Location & Contact'}
              </span>
              {s < 2 && <div className="flex-1 h-0.5" style={{ background: step > s ? C.saffron : C.border }} />}
            </div>
          ))}
        </div>

        {/* Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' as const }}
          className="p-6 md:p-8"
          style={{ background: C.card, border: `2px solid ${C.border}`, borderRadius: '8px', boxShadow: `4px 4px 0 ${C.ink}` }}
        >
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2 mb-2">
                <Utensils size={20} style={{ color: C.saffron }} />
                <h2 className="text-lg font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
                  Tell us about your stall
                </h2>
              </div>

              <div>
                <FieldLabel>Stall Name *</FieldLabel>
                <StyledInput
                  placeholder="e.g. Ramu Bhaiya Pani Puri"
                  value={form.stallName}
                  onChange={e => set('stallName', e.target.value)}
                />
              </div>

              <div>
                <FieldLabel>Your Name</FieldLabel>
                <StyledInput
                  placeholder={session.user.name || 'Your full name'}
                  value={form.ownerName}
                  onChange={e => set('ownerName', e.target.value)}
                />
              </div>

              <div>
                <FieldLabel>Food Category *</FieldLabel>
                <div className="flex flex-wrap gap-2">
                  {FOOD_CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => set('foodCategory', cat)}
                      className="px-3 py-1.5 text-xs font-semibold transition-all"
                      style={{
                        background: form.foodCategory === cat ? C.saffron : 'hsl(38 55% 93%)',
                        color: form.foodCategory === cat ? '#fff' : C.ink,
                        border: `1.5px solid ${form.foodCategory === cat ? C.ink : C.border}`,
                        borderRadius: '3px',
                        boxShadow: form.foodCategory === cat ? `2px 2px 0 ${C.ink}` : 'none',
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <FieldLabel>Speciality Dishes *</FieldLabel>
                <StyledInput
                  placeholder="e.g. Pani Puri, Sev Puri, Dahi Puri"
                  value={form.specialityDishes}
                  onChange={e => set('specialityDishes', e.target.value)}
                />
                <p className="text-xs mt-1" style={{ color: C.muted }}>Separate with commas</p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={20} style={{ color: C.saffron }} />
                <h2 className="text-lg font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
                  Where can customers find you?
                </h2>
              </div>

              <div>
                <FieldLabel>Location Area *</FieldLabel>
                <StyledInput
                  placeholder="e.g. Near Connaught Place, Delhi"
                  value={form.locationArea}
                  onChange={e => set('locationArea', e.target.value)}
                />
              </div>

              <div>
                <FieldLabel>WhatsApp Number *</FieldLabel>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: C.muted }} />
                  <input
                    type="tel"
                    placeholder="91XXXXXXXXXX (with country code)"
                    value={form.whatsappNumber}
                    onChange={e => set('whatsappNumber', e.target.value)}
                    className="w-full pl-9 pr-4 py-3 text-sm"
                    style={{
                      background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`,
                      borderRadius: '4px', color: C.ink, outline: 'none',
                    }}
                  />
                </div>
                <p className="text-xs mt-1" style={{ color: C.muted }}>Customers will WhatsApp you directly for orders</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel>Opens At *</FieldLabel>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: C.muted }} />
                    <input
                      type="time"
                      value={form.openingTime}
                      onChange={e => set('openingTime', e.target.value)}
                      className="w-full pl-9 pr-4 py-3 text-sm"
                      style={{
                        background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`,
                        borderRadius: '4px', color: C.ink, outline: 'none',
                      }}
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel>Closes At *</FieldLabel>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: C.muted }} />
                    <input
                      type="time"
                      value={form.closingTime}
                      onChange={e => set('closingTime', e.target.value)}
                      className="w-full pl-9 pr-4 py-3 text-sm"
                      style={{
                        background: 'hsl(38 55% 93%)', border: `2px solid ${C.border}`,
                        borderRadius: '4px', color: C.ink, outline: 'none',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 px-4 py-3 text-sm" style={{ background: 'hsl(0 60% 95%)', border: '1.5px solid hsl(0 60% 80%)', borderRadius: '4px', color: 'hsl(0 60% 35%)' }}>
              {error}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <button
                onClick={() => setStep(s => s - 1)}
                className="flex-1 py-3 text-sm font-bold"
                style={{ background: 'hsl(38 40% 82%)', color: C.ink, border: `2px solid ${C.border}`, borderRadius: '4px' }}
              >
                Back
              </button>
            )}
            {step < 2 ? (
              <button
                onClick={() => setStep(2)}
                disabled={!step1Valid}
                className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-black"
                style={{
                  background: step1Valid ? C.saffron : C.muted,
                  color: '#fff', border: `2px solid ${C.ink}`,
                  borderRadius: '4px', boxShadow: step1Valid ? `3px 3px 0 ${C.ink}` : 'none',
                  fontFamily: 'var(--font-heading)', cursor: step1Valid ? 'pointer' : 'not-allowed',
                }}
              >
                Next Step <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!step2Valid || loading}
                className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-black"
                style={{
                  background: step2Valid && !loading ? C.saffron : C.muted,
                  color: '#fff', border: `2px solid ${C.ink}`,
                  borderRadius: '4px', boxShadow: step2Valid ? `3px 3px 0 ${C.ink}` : 'none',
                  fontFamily: 'var(--font-heading)', cursor: step2Valid && !loading ? 'pointer' : 'not-allowed',
                }}
              >
                {loading ? <><Loader2 size={16} className="animate-spin" /> Setting up...</> : <>Launch My Stall! <ArrowRight size={16} /></>}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
