import React from 'react';
import { motion } from 'framer-motion';
import { 
  Waves, UtensilsCrossed, Wine, Smile, Car, Palmtree, 
  Building2, Home, Wifi, ConciergeBell, Coffee, ShieldCheck, 
  ArrowUpRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOTEL_FACILITIES } from '../../data/hotelData';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function FacilitiesGrid() {
  const iconMap = {
    Waves: Waves,
    UtensilsCrossed: UtensilsCrossed,
    Wine: Wine,
    Smile: Smile,
    Car: Car,
    Palmtree: Palmtree,
    Building2: Building2,
    Home: Home,
    Wifi: Wifi,
    ConciergeBell: ConciergeBell,
    Coffee: Coffee,
    ShieldCheck: ShieldCheck,
  };

  return (
    <section className="py-20 lg:py-28 bg-navy-950 text-white relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-blue/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-gold/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            badge="World-Class Amenities"
            title="Designed for Every Moment of Your Stay"
            subtitle="Explore our comprehensive suite of 12 luxury hotel amenities engineered to elevate your holiday and business journey."
            dark={true}
          />
        </div>

        {/* 12 Facilities Modern Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {HOTEL_FACILITIES.map((facility, idx) => {
            const IconComp = iconMap[facility.icon] || Waves;
            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative bg-navy-900/90 rounded-3xl overflow-hidden border border-white/10 shadow-luxury hover:border-brand-blue/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo Header */}
                <div className="relative h-44 w-full overflow-hidden bg-navy-950">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                  
                  {/* Floating Icon Box */}
                  <div className="absolute bottom-3 left-4 p-2.5 rounded-xl bg-navy-950/90 text-gold backdrop-blur-md border border-white/15 shadow-md group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 pt-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-sky block mb-1">
                      {facility.category}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-white mb-2 group-hover:text-brand-sky transition-colors">
                      {facility.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4">
                      {facility.description}
                    </p>
                  </div>

                  {/* Card Bottom Link */}
                  <Link
                    to="/facilities"
                    className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-gold transition-colors"
                  >
                    <span>Explore details</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Button
            variant="gold"
            size="lg"
            to="/facilities"
            showArrow
          >
            View Complete Facilities Catalog
          </Button>
        </div>
      </div>
    </section>
  );
}
