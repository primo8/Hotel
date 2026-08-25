import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Sparkles, Clock, Sun, GlassWater, ThermometerSun } from 'lucide-react';
import Button from '../common/Button';

export default function PoolSpotlight({ onBookStay }) {
  const poolFeatures = [
    { icon: ThermometerSun, title: "Heated Infinity Waters", desc: "Maintained at optimal 28°C / 82°F year-round." },
    { icon: Sun, title: "Private Sunbed Cabanas", desc: "Complimentary plush towels & shade umbrellas." },
    { icon: GlassWater, title: "Poolside Cocktail Bar", desc: "Signature smoothies, wines, and light salads." },
    { icon: Clock, title: "Extended Hours", desc: "Open daily from 6:00 AM until 10:00 PM." }
  ];

  return (
    <section className="py-20 lg:py-28 bg-surface-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text & Features (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-brand-light text-brand-blue border border-brand-blue/20 mb-3">
                <Waves className="w-3.5 h-3.5" />
                Wellness &amp; Relaxation
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-950 tracking-tight leading-tight">
                Relax &amp; Refresh at the Horizon Infinity Pool.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Drift away in our heated infinity pool overlooking the coastal skyline. Sip fresh coconut water or crafted artisan cocktails right from your lounger while the afternoon sun glimmers on the water.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {poolFeatures.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-brand-light text-brand-blue shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-navy-950">{feat.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="flex items-center gap-4 pt-4">
              <Button
                variant="primary"
                size="md"
                to="/facilities"
                showArrow
              >
                Explore Pool &amp; Cabanas
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={onBookStay}
              >
                Book Your Stay
              </Button>
            </div>
          </motion.div>

          {/* Right Image Composition (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {/* Primary Large Pool Image */}
            <div className="sm:col-span-2 rounded-3xl overflow-hidden shadow-luxury border-4 border-white img-zoom-container h-80 sm:h-96 relative">
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80"
                alt="Primos Heated Infinity Pool"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 text-white">
                <span className="text-xs text-brand-sky uppercase font-bold tracking-widest block">Main Pool</span>
                <span className="text-xl font-serif font-bold">Panoramic Infinity Deck</span>
              </div>
            </div>

            {/* Secondary Poolside Image 1 */}
            <div className="rounded-2xl overflow-hidden shadow-md border-2 border-white img-zoom-container h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80"
                alt="Luxury Daybed Cabanas"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-4 text-white text-xs font-semibold drop-shadow">
                Private Luxury Cabanas
              </div>
            </div>

            {/* Secondary Poolside Image 2 */}
            <div className="rounded-2xl overflow-hidden shadow-md border-2 border-white img-zoom-container h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80"
                alt="Sunset Cocktail by the Pool"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-4 text-white text-xs font-semibold drop-shadow">
                Sunset Poolside Service
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
