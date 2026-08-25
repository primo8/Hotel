import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import Toast from './components/common/Toast';
import VideoModal from './components/common/VideoModal';
import RoomDetailModal from './components/common/RoomDetailModal';
import BookingModal from './components/common/BookingModal';

import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Facilities from './pages/Facilities';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function AppContent() {
  const navigate = useNavigate();

  // Global Modals State
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingInitialRoom, setBookingInitialRoom] = useState(null);
  const [bookingInitialData, setBookingInitialData] = useState({});

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const [selectedDetailRoom, setSelectedDetailRoom] = useState(null);
  const [isRoomDetailOpen, setIsRoomDetailOpen] = useState(false);

  // Global Toast
  const [toast, setToast] = useState(null);

  const handleOpenBooking = (room = null, initialData = {}) => {
    setBookingInitialRoom(room);
    setBookingInitialData(initialData);
    setIsBookingModalOpen(true);
  };

  const handleOpenRoomDetail = (room) => {
    setSelectedDetailRoom(room);
    setIsRoomDetailOpen(true);
  };

  const handleBookFromDetail = (room) => {
    setIsRoomDetailOpen(false);
    handleOpenBooking(room);
  };

  const handleSearchRates = (searchParams) => {
    handleOpenBooking(null, searchParams);
  };

  const showToast = (toastObj) => {
    setToast(toastObj);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      
      {/* Sticky Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Content Area */}
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                onOpenBooking={() => handleOpenBooking()}
                onOpenVideo={() => setIsVideoModalOpen(true)}
                onSelectRoom={handleOpenRoomDetail}
                onBookRoom={(room) => handleOpenBooking(room)}
                onSearchRates={handleSearchRates}
              />
            }
          />
          <Route
            path="/rooms"
            element={
              <Rooms
                onSelectRoom={handleOpenRoomDetail}
                onBookRoom={(room) => handleOpenBooking(room)}
              />
            }
          />
          <Route
            path="/facilities"
            element={
              <Facilities
                onOpenBooking={() => handleOpenBooking()}
                onOpenVideo={() => setIsVideoModalOpen(true)}
              />
            }
          />
          <Route
            path="/gallery"
            element={<Gallery />}
          />
          <Route
            path="/contact"
            element={
              <Contact
                onShowToast={showToast}
              />
            }
          />
          {/* Catch-all fallback */}
          <Route
            path="*"
            element={
              <Home
                onOpenBooking={() => handleOpenBooking()}
                onOpenVideo={() => setIsVideoModalOpen(true)}
                onSelectRoom={handleOpenRoomDetail}
                onBookRoom={(room) => handleOpenBooking(room)}
                onSearchRates={handleSearchRates}
              />
            }
          />
        </Routes>
      </div>

      {/* Multi-Column Footer */}
      <Footer onShowToast={showToast} />

      {/* Global Modals */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialRoom={bookingInitialRoom}
        initialData={bookingInitialData}
        onSuccess={(voucher) => {
          showToast({
            type: 'success',
            title: 'Booking Confirmed!',
            message: `Reservation #${voucher.ref} confirmed. Check email for voucher.`
          });
        }}
      />

      <RoomDetailModal
        isOpen={isRoomDetailOpen}
        onClose={() => setIsRoomDetailOpen(false)}
        room={selectedDetailRoom}
        onBookRoom={handleBookFromDetail}
      />

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="PRIMOS HOTEL & RESORT — 4K Tour Experience"
      />

      <Toast
        toast={toast}
        onClose={() => setToast(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
