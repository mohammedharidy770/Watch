import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Movement', to: '/movement' },
  { label: 'Tourbillon', to: '/tourbillon' },
  { label: 'Chronograph', to: '/chronograph' },
  { label: 'Skeleton', to: '/skeleton' },
  { label: 'Craftsmanship', to: '/craftsmanship' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleExploreClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('movement-explorer');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#movement-explorer');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#08090A]/92 border-b border-[#24282B]'
          : 'bg-gradient-to-b from-[#08090A]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="font-editorial text-xl tracking-[0.14em] text-[#E9E4D9] hover:text-[#C6A66B] transition-colors whitespace-nowrap shrink-0"
        >
          MAISON VALCOUR
        </Link>

        {/* Zone 2: 5 concise single-line links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-xs uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-[#C6A66B]' : 'text-[#BFC3C5] hover:text-[#E9E4D9]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-[#C6A66B] transition-all duration-200 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleExploreClick}
            className="hidden sm:inline-flex items-center justify-center border border-[#C6A66B]/60 bg-[#111315] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#E9E4D9] hover:bg-[#C6A66B] hover:text-[#08090A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
          >
            Explore Calibre
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#24282B] text-[#E9E4D9] hover:border-[#C6A66B] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#24282B] bg-[#08090A] px-6 py-6">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <Link
              to="/"
              className={`min-h-[44px] flex items-center text-sm uppercase tracking-[0.18em] ${
                location.pathname === '/' ? 'text-[#C6A66B]' : 'text-[#E9E4D9]'
              }`}
            >
              Overview
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`min-h-[44px] flex items-center text-sm uppercase tracking-[0.18em] ${
                  location.pathname === item.to ? 'text-[#C6A66B]' : 'text-[#BFC3C5]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={handleExploreClick}
              className="mt-4 min-h-[44px] w-full border border-[#C6A66B]/60 bg-[#111315] px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-[#E9E4D9] hover:bg-[#C6A66B] hover:text-[#08090A] transition-colors"
            >
              Explore Calibre
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
