import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import QuickBookingBar from '../components/home/QuickBookingBar';
import WelcomeSection from '../components/home/WelcomeSection';
import RoomsPreview from '../components/home/RoomsPreview';
import FacilitiesGrid from '../components/home/FacilitiesGrid';
import VideoShowcase from '../components/home/VideoShowcase';
import PoolSpotlight from '../components/home/PoolSpotlight';
import DiningSpotlight from '../components/home/DiningSpotlight';
import FamilySpotlight from '../components/home/FamilySpotlight';
import Testimonials from '../components/home/Testimonials';
import CtaBanner from '../components/home/CtaBanner';

export default function Home({
  onOpenBooking,
  onOpenVideo,
  onSelectRoom,
  onBookRoom,
  onSearchRates
}) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      {/* 1. Cinematic Hero Section */}
      <Hero
        onOpenBooking={onOpenBooking}
        onOpenVideo={onOpenVideo}
      />

      {/* 2. Quick Booking Bar */}
      <QuickBookingBar
        onSearch={onSearchRates}
      />

      {/* 3. Welcome & Story */}
      <WelcomeSection />

      {/* 4. Rooms & Suites Showcase */}
      <RoomsPreview
        onSelectRoom={onSelectRoom}
        onBookRoom={onBookRoom}
      />

      {/* 5. 12 Hotel Facilities Grid */}
      <FacilitiesGrid />

      {/* 6. Cinematic Video Banner */}
      <VideoShowcase
        onOpenVideo={onOpenVideo}
      />

      {/* 7. Dedicated Infinity Pool Spotlight */}
      <PoolSpotlight
        onBookStay={onOpenBooking}
      />

      {/* 8. Dining & Sky Bar Split Section */}
      <DiningSpotlight />

      {/* 9. Playground & Family Section */}
      <FamilySpotlight />

      {/* 10. Guest Testimonials Carousel */}
      <Testimonials />

      {/* 11. Final Call To Action */}
      <CtaBanner
        onOpenBooking={onOpenBooking}
      />
    </motion.main>
  );
}
