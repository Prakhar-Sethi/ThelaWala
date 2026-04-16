import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signIn, signUp, useSession } from '@/lib/auth/auth-client';
import { motion } from 'motion/react';
import { Eye, EyeOff, ChefHat, ArrowRight, Loader2 } from 'lucide-react';

const C = {
  paper: '#EDE0CC',
  ink: '#231A10',
  saffron: '#E65000',
  turmeric: '#F0B020',
  dark: '#1A1208',
  card: '#F5ECD8',
  border: '#C8A96E',
  muted: '#7A5C3A',
};

export default function VendorSignupPage() {
  const navigate = useNavigate();
  const { data: session } = useSession();
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Already logged in — redirect
  if (session) {
    navigate('/dashboard');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'signup') {
        const res = await signUp.email({ name, email, password });
        if (res.error) throw new Error(res.error.message || 'Sign up failed');
      } else {
        const res = await signIn.email({ email, password });
        if (res.error) throw new Error(res.error.message || 'Login failed');
      }
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: C.paper, fontFamily: 'var(--font-sans)' }}
    >
      {/* Decorative top stripe */}
      <div className="fixed top-0 left-0 right-0 h-1.5" style={{ background: C.saffron }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
        className="w-full max-w-md"
      >
        {/* Logo / header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <ChefHat size={28} style={{ color: C.saffron }} />
            <span className="text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
              Thela<span style={{ color: C.saffron }}>Wala</span>
            </span>
          </Link>
          <h1 className="text-3xl font-black mb-2" style={{ fontFamily: 'var(--font-heading)', color: C.ink }}>
            {mode === 'signup' ? 'Join ThelaWala' : 'Welcome Back!'}
          </h1>
          <p className="text-sm" style={{ color: C.muted }}>
            {mode === 'signup'
              ? 'Get your free vendor page in 2 minutes. No commission. Ever.'
              : 'Sign in to manage your stall and orders.'}
          </p>
        </div>

        {/* Card */}
        <div
          className="p-8"
          style={{
            background: C.card,
            border: `2px solid ${C.border}`,
            borderRadius: '8px',
            boxShadow: `4px 4px 0 ${C.ink}`,
          }}
        >
          {/* Mode toggle */}
          <div
            className="flex mb-6 p-1"
            style={{ background: 'hsl(38 40% 82%)', borderRadius: '6px', border: `1.5px solid ${C.border}` }}
          >
            {(['signup', 'login'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(''); }}
                className="flex-1 py-2 text-sm font-bold transition-all"
                style={{
                  background: mode === m ? C.saffron : 'transparent',
                  color: mode === m ? '#fff' : C.muted,
                  borderRadius: '4px',
                  border: mode === m ? `1.5px solid ${C.ink}` : 'none',
                  boxShadow: mode === m ? `2px 2px 0 ${C.ink}` : 'none',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {m === 'signup' ? 'New Vendor' : 'Already Registered'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramu Prasad"
                  required
                  className="w-full px-4 py-3 text-sm"
                  style={{
                    background: 'hsl(38 55% 93%)',
                    border: `2px solid ${C.border}`,
                    borderRadius: '4px',
                    color: C.ink,
                    outline: 'none',
                  }}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 text-sm"
                style={{
                  background: 'hsl(38 55% 93%)',
                  border: `2px solid ${C.border}`,
                  borderRadius: '4px',
                  color: C.ink,
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'Create a password' : 'Your password'}
                  required
                  minLength={8}
                  className="w-full px-4 py-3 pr-12 text-sm"
                  style={{
                    background: 'hsl(38 55% 93%)',
                    border: `2px solid ${C.border}`,
                    borderRadius: '4px',
                    color: C.ink,
                    outline: 'none',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: C.muted }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {mode === 'signup' && (
                <p className="text-xs mt-1" style={{ color: C.muted }}>Minimum 8 characters</p>
              )}
            </div>

            {error && (
              <div
                className="px-4 py-3 text-sm font-medium"
                style={{
                  background: 'hsl(0 60% 95%)',
                  border: '1.5px solid hsl(0 60% 80%)',
                  borderRadius: '4px',
                  color: 'hsl(0 60% 35%)',
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 text-base font-black mt-2"
              style={{
                background: loading ? C.muted : C.saffron,
                color: '#fff',
                border: `2px solid ${C.ink}`,
                borderRadius: '4px',
                boxShadow: loading ? 'none' : `3px 3px 0 ${C.ink}`,
                fontFamily: 'var(--font-heading)',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {loading ? (
                <><Loader2 size={18} className="animate-spin" /> Please wait...</>
              ) : mode === 'signup' ? (
                <>Get My Free Vendor Page <ArrowRight size={18} /></>
              ) : (
                <>Sign In to Dashboard <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs mt-6" style={{ color: C.muted }}>
          Zero commission. Zero monthly fees. Your stall, your customers, your money.
        </p>
        <p className="text-center text-xs mt-2" style={{ color: C.muted }}>
          <Link to="/" className="underline hover:opacity-80">← Back to ThelaWala</Link>
        </p>
      </motion.div>
    </div>
  );
}
