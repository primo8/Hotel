import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, BedDouble, Search, Sparkles } from 'lucide-react';
import { HOTEL_ROOMS } from '../../data/hotelData';
import Button from '../common/Button';

export default function QuickBookingBar({ onSearch }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const defaultOut = new Date();
  defaultOut.setDate(defaultOut.getDate() + 3);
  const defaultOutStr = defaultOut.toISOString().split('T')[0];

  const [searchParams, setSearchParams] = useState({
    checkIn: todayStr,
    checkOut: defaultOutStr,
    adults: 2,
    children: 0,
    roomId: HOTEL_ROOMS[0].id,
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchParams);
    }
  };

  return (
    <div id="quick-booking-bar" className="relative z-20 -mt-8 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-3xl p-4 sm:p-6 lg:p-7 shadow-luxury-hover border border-white/80"
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-navy-950">
              Check Live Room Availability &amp; Best Rates
            </span>
          </div>
          <span className="text-xs text-slate-500 hidden sm:inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-gold" /> Guaranteed Lowest Online Price
          </span>
        </div>

        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-end">
          
          {/* Check-In */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-500 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-blue" /> Check-In
            </label>
            <input
              type="date"
              min={todayStr}
              value={searchParams.checkIn}
              onChange={(e) => setSearchParams({ ...searchParams, checkIn: e.target.value })}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-brand-blue focus:bg-white outline-none transition shadow-inner"
            />
          </div>

          {/* Check-Out */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-500 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-blue" /> Check-Out
            </label>
            <input
              type="date"
              min={searchParams.checkIn || todayStr}
              value={searchParams.checkOut}
              onChange={(e) => setSearchParams({ ...searchParams, checkOut: e.target.value })}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-brand-blue focus:bg-white outline-none transition shadow-inner"
            />
          </div>

          {/* Guests (Adults + Kids) */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-500 mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-brand-blue" /> Guests
            </label>
            <select
              value={`${searchParams.adults}-${searchParams.children}`}
              onChange={(e) => {
                const [a, c] = e.target.value.split('-').map(Number);
                setSearchParams({ ...searchParams, adults: a, children: c });
              }}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-brand-blue focus:bg-white outline-none transition shadow-inner"
            >
              <option value="1-0">1 Adult</option>
              <option value="2-0">2 Adults</option>
              <option value="2-1">2 Adults, 1 Child</option>
              <option value="2-2">2 Adults, 2 Children</option>
              <option value="3-0">3 Adults</option>
              <option value="4-2">4 Adults, 2 Children</option>
            </select>
          </div>

          {/* Room Type */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-bold tracking-wider uppercase text-slate-500 mb-1.5 flex items-center gap-1.5">
              <BedDouble className="w-3.5 h-3.5 text-brand-blue" /> Room Preference
            </label>
            <select
              value={searchParams.roomId}
              onChange={(e) => setSearchParams({ ...searchParams, roomId: e.target.value })}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-brand-blue focus:bg-white outline-none transition shadow-inner"
            >
              {HOTEL_ROOMS.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} (${room.price})
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <div className="lg:col-span-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={Search}
              className="w-full py-3.5"
            >
              Search Rates
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
