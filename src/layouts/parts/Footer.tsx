import { MapPin, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

// Illustrated chai glass SVG
const ChaiGlass = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6h16l-2 16H10L8 6z" />
    <path d="M6 6h20" />
    <path d="M11 22c0 2 1.5 3 5 3s5-1 5-3" />
    <path d="M24 10c2 0 3 1 3 2.5S26 15 24 15" />
    <path d="M10 10 Q12 8 14 10 Q16 12 18 10" strokeWidth="1.2" opacity="0.6" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: 'hsl(20 25% 8%)', color: 'hsl(38 40% 70%)' }}>

      {/* Illustrated divider */}
      <div className="flex items-center justify-center gap-4 py-5 overflow-hidden" style={{ borderBottom: '1px solid hsl(22 100% 45% / 0.2)' }}>
        <hr className="divider-hand flex-1 max-w-xs" />
        <div style={{ color: 'hsl(22 100% 45%)' }}>
          <ChaiGlass size={28} />
        </div>
        <hr className="divider-hand flex-1 max-w-xs" />
      </div>

      {/* Vendor CTA Banner */}
      <div
        className="py-14 px-4 text-center relative overflow-hidden grain"
        style={{ background: 'hsl(22 100% 42%)' }}
      >
        {/* Awning stripes */}
        <div className="absolute inset-0 awning-stripes opacity-30" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p
            className="text-sm uppercase tracking-widest mb-2 hoarding-text"
            style={{ color: 'hsl(38 80% 92% / 0.8)' }}
          >
            Join 2,000+ vendors already on ThelaWala
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'hsl(38 80% 96%)',
              textShadow: '2px 2px 0 hsl(20 30% 12% / 0.4)',
            }}
          >
            Are You a Street Food Vendor?
          </h2>
          <p className="text-base mb-7 max-w-lg mx-auto" style={{ color: 'hsl(38 80% 92% / 0.85)' }}>
            Get your free vendor page in minutes. Reach thousands of hungry customers near you.
          </p>
          <a
            href="/vendor-signup"
            className="btn-stamp inline-flex text-base px-8 py-3"
            style={{
              background: 'hsl(20 30% 12%)',
              color: 'hsl(38 80% 92%)',
              borderColor: 'hsl(38 80% 92%)',
              boxShadow: '3px 3px 0 hsl(38 80% 92% / 0.5)',
              fontFamily: 'var(--font-heading)',
            }}
          >
            Get Your Free Vendor Page
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-9 h-9 rounded-sm flex items-center justify-center border-2"
                style={{
                  background: 'hsl(22 100% 45%)',
                  borderColor: 'hsl(38 80% 88%)',
                  boxShadow: '2px 2px 0 hsl(38 80% 88% / 0.2)',
                }}
              >
                <MapPin size={17} className="text-white" strokeWidth={2.5} />
              </div>
              <span
                className="text-2xl font-bold"
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'hsl(38 80% 92%)',
                  textShadow: '1px 1px 0 hsl(22 100% 30%)',
                }}
              >
                Thela<span style={{ color: 'hsl(44 90% 55%)' }}>Wala</span>
              </span>
            </div>

            <p
              className="text-sm mb-4 leading-relaxed hoarding-text"
              style={{ color: 'hsl(22 100% 60%)', fontStyle: 'italic' }}
            >
              Giving India's Street Vendors<br />A Digital Identity
            </p>
            <p className="text-xs leading-relaxed mb-5" style={{ color: 'hsl(30 20% 40%)' }}>
              Every vendor deserves to be found. ThelaWala is a movement, not just an app.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-sm flex items-center justify-center transition-all border"
                  style={{
                    background: 'hsl(20 25% 14%)',
                    borderColor: 'hsl(30 30% 25%)',
                    color: 'hsl(30 20% 50%)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'hsl(22 100% 45%)';
                    (e.currentTarget as HTMLElement).style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'hsl(20 25% 14%)';
                    (e.currentTarget as HTMLElement).style.color = 'hsl(30 20% 50%)';
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: 'Discover',
              links: ['Find Vendors', 'Open Now', 'Near Me', 'By Food Type', 'City Map'],
            },
            {
              title: 'For Vendors',
              links: ['Register Free', 'How It Works', 'Vendor Dashboard', 'Success Stories', 'FAQ'],
            },
            {
              title: 'Company',
              links: ['About Us', 'Blog', 'Press', 'Contact', 'Privacy Policy'],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4
                className="font-bold text-sm mb-4 uppercase tracking-wider pb-2 border-b"
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'hsl(38 60% 78%)',
                  borderColor: 'hsl(22 100% 45% / 0.3)',
                }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm transition-colors hover:text-primary"
                      style={{ color: 'hsl(30 20% 42%)' }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3"
          style={{ borderTop: '1px solid hsl(22 100% 45% / 0.15)' }}
        >
          <p className="text-xs" style={{ color: 'hsl(30 15% 32%)' }}>
            &copy; {currentYear} ThelaWala. All rights reserved. Made with love for India's street vendors.
          </p>
          <p
            className="text-xs hoarding-text"
            style={{ color: 'hsl(30 20% 38%)', fontStyle: 'italic' }}
          >
            "Every vendor deserves to be found." 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
