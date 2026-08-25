import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Play, ChevronDown, Sparkles, Award, BedDouble, Clock } from 'lucide-react';
import Button from '../common/Button';
import { HOTEL_STATS } from '../../data/hotelData';

export default function Hero({ onOpenBooking, onOpenVideo }) {
  const iconMap = {
    BedDouble: BedDouble,
    Sparkles: Sparkles,
    Clock: Clock,
    Award: Award,
  };

  const scrollToNext = () => {
    const bookingBar = document.getElementById('quick-booking-bar');
    if (bookingBar) {
      bookingBar.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-navy-950">
      {/* Background Image / Video Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
          alt="Primos Luxury Hotel"
          className="w-full h-full object-cover scale-105 animate-pulse-subtle"
        />
        {/* Luxury Navy Gradients & Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60" />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center flex flex-col items-center">
        
        {/* Luxury Top Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-sky text-xs sm:text-sm font-semibold tracking-widest uppercase mb-6 shadow-luxury"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>Welcome to Primos Hotel &amp; Luxury Resort</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tight leading-[1.1] mb-6 max-w-5xl text-balance drop-shadow-lg"
        >
          Experience Comfort. <br />
          <span className="text-gold-gradient italic font-normal">Discover Luxury.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-xl md:text-2xl text-slate-200 max-w-3xl leading-relaxed mb-10 font-light"
        >
          Your premier sanctuary for coastal relaxation, fine gastronomy, executive summits, and unforgettable family memories.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto justify-center mb-16"
        >
          <Button
            variant="gold"
            size="lg"
            icon={CalendarCheck}
            onClick={onOpenBooking}
            className="w-full sm:w-auto shadow-glow-gold"
          >
            Book Your Stay
          </Button>

          <Button
            variant="glass"
            size="lg"
            to="/rooms"
            showArrow
            className="w-full sm:w-auto"
          >
            Explore Accommodations
          </Button>

          <button
            onClick={onOpenVideo}
            className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full text-white bg-white/5 hover:bg-white/15 border border-white/20 backdrop-blur-md transition-all text-sm sm:text-base font-semibold group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gold/90 text-navy-950 flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
            <span>Watch Hotel Film</span>
          </button>
        </motion.div>

        {/* Floating Quick Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 w-full max-w-5xl"
        >
          {HOTEL_STATS.map((stat, idx) => {
            const IconComp = iconMap[stat.icon] || Sparkles;
            return (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 text-center shadow-luxury hover:bg-white/15 transition-all group"
              >
                <IconComp className="w-5 h-5 text-gold mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-2xl sm:text-3xl font-serif font-bold text-white block">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-300 font-medium tracking-wide uppercase">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Animated Scroll Down Indicator */}
        <motion.button
          onClick={scrollToNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-12 text-slate-400 hover:text-white transition-colors flex flex-col items-center gap-1 group cursor-pointer focus:outline-none"
          aria-label="Scroll to booking search bar"
        >
          <span className="text-[11px] font-semibold uppercase tracking-widest">Scroll to Explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-gold" />
        </motion.button>
      </div>
    </section>
  );
}
