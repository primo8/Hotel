import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../../data/hotelData';
import SectionHeading from '../common/SectionHeading';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 lg:py-28 bg-navy-950 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/15 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            badge="Guest Stories"
            title="Cherished Memories from Our Guests"
            subtitle="Read verified reviews from discerning travelers who have experienced the warmth and luxury of Primos Hotel."
            dark={true}
          />
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-navy-900/90 border border-white/15 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
            
            {/* Large Quote Mark */}
            <div className="absolute top-6 right-8 text-white/10 pointer-events-none">
              <Quote className="w-20 h-20" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1.5">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-slate-300 uppercase tracking-widest">
                    Verified Stay • {current.date}
                  </span>
                </div>

                {/* Title & Comment */}
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-white leading-snug">
                  "{current.title}"
                </h3>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
                  {current.comment}
                </p>

                {/* Author Info */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-gold shadow-md"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-base sm:text-lg text-white flex items-center gap-2">
                        {current.name}
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 inline" />
                      </h4>
                      <span className="text-xs text-brand-sky block">{current.role}</span>
                      <span className="text-[11px] text-slate-400">{current.location}</span>
                    </div>
                  </div>

                  {/* Desktop Controls */}
                  <div className="hidden sm:flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      className="p-3 rounded-full bg-white/10 hover:bg-brand-blue text-white transition-colors focus:outline-none"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-3 rounded-full bg-white/10 hover:bg-brand-blue text-white transition-colors focus:outline-none"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots indicator */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-8 bg-gold'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
