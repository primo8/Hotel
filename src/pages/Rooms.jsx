import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BedDouble, Users, Maximize2, Sparkles, Compass, 
  Check, Star, CalendarCheck, Eye, SlidersHorizontal,
  Wifi, Tv, Wind, Coffee, ShieldCheck, ChevronRight 
} from 'lucide-react';
import { HOTEL_ROOMS } from '../data/hotelData';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';

export default function Rooms({ onSelectRoom, onBookRoom }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high', 'capacity'

  const categories = ['All', 'Rooms', 'Suites', 'Apartments', 'Family', 'Executive'];

  const filteredRooms = useMemo(() => {
    let result = [...HOTEL_ROOMS];

    if (activeCategory !== 'All') {
      result = result.filter(room => room.category === activeCategory);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'capacity') {
      result.sort((a, b) => b.maxGuests - a.maxGuests);
    }

    return result;
  }, [activeCategory, sortBy]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-surface-light pt-24 pb-20"
    >
      {/* Page Hero Header */}
      <div className="relative bg-navy-950 text-white py-16 sm:py-24 overflow-hidden mb-12">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2000&q=80"
            alt="Primos Hotel Luxury Accommodations"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-sky">Rooms &amp; Suites</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            Rooms, Suites &amp; Apartments
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-light">
            Each space is crafted with timeless architectural elegance, soothing natural textures, and spa-grade amenities to ensure restorative sanctuary.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filter Tabs & Sort Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-brand-blue text-white shadow-luxury'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-brand-blue" /> Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-brand-blue outline-none transition"
            >
              <option value="featured">Featured Suites</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="capacity">Guest Capacity</option>
            </select>
          </div>
        </div>

        {/* Room Cards List / Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                key={room.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col justify-between"
              >
                {/* Photo & Image Switcher */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-slate-900">
                  <img
                    src={room.heroImage}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-navy-900/80 text-white backdrop-blur-md border border-white/20">
                      {room.category}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-900 flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{room.rating}</span>
                    <span className="text-[10px] text-slate-500">({room.reviewsCount})</span>
                  </div>

                  {/* Price Tag */}
                  <div className="absolute bottom-4 left-4 bg-navy-950/90 backdrop-blur-md px-4 py-2 rounded-2xl text-white border border-white/15">
                    <span className="text-[10px] uppercase tracking-wider text-slate-300 block">From</span>
                    <span className="text-2xl font-serif font-bold text-gold">${room.price}</span>
                    <span className="text-xs text-slate-300"> / night</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-navy-950 mb-2 group-hover:text-brand-blue transition-colors">
                      {room.name}
                    </h2>

                    <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                      {room.description}
                    </p>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 mb-5">
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        <span className="truncate">{room.size.split('/')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        <span className="truncate">{room.bed.split('+')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        <span className="truncate">{room.guests.split('(')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        <span className="truncate">{room.view.split('&')[0]}</span>
                      </div>
                    </div>

                    {/* Features checklist (First 3) */}
                    <div className="space-y-1.5 mb-6 text-xs text-slate-600">
                      {room.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onSelectRoom(room)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-brand-blue transition-colors p-2 rounded-xl hover:bg-brand-light cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Full Specs &amp; Gallery</span>
                    </button>

                    <Button
                      variant="primary"
                      size="sm"
                      icon={CalendarCheck}
                      onClick={() => onBookRoom(room)}
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Guaranteed Inclusions Banner */}
        <div className="mt-16 bg-navy-950 text-white rounded-3xl p-8 sm:p-10 border border-white/10 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-brand-blue/20 text-gold shrink-0 mx-auto sm:mx-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-white">Direct Booking Guarantee</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Enjoy the lowest prices guaranteed with complimentary room upgrade upon arrival when available.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-brand-blue/20 text-gold shrink-0 mx-auto sm:mx-0">
                <Wifi className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-white">High-Speed Fiber Wi-Fi</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Unlimited 500 Mbps internet access across all rooms, suites, balconies, and pool deck.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-brand-blue/20 text-gold shrink-0 mx-auto sm:mx-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-white">Daily Housekeeping &amp; Turndown</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Organic aromatherapy room mist, plush bathrobes, and fresh Egyptian cotton linens.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
