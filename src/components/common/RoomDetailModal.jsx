import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Check, Users, BedDouble, Maximize2, Compass, Layers, 
  Wifi, Tv, Wind, Coffee, Bath, ShieldCheck, Sparkles, CalendarCheck 
} from 'lucide-react';
import Button from './Button';

export default function RoomDetailModal({
  isOpen,
  onClose,
  room,
  onBookRoom
}) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  useEffect(() => {
    setSelectedPhotoIndex(0);
  }, [room]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !room) return null;

  const images = room.images || [room.heroImage];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-navy-950/80 backdrop-blur-md"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl my-auto border border-slate-200"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-navy-900/60 hover:bg-navy-900 text-white backdrop-blur-md transition-all shadow-md focus:outline-none"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Gallery Area */}
          <div className="relative h-64 sm:h-80 md:h-96 w-full bg-slate-900 overflow-hidden">
            <img
              src={images[selectedPhotoIndex] || room.heroImage}
              alt={room.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-black/20" />

            {/* Room Name and Category Badge */}
            <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-brand-blue text-white mb-2 inline-block shadow-md">
                  {room.category}
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white drop-shadow-md">
                  {room.name}
                </h2>
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-xs text-slate-300 uppercase tracking-widest block">Starting from</span>
                <span className="text-3xl font-serif font-bold text-gold">${room.price}</span>
                <span className="text-xs text-slate-300"> / night</span>
              </div>
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="absolute top-4 left-6 flex gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPhotoIndex(idx)}
                    className={`w-12 h-10 rounded-lg overflow-hidden border-2 transition-all shadow-md ${
                      idx === selectedPhotoIndex ? 'border-gold scale-105' : 'border-white/50 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto">
            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-brand-light text-brand-blue">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Room Size</span>
                  <span className="text-sm font-semibold text-slate-800">{room.size}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-brand-light text-brand-blue">
                  <BedDouble className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Bed Setup</span>
                  <span className="text-sm font-semibold text-slate-800">{room.bed}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-brand-light text-brand-blue">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Guests</span>
                  <span className="text-sm font-semibold text-slate-800">{room.guests}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-brand-light text-brand-blue">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">View & Floor</span>
                  <span className="text-sm font-semibold text-slate-800">{room.view}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-base font-serif font-bold text-navy-900 mb-2">Description & Ambience</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {room.description}
              </p>
            </div>

            {/* Features & Inclusions */}
            <div>
              <h3 className="text-base font-serif font-bold text-navy-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" /> Included Luxury Amenities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {room.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-700 bg-slate-50/60 p-2.5 rounded-xl border border-slate-100">
                    <Check className="w-4 h-4 text-brand-blue shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
            <div className="sm:hidden">
              <span className="text-xs text-slate-500 block">Starting from</span>
              <span className="text-2xl font-serif font-bold text-navy-900">${room.price}</span>
              <span className="text-xs text-slate-500"> / night</span>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <Button
                variant="secondary"
                size="md"
                onClick={onClose}
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="md"
                icon={CalendarCheck}
                onClick={() => {
                  onClose();
                  if (onBookRoom) onBookRoom(room);
                }}
              >
                Book This Room
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
