import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const WoodNestLogo: React.FC = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M16 4C11.5 7.5 8 12.2 8 17.2C8 21.8 11.6 25.5 16 25.5C20.4 25.5 24 21.8 24 17.2C24 12.2 20.5 7.5 16 4Z"
      fill="#F59E0B"
      fillOpacity="0.92"
    />
    <path
      d="M16 9.5V26.5M16 15.5L11.8 12.3M16 19.2L20.2 16"
      stroke="#1B2A38"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M6.5 23.5C9.5 26.5 12.6 27.8 16 27.8C19.4 27.8 22.5 26.5 25.5 23.5"
      stroke="#F59E0B"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { openCheckout } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/locations', label: 'Locations' },
    { to: '/rooms', label: 'Rooms' },
    { to: '/experiences', label: 'Experiences' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#141E28]/85 backdrop-blur-xl border-b border-white/12 py-3 shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-[#141E28]/80 via-[#141E28]/35 to-transparent py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="WoodNest Munnar Home"
        >
          <WoodNestLogo />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-semibold tracking-tight text-white group-hover:text-[#F59E0B] transition-colors">
              WoodNest
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-white/60">
              Munnar
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {navLinks.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  active ? 'text-[#F59E0B]' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCheckout}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-white text-[#1B2A38] px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-[#F59E0B] hover:text-[#1B2A38] transition-colors cursor-pointer"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-surface mx-4 mt-3 rounded-2xl p-5 space-y-3 shadow-2xl">
          <Link
            to="/"
            className={`block py-2 text-base font-medium ${
              pathname === '/' ? 'text-[#F59E0B]' : 'text-white/85'
            }`}
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block py-2 text-base font-medium ${
                pathname === link.to ? 'text-[#F59E0B]' : 'text-white/85'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openCheckout();
            }}
            className="w-full mt-2 rounded-xl bg-white text-[#1B2A38] py-3 text-sm font-semibold hover:bg-[#F59E0B] transition-colors cursor-pointer"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
};
