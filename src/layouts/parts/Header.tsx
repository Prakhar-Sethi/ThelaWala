import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

// Hand-drawn cart SVG icon
const CartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5h12M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
  </svg>
);

export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/#discover', label: 'Discover' },
    { href: '/#how-it-works', label: 'How It Works' },
    { href: '/vendor-signup', label: 'For Vendors' },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b-2"
      style={{
        background: 'hsl(20 30% 12%)',
        borderColor: 'hsl(22 100% 45%)',
        boxShadow: '0 3px 0 hsl(22 100% 45% / 0.4)',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between">

          {/* Logo — dhaba signboard style */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div
              className="w-8 h-8 flex items-center justify-center rounded-sm border-2 transition-transform group-hover:scale-105"
              style={{
                background: 'hsl(22 100% 45%)',
                borderColor: 'hsl(38 80% 88%)',
                boxShadow: '2px 2px 0 hsl(38 80% 88% / 0.3)',
              }}
            >
              <CartIcon />
            </div>
            <span
              className="text-xl font-bold leading-none"
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'hsl(38 80% 92%)',
                textShadow: '1px 1px 0 hsl(22 100% 30%)',
              }}
            >
              Thela<span style={{ color: 'hsl(44 90% 55%)' }}>Wala</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold transition-colors hover:text-yellow-300 relative group"
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: location.pathname === item.href
                    ? 'hsl(44 90% 55%)'
                    : 'hsl(38 60% 78%)',
                }}
              >
                {item.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-200"
                  style={{ background: 'hsl(44 90% 55%)' }}
                />
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="/vendor-signup"
              className="hidden md:inline-flex btn-stamp btn-stamp-primary text-sm px-4 py-1.5"
            >
              List Your Stall
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 rounded-sm transition-colors"
              style={{ color: 'hsl(38 80% 88%)' }}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className="md:hidden border-t py-4"
            style={{ borderColor: 'hsl(22 100% 45% / 0.4)' }}
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold py-2.5 px-2 rounded-sm transition-colors"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'hsl(38 60% 78%)',
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/vendor-signup"
                className="mt-3 btn-stamp btn-stamp-primary text-sm px-4 py-2.5 text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                List Your Stall - It's Free
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
