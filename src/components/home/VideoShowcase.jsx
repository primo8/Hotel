import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Volume2 } from 'lucide-react';
import Button from '../common/Button';

export default function VideoShowcase({ onOpenVideo }) {
  return (
    <section className="relative py-28 lg:py-36 bg-navy-950 text-white overflow-hidden">
      {/* Background High Definition Visual */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2000&q=85"
          alt="Primos Hotel Resort Aerial View"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/90" />
        <div className="absolute inset-0 bg-navy-950/40" />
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
          <span>Cinematic Hotel Tour</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight uppercase leading-tight mb-6 max-w-3xl"
        >
          More Than a Hotel — <br />
          <span className="text-gold-gradient italic font-normal">An Unforgettable Experience.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed mb-10"
        >
          Immerse yourself in 4K aerial tours, private suite walkthroughs, and sunset oceanfront views before you even arrive.
        </motion.p>

        {/* Large Play Button with Ripple Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mb-6"
        >
          {/* Animated Glow Rings */}
          <div className="absolute inset-0 rounded-full bg-gold/20 animate-ping opacity-75" />
          <div className="absolute -inset-3 rounded-full bg-gold/10 blur-md" />

          <button
            onClick={onOpenVideo}
            className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-navy-950 flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-4 focus:ring-gold/50"
            aria-label="Play 4K Hotel Video"
          >
            <Play className="w-10 h-10 sm:w-12 sm:h-12 fill-navy-950 ml-1.5 group-hover:scale-110 transition-transform" />
          </button>
        </motion.div>

        <span className="text-xs text-slate-300 tracking-wider uppercase font-semibold flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-brand-sky" /> Click to Play 4K Video Tour
        </span>
      </div>
    </section>
  );
}
