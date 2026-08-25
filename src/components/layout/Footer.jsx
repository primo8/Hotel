import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Clock, Send, MessageSquare, 
  Sparkles, ShieldCheck, Heart, ArrowUpRight 
} from 'lucide-react';
import { HOTEL_INFO } from '../../data/hotelData';
import Button from '../common/Button';

export default function Footer({ onShowToast }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      if (onShowToast) {
        onShowToast({
          type: 'error',
          title: 'Invalid Email',
          message: 'Please enter a valid email address to subscribe.'
        });
      }
      return;
    }

    setIsSubscribing(true);
    setTimeout(() => {
      setIsSubscribing(false);
      setNewsletterEmail('');
      if (onShowToast) {
        onShowToast({
          type: 'success',
          title: 'Welcome to Primos Privé',
          message: 'Thank you for subscribing to our exclusive luxury offers and seasonal updates.'
        });
      }
    }, 700);
  };

  return (
    <footer className="bg-navy-950 text-slate-300 relative overflow-hidden border-t border-white/10">
      {/* Decorative Radial Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-brand-blue/10 blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & Philosophy (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-gold flex items-center justify-center font-serif font-bold text-xl border border-white/20 shadow-glow-gold/20">
                PH
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white tracking-wide">PRIMOS HOTEL</h3>
                <span className="text-[11px] uppercase tracking-[0.25em] text-brand-sky font-semibold block">&amp; LUXURY RESORT</span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              A bespoke 5-star haven of modern elegance and coastal tranquility. Dedicated to exceptional hospitality, world-class dining, luxury suites, and unforgettable family memories.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-gold font-semibold tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 5-Star Luxury Certified
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-600" />
              <span className="text-xs text-slate-400">Est. 2026</span>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold tracking-widest text-white uppercase font-sans">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  Rooms &amp; Suites
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  Facilities &amp; Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  Visual Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  Contact &amp; Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Facilities Highlights (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold tracking-widest text-white uppercase font-sans">
              Hotel Highlights
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/facilities" className="text-slate-400 hover:text-white transition-colors">
                  The Azure Fine Dining
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-slate-400 hover:text-white transition-colors">
                  The Horizon Sky Bar &amp; Lounge
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-slate-400 hover:text-white transition-colors">
                  Infinity Swimming Pool &amp; Cabanas
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-slate-400 hover:text-white transition-colors">
                  Grand Sala &amp; Conference Hall
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-slate-400 hover:text-white transition-colors">
                  Kids Adventure Playground &amp; Gardens
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold tracking-widest text-white uppercase font-sans">
              Primos Privé Club
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe for exclusive member privileges, seasonal suite upgrades, and private dining invitations.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-xs focus:ring-2 focus:ring-brand-blue outline-none transition"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="absolute right-1.5 top-1.5 p-1.5 bg-brand-blue hover:bg-brand-hover text-white rounded-lg transition-colors focus:outline-none"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-sky" />
                <span>{HOTEL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-sky" />
                <span>{HOTEL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-gold" />
                <span>24/7 Front Desk &amp; Concierge</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 PRIMOS HOTEL &amp; RESORT. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
