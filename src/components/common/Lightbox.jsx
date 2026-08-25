import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Tag } from 'lucide-react';

export default function Lightbox({
  isOpen,
  onClose,
  items = [],
  currentIndex = 0,
  setCurrentIndex,
}) {
  const currentItem = items[currentIndex] || null;

  const handlePrev = useCallback(() => {
    if (items.length > 0) {
      setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    }
  }, [items.length, setCurrentIndex]);

  const handleNext = useCallback(() => {
    if (items.length > 0) {
      setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }
  }, [items.length, setCurrentIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentItem) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 md:p-8 bg-navy-950/95 backdrop-blur-2xl">
        {/* Top Control Bar */}
        <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-navy-950 to-transparent">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-blue/30 text-brand-sky border border-brand-blue/40 flex items-center gap-1.5">
              <Tag className="w-3 h-3" /> {currentItem.category || 'Resort'}
            </span>
            <span className="text-sm font-medium text-slate-300">
              {currentIndex + 1} <span className="text-slate-500">/</span> {items.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prev / Next Buttons */}
        {items.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3.5 rounded-full bg-navy-900/80 text-white hover:bg-brand-blue border border-white/10 transition-all shadow-xl hover:scale-105 focus:outline-none"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3.5 rounded-full bg-navy-900/80 text-white hover:bg-brand-blue border border-white/10 transition-all shadow-xl hover:scale-105 focus:outline-none"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Active Image with Animation */}
        <div className="relative max-w-5xl max-h-[78vh] w-full h-full flex flex-col items-center justify-center">
          <motion.div
            key={currentItem.id || currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative max-h-[70vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
          >
            <img
              src={currentItem.image}
              alt={currentItem.title}
              className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
            />
          </motion.div>

          {/* Caption & Title */}
          <div className="mt-4 text-center max-w-2xl px-4">
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-1">
              {currentItem.title}
            </h3>
            {currentItem.caption && (
              <p className="text-sm text-slate-300 leading-relaxed">
                {currentItem.caption}
              </p>
            )}
          </div>
        </div>

        {/* Thumbnail Preview Bar at Bottom */}
        {items.length > 1 && (
          <div className="absolute bottom-4 inset-x-0 z-20 flex items-center justify-center gap-2 px-4 overflow-x-auto no-scrollbar py-2">
            {items.map((item, idx) => (
              <button
                key={item.id || idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                  idx === currentIndex
                    ? 'border-gold scale-105 shadow-glow-gold'
                    : 'border-white/20 opacity-50 hover:opacity-100'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
