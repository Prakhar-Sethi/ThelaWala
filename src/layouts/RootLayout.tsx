import { type ReactElement } from 'react';
import { useLocation } from 'react-router-dom';

import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';

// Pages that manage their own full-screen layout (no shared header/footer)
const STANDALONE_PATHS = ['/vendor-signup', '/vendor-setup', '/dashboard', '/stall/'];

interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const { pathname } = useLocation();
  const isStandalone = STANDALONE_PATHS.some(p => pathname.startsWith(p));

  if (isStandalone) {
    return <>{children}</>;
  }

  return (
    <Website>
      <Header />
      {children}
      <Footer />
    </Website>
  );
}
