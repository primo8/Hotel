import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, PhoneCall, Sparkles, ShieldCheck } from 'lucide-react';
import Button from '../common/Button';
import { HOTEL_INFO } from '../../data/hotelData';

export default function CtaBanner({ onOpenBooking }) {
  return (
    <section className="relative py-24 lg:py-32 bg-navy-950 text-white overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
          alt="Primos Hotel Sunset Grounds"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/95" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold text-xs uppercase tracking-widest font-semibold mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Exclusive Direct Booking Privileges</span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white mb-6 leading-tight"
        >
          Ready for Your Next <br />
          <span className="text-gold-gradient italic font-normal">Unforgettable Stay?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed mb-10"
        >
          Reserve directly on our official website to enjoy complimentary high-speed fiber Wi-Fi, best price guarantee, flexible 48-hour cancellation, and welcoming perks upon arrival.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto justify-center mb-8"
        >
          <Button
            variant="gold"
            size="lg"
            icon={CalendarCheck}
            onClick={onOpenBooking}
            className="w-full sm:w-auto shadow-glow-gold"
          >
            Book Your Room Now
          </Button>

          <Button
            variant="glass"
            size="lg"
            to="/contact"
            icon={PhoneCall}
            className="w-full sm:w-auto"
          >
            Contact Concierge
          </Button>
        </motion.div>

        {/* Perks Footnote */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Best Price Guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> No Advance Payment Needed
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 24/7 Front Desk Assistance
          </span>
        </div>
      </div>
    </section>
  );
}
