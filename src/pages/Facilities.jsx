import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Waves, UtensilsCrossed, Wine, Smile, Car, Palmtree, 
  Building2, Home, Wifi, ConciergeBell, Coffee, ShieldCheck, 
  Clock, CheckCircle2, ChevronRight, Sparkles, Play, CalendarCheck 
} from 'lucide-react';
import { HOTEL_FACILITIES } from '../data/hotelData';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';

export default function Facilities({ onOpenBooking, onOpenVideo }) {
  const [activeTab, setActiveTab] = useState('all');

  const mainFacilities = HOTEL_FACILITIES.slice(0, 8);
  const supportingServices = HOTEL_FACILITIES.slice(8);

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

  const scrollToFacility = (id) => {
    const el = document.getElementById(`facility-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-surface-light pt-24 pb-20"
    >
      {/* Page Hero */}
      <div className="relative bg-navy-950 text-white py-16 sm:py-24 overflow-hidden mb-12">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=80"
            alt="Primos Hotel Amenities"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-sky">Facilities &amp; Services</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            World-Class Resort Facilities
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-light">
            Indulge in unmatched leisure, fine dining, peaceful nature, and professional business venues tailored for extraordinary comfort.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quick Jump Bar */}
        <div className="mb-14 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-gold" /> Quick Jump:
            </span>
            {mainFacilities.map((f) => (
              <button
                key={f.id}
                onClick={() => scrollToFacility(f.id)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-brand-blue hover:text-white transition cursor-pointer"
              >
                {f.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* In-Depth Major Facilities Sections */}
        <div className="space-y-16 sm:space-y-24">
          {mainFacilities.map((facility, idx) => {
            const isEven = idx % 2 === 1;
            const Icon = iconMap[facility.icon] || Waves;

            return (
              <div
                key={facility.id}
                id={`facility-${facility.id}`}
                className="scroll-mt-28 bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-luxury p-6 sm:p-10"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}>
                  
                  {/* Visual Media Column (6 cols) */}
                  <div className={`lg:col-span-6 space-y-4 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative rounded-2xl overflow-hidden shadow-md img-zoom-container h-72 sm:h-96">
                      <img
                        src={facility.image}
                        alt={facility.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                        <span className="text-xs font-semibold bg-navy-900/80 backdrop-blur-md px-3 py-1 rounded-full">
                          {facility.category}
                        </span>
                        {facility.id === 'pool' && (
                          <button
                            onClick={onOpenVideo}
                            className="inline-flex items-center gap-1.5 text-xs font-bold bg-gold/90 text-navy-950 px-3 py-1 rounded-full hover:scale-105 transition"
                          >
                            <Play className="w-3 h-3 fill-navy-950" /> Tour Film
                          </button>
                        )}
                      </div>
                    </div>

                    {facility.secondaryImage && (
                      <div className="hidden sm:grid grid-cols-2 gap-3">
                        <div className="rounded-xl overflow-hidden h-32 img-zoom-container">
                          <img
                            src={facility.secondaryImage}
                            alt={`${facility.title} secondary`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex flex-col justify-center">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Service Hours</span>
                          <span className="text-xs font-semibold text-navy-900 mt-1">{facility.hours}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content Column (6 cols) */}
                  <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-brand-light text-brand-blue shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-blue block">
                          {facility.category}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950">
                          {facility.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-base text-slate-600 leading-relaxed">
                      {facility.description}
                    </p>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                      <Clock className="w-4 h-4 text-brand-blue shrink-0" />
                      <span>{facility.hours}</span>
                    </div>

                    {/* Inclusions / Highlights Checklist */}
                    <div>
                      <h4 className="text-xs font-bold tracking-wider uppercase text-slate-700 mb-2.5">
                        Key Inclusions &amp; Highlights:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                        {facility.highlights.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action */}
                    <div className="pt-2">
                      <Button
                        variant="primary"
                        size="md"
                        icon={CalendarCheck}
                        onClick={onOpenBooking}
                      >
                        Reserve Your Stay
                      </Button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Supporting Services & Convenience Section */}
        <div className="mt-20 sm:mt-28">
          <SectionHeading
            badge="Hospitality &amp; Guest Services"
            title="Comprehensive Services for Seamless Stays"
            subtitle="Around-the-clock convenience and peace of mind included with every reservation."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {supportingServices.map((svc) => {
              const SvcIcon = iconMap[svc.icon] || Wifi;
              return (
                <div
                  key={svc.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-luxury hover:border-brand-blue/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3.5 rounded-2xl bg-brand-light text-brand-blue w-fit mb-4">
                      <SvcIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-navy-950 mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {svc.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>{svc.hours}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
