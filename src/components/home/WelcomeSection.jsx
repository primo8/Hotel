import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Award, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import Button from '../common/Button';

export default function WelcomeSection() {
  const perks = [
    { title: "Personalized 24/7 Concierge", desc: "Tailored itineraries, private dining bookings, and attentive care." },
    { title: "Prime Oceanfront & Skyline Setting", desc: "Spectacular sunset vistas with serene botanical gardens." },
    { title: "Award-Winning Culinary Experiences", desc: "Farm-to-table breakfast and world-class evening cocktails." },
    { title: "Modern Wellness & Family Facilities", desc: "Heated infinity pool, supervised kids club, and zen lawns." }
  ];

  return (
    <section className="py-20 lg:py-28 bg-surface-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Composition with Parallax/Floating Badge (6 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury border-4 border-white img-zoom-container">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
                alt="Primos Hotel Grand Facade"
                className="w-full h-[460px] sm:h-[540px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-brand-blue/80 backdrop-blur-md mb-2 inline-block">
                  Coastal Oasis
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold">Unrivaled 5-Star Hospitality</h3>
              </div>
            </div>

            {/* Floating Experience Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 sm:-right-6 bg-navy-900 text-white p-5 rounded-2xl shadow-luxury-hover border border-white/20 max-w-[240px] hidden sm:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-gold/20 text-gold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-300 uppercase tracking-wider block">Excellence</span>
                  <span className="text-base font-serif font-bold text-white">Certified Resort</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-tight">
                Voted premier coastal hospitality destination for 2026.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Hospitality Content (6 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-brand-light text-brand-blue border border-brand-blue/20 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                Welcome to Primos Hotel
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-950 tracking-tight leading-tight">
                Where Timeless Refinement Meets Coastal Serenity.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Discover a peaceful haven enveloped by modern comfort, elegant architecture, and attentive hospitality. Whether you are traveling for a corporate summit, celebrating a romantic escape, or enjoying a cherished family holiday, Primos Hotel delivers an unforgettable bespoke experience.
            </p>

            {/* Perks List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {perks.map((perk, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-brand-blue/40 transition">
                  <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-navy-900 leading-snug">{perk.title}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-4 pt-4">
              <Button
                variant="primary"
                size="md"
                to="/facilities"
                showArrow
              >
                Discover Our Story &amp; Amenities
              </Button>
              <Button
                variant="secondary"
                size="md"
                to="/rooms"
              >
                View Rooms
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
