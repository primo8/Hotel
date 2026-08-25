import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Palmtree, ShieldCheck, HeartHandshake, Sparkles, Users } from 'lucide-react';
import Button from '../common/Button';

export default function FamilySpotlight() {
  const familyHighlights = [
    { title: "Supervised Kids Club", desc: "Certified youth hosts lead creative arts & crafts and storytelling." },
    { title: "Eco-Friendly Outdoor Play Park", desc: "Custom wooden adventure forts, safe soft turf, and swings." },
    { title: "Botanical Zen Gardens", desc: "2-acre tranquil strolling paths, koi ponds, and picnic lawns." },
    { title: "Dedicated Family Suites", desc: "Spacious multi-bedroom rooms equipped with cribs and game consoles." }
  ];

  return (
    <section className="py-20 lg:py-28 bg-surface-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: 2-Image Staggered Mosaic (6 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 grid grid-cols-2 gap-4 relative"
          >
            {/* Playground Image */}
            <div className="rounded-3xl overflow-hidden shadow-luxury border-4 border-white img-zoom-container h-80 relative">
              <img
                src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80"
                alt="Kids Adventure Playground"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 text-white text-xs font-bold">
                Adventure Playground
              </div>
            </div>

            {/* Botanical Garden Image (offset down) */}
            <div className="rounded-3xl overflow-hidden shadow-luxury border-4 border-white img-zoom-container h-80 translate-y-6 relative">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80"
                alt="Lush Botanical Garden"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 text-white text-xs font-bold">
                Botanical Zen Park
              </div>
            </div>
          </motion.div>

          {/* Right: Content (6 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-brand-light text-brand-blue border border-brand-blue/20 mb-3">
                <Smile className="w-3.5 h-3.5" />
                Family Sanctuary
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-950 tracking-tight leading-tight">
                A Place for Everyone.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We believe luxury should be warm, inclusive, and joyous for every generation. Parents can indulge in tranquil poolside relaxation while children embark on safe, supervised adventures across our private gardens and playground.
            </p>

            {/* Highlights List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {familyHighlights.map((hl, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-2 mb-1 text-brand-blue">
                    <ShieldCheck className="w-4 h-4 text-brand-blue" />
                    <h4 className="text-xs font-bold text-navy-950">{hl.title}</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{hl.desc}</p>
                </div>
              ))}
            </div>

            {/* Action */}
            <div className="pt-4">
              <Button
                variant="primary"
                size="md"
                to="/facilities"
                showArrow
              >
                Discover Family Amenities
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
