import React from 'react';
import { motion } from 'framer-motion';
import { 
  BedDouble, Users, Maximize2, Sparkles, 
  ArrowRight, Eye, CalendarCheck, Star 
} from 'lucide-react';
import { HOTEL_ROOMS } from '../../data/hotelData';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function RoomsPreview({ onSelectRoom, onBookRoom }) {
  // Show featured 3-4 rooms on homepage
  const featuredRooms = HOTEL_ROOMS.slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <SectionHeading
            badge="Luxury Accommodations"
            title="Suites &amp; Apartments Curated for Rest"
            subtitle="Indulge in spacious layouts, premium Egyptian cotton linens, marble spa bathrooms, and sweeping vistas."
            align="left"
          />
          <div className="shrink-0">
            <Button
              variant="outline"
              size="md"
              to="/rooms"
              showArrow
            >
              View All 6 Room Types
            </Button>
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-10">
          {featuredRooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-surface-light rounded-3xl overflow-hidden border border-slate-200/80 shadow-luxury hover:shadow-luxury-hover hover:-translate-y-1.5 transition-all duration-500 flex flex-col"
            >
              {/* Image Container with Zoom & Badges */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-slate-900">
                <img
                  src={room.heroImage}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Category & Rating Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-navy-900/80 text-white backdrop-blur-md border border-white/20">
                    {room.category}
                  </span>
                </div>

                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{room.rating}</span>
                </div>

                {/* Price Pill Floating */}
                <div className="absolute bottom-4 left-4 bg-navy-950/90 backdrop-blur-md px-4 py-2 rounded-2xl text-white border border-white/15">
                  <span className="text-[10px] uppercase tracking-wider text-slate-300 block">From</span>
                  <span className="text-xl font-serif font-bold text-gold">${room.price}</span>
                  <span className="text-xs text-slate-300"> / night</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-navy-950 mb-2 group-hover:text-brand-blue transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2 mb-5 leading-relaxed">
                    {room.description}
                  </p>

                  {/* Room Specs */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-200/80 text-xs text-slate-600 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-brand-blue" />
                      <span className="truncate">{room.size.split('/')[0]}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="w-3.5 h-3.5 text-brand-blue" />
                      <span className="truncate">{room.bed.split(' ')[1] || 'King Bed'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-brand-blue" />
                      <span className="truncate">{room.guests.split('(')[0]}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => onSelectRoom(room)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-brand-blue transition-colors p-2 rounded-xl hover:bg-brand-light cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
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
        </div>
      </div>
    </section>
  );
}
