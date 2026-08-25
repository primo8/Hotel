import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Wine, Clock, Sparkles, ChefHat, Music } from 'lucide-react';
import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';

export default function DiningSpotlight() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            badge="Gastronomy &amp; Spirits"
            title="The Azure Restaurant &amp; The Horizon Sky Bar"
            subtitle="An extraordinary culinary destination blending Mediterranean seafood, artisan steaks, fine wines, and rooftop sunset mixology."
          />
        </div>

        {/* Split Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          
          {/* Card 1: The Azure Restaurant */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group bg-surface-light rounded-3xl overflow-hidden border border-slate-200/80 shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col justify-between"
          >
            <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                alt="The Azure Fine Dining"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-brand-blue text-white shadow-md">
                  Fine Dining
                </span>
              </div>

              <div className="absolute bottom-4 left-6 text-white">
                <span className="text-xs text-brand-sky uppercase font-bold tracking-widest block">World Flavors</span>
                <h3 className="text-2xl font-serif font-bold">The Azure Restaurant</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-4 mb-6">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Experience a sensory feast created by acclaimed culinary masters. Savor fresh morning artisan pastries, exquisite lunches, and candlelit seafood dinners with organic seasonal harvests.
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs text-slate-700 pt-2">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200">
                    <ChefHat className="w-4 h-4 text-brand-blue" />
                    <span>Executive Chef Menus</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200">
                    <Clock className="w-4 h-4 text-brand-blue" />
                    <span>Breakfast, Lunch &amp; Dinner</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Dress Code: Smart Casual</span>
                <Button
                  variant="primary"
                  size="sm"
                  to="/facilities"
                  showArrow
                >
                  View Dining Details
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Card 2: The Horizon Sky Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group bg-navy-950 text-white rounded-3xl overflow-hidden border border-white/10 shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col justify-between"
          >
            <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black">
              <img
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80"
                alt="The Horizon Sky Lounge"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-gold text-navy-950 shadow-md">
                  Rooftop Lounge
                </span>
              </div>

              <div className="absolute bottom-4 left-6 text-white">
                <span className="text-xs text-gold uppercase font-bold tracking-widest block">Sunset Mixology</span>
                <h3 className="text-2xl font-serif font-bold">The Horizon Sky Bar</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-4 mb-6">
                <p className="text-sm text-slate-300 leading-relaxed">
                  Perched on the 9th floor, our rooftop bar pairs artisan mixology and rare vintage champagnes with panoramic ocean horizons and evening jazz rhythms.
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs text-slate-200 pt-2">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <Wine className="w-4 h-4 text-gold" />
                    <span>Signature Mixology</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <Music className="w-4 h-4 text-gold" />
                    <span>Live Acoustic &amp; Jazz</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Hours: 4:00 PM – 1:00 AM</span>
                <Button
                  variant="gold"
                  size="sm"
                  to="/facilities"
                  showArrow
                >
                  Explore Lounge
                </Button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
