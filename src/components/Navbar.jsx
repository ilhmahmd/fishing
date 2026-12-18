import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Anchor, Menu, X, Globe } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLang } from '../context/LanguageContext';

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/charters', label: t.nav.charters },
    { to: '/destinations', label: t.nav.destinations },
    { to: '/about', label: t.nav.about },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/booking', label: t.nav.contact },
  ];

  const handleBookClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('booking');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/booking');
  };

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6 mt-3">
      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto rounded-full bg-white/85 backdrop-blur-md border border-[#0B3D5C]/10 shadow-lg shadow-[#0B3D5C]/5 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 font-extrabold text-lg sm:text-xl tracking-tight text-[#0B3D5C] shrink-0"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B3D5C] text-white">
            <Anchor className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{siteConfig.brandName}</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1 text-sm font-semibold text-[#5B6B78]">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`px-3.5 py-2 rounded-full transition-colors ${
                    active
                      ? 'bg-[#D7E9F5]/70 text-[#0B3D5C]'
                      : 'hover:text-[#0B3D5C] hover:bg-[#F7F9FB]'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-full bg-[#F7F9FB] border border-[#0B3D5C]/10 p-0.5 text-xs font-bold"
          >
            <Globe className="h-3.5 w-3.5 text-[#1F6FA5] ml-2 mr-1 hidden sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'id' ? 'bg-[#0B3D5C] text-white' : 'text-[#5B6B78] hover:text-[#0B3D5C]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'en' ? 'bg-[#0B3D5C] text-white' : 'text-[#5B6B78] hover:text-[#0B3D5C]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={handleBookClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0B3D5C] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1F6FA5] transition-colors cursor-pointer"
          >
            {t.nav.bookTrip}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F9FB] text-[#0B3D5C] hover:bg-[#D7E9F5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 rounded-3xl bg-white/95 backdrop-blur-md border border-[#0B3D5C]/10 shadow-xl p-4">
          <ul className="flex flex-col gap-1 text-base font-semibold">
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-2xl transition-colors ${
                      active
                        ? 'bg-[#D7E9F5] text-[#0B3D5C]'
                        : 'text-[#5B6B78] hover:bg-[#F7F9FB] hover:text-[#0B3D5C]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={handleBookClick}
            className="mt-3 w-full rounded-full bg-[#0B3D5C] px-5 py-3 text-sm font-bold text-white hover:bg-[#1F6FA5] transition-colors cursor-pointer"
          >
            {t.nav.bookTrip}
          </button>
        </div>
      )}
    </header>
  );
}
