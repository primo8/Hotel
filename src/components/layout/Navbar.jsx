import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, CalendarCheck, Menu, X, Sparkles, ChevronRight, 
  MapPin, Clock, MessageSquare 
} from 'lucide-react';
import { HOTEL_INFO } from '../../data/hotelData';
import Button from '../common/Button';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms & Suites', path: '/rooms' },
    { name: 'Facilities & Services', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact & Book', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'glass-nav-scrolled py-3.5 shadow-md'
            : 'bg-gradient-to-b from-navy-950/90 via-navy-950/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-none">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif font-bold text-lg transition-all duration-300 shadow-md ${
                isScrolled 
                  ? 'bg-navy-900 text-gold shadow-navy-900/20' 
                  : 'bg-white/10 backdrop-blur-md text-gold border border-white/20'
              }`}>
                <span>PH</span>
              </div>
              <div className="flex flex-col">
                <span className={`text-lg sm:text-xl font-serif font-bold tracking-wider leading-none transition-colors duration-300 ${
                  isScrolled ? 'text-navy-950' : 'text-white'
                }`}>
                  PRIMOS HOTEL
                </span>
                <span className={`text-[10px] uppercase font-semibold tracking-[0.25em] transition-colors duration-300 ${
                  isScrolled ? 'text-brand-blue' : 'text-slate-300'
                }`}>
                  &amp; Luxury Resort
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 rounded-full ${
                      isActive
                        ? isScrolled
                          ? 'text-brand-blue bg-brand-light font-bold'
                          : 'text-white bg-white/15 backdrop-blur-sm'
                        : isScrolled
                        ? 'text-slate-700 hover:text-brand-blue hover:bg-slate-100/80'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Area */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${HOTEL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                className={`flex items-center gap-2 text-xs font-semibold tracking-wide transition-colors ${
                  isScrolled ? 'text-slate-600 hover:text-brand-blue' : 'text-slate-300 hover:text-white'
                }`}
              >
                <div className="p-2 rounded-full bg-brand-blue/10 text-brand-blue">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div className="text-left leading-tight hidden xl:block">
                  <span className="text-[10px] text-slate-400 block uppercase">24/7 Concierge</span>
                  <span className={isScrolled ? 'text-navy-950 font-bold' : 'text-white font-medium'}>{HOTEL_INFO.phone}</span>
                </div>
              </a>

              <Button
                variant={isScrolled ? "primary" : "gold"}
                size="sm"
                icon={CalendarCheck}
                onClick={onOpenBooking}
                className="shadow-md"
              >
                Book Now
              </Button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <Button
                variant={isScrolled ? "primary" : "gold"}
                size="sm"
                onClick={onOpenBooking}
                className="text-xs px-3 py-1.5"
              >
                Book
              </Button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2.5 rounded-xl transition-colors ${
                  isScrolled
                    ? 'text-navy-950 hover:bg-slate-100'
                    : 'text-white hover:bg-white/10'
                }`}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-navy-950 flex flex-col justify-between p-6 sm:p-8 md:hidden"
          >
            {/* Mobile Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 text-gold flex items-center justify-center font-serif font-bold text-base border border-white/20">
                  PH
                </div>
                <div>
                  <h3 className="font-serif font-bold text-white text-base leading-none">PRIMOS HOTEL</h3>
                  <span className="text-[10px] text-brand-sky uppercase tracking-widest font-semibold">&amp; RESORT</span>
                </div>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col gap-2 my-auto py-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`flex items-center justify-between p-3.5 rounded-2xl text-base font-semibold transition-all ${
                      isActive
                        ? 'bg-brand-blue text-white shadow-lg'
                        : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Footer Info */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>24/7 Front Desk &amp; Concierge</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <Phone className="w-4 h-4 text-brand-sky shrink-0" />
                <span>{HOTEL_INFO.phone}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={HOTEL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp
                </a>
                <Button
                  variant="gold"
                  size="md"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full text-xs"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
