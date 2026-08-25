import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Clock, MessageSquare, 
  Send, ShieldCheck, HelpCircle, ChevronDown, 
  ChevronRight, Sparkles, CheckCircle2, BedDouble, 
  Calendar, Users, Printer 
} from 'lucide-react';
import { HOTEL_INFO, HOTEL_ROOMS, FAQS } from '../data/hotelData';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';

export default function Contact({ onShowToast }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const defaultOut = new Date();
  defaultOut.setDate(defaultOut.getDate() + 2);
  const defaultOutStr = defaultOut.toISOString().split('T')[0];

  // Booking Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    checkIn: todayStr,
    checkOut: defaultOutStr,
    adults: 2,
    children: 0,
    roomId: HOTEL_ROOMS[0].id,
    specialRequests: '',
    addOns: {
      breakfast: false,
      airportTransfer: false,
      lateCheckout: false,
    }
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voucher, setVoucher] = useState(null);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  const selectedRoom = HOTEL_ROOMS.find(r => r.id === formData.roomId) || HOTEL_ROOMS[0];

  // Calculate pricing
  const checkInDate = new Date(formData.checkIn);
  const checkOutDate = new Date(formData.checkOut);
  const diffTime = Math.max(1, checkOutDate - checkInDate);
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  const roomBaseTotal = selectedRoom.price * nights;
  const breakfastTotal = formData.addOns.breakfast ? 25 * (formData.adults + formData.children) * nights : 0;
  const airportTotal = formData.addOns.airportTransfer ? 75 : 0;
  const lateCheckoutTotal = formData.addOns.lateCheckout ? 40 : 0;
  const subtotal = roomBaseTotal + breakfastTotal + airportTotal + lateCheckoutTotal;
  const tax = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + tax;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleAddOnToggle = (key) => {
    setFormData(prev => ({
      ...prev,
      addOns: { ...prev.addOns, [key]: !prev.addOns[key] }
    }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Valid email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      newErrors.checkOut = "Check-out date must be after check-in";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const voucherRef = `PH-${Math.floor(100000 + Math.random() * 900000)}`;
      const voucherData = {
        ref: voucherRef,
        guestName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        room: selectedRoom.name,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        nights,
        guests: `${formData.adults} Adults${formData.children > 0 ? `, ${formData.children} Children` : ''}`,
        total: grandTotal,
        addOns: formData.addOns,
        specialRequests: formData.specialRequests,
        createdAt: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      };
      setVoucher(voucherData);
      if (onShowToast) {
        onShowToast({
          type: 'success',
          title: 'Reservation Request Received!',
          message: `Booking #${voucherRef} generated successfully. We look forward to welcoming you.`
        });
      }
    }, 900);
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
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80"
            alt="Primos Hotel Reception"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-sky">Contact &amp; Reservations</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            Contact Us &amp; Reserve Online
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-light">
            Our 24/7 dedicated concierge desk is at your service. Reserve your suite or get in touch for custom events, dining inquiries, and special requests.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 24/7 Reception Banner */}
        <div className="bg-navy-900 text-white rounded-3xl p-6 sm:p-8 mb-12 border border-white/10 shadow-luxury flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 rounded-2xl bg-brand-blue/30 text-gold flex items-center justify-center shrink-0 border border-brand-blue/50">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-brand-sky block">
                Dedicated Hospitality
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                24/7 Front Desk &amp; Concierge Desk
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Always available for late check-ins, valet assistance, private dining requests, and local recommendations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`tel:${HOTEL_INFO.phone.replace(/[^0-9+]/g, '')}`}
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-brand-sky" /> Call Front Desk
            </a>
            <a
              href={HOTEL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition shadow-md"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
        </div>

        {/* Main Grid: Reservation Form (7 cols) + Contact Details & Map (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-20">
          
          {/* Reservation Engine Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-luxury">
            {voucher ? (
              /* Voucher Confirmation view */
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Reservation Confirmed
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950 mt-2">
                    Thank You, {voucher.guestName}!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Your digital reservation voucher has been created and logged with front desk.
                  </p>
                </div>

                <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-3xl p-6 relative">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Voucher Ref</span>
                      <h4 className="text-lg font-mono font-bold text-brand-blue">{voucher.ref}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Status</span>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full block">Guaranteed</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                    <div>
                      <span className="text-slate-400 block">Suite</span>
                      <strong className="text-slate-800 font-semibold">{voucher.room}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Stay Duration</span>
                      <strong className="text-slate-800 font-semibold">{voucher.nights} Nights ({voucher.checkIn} to {voucher.checkOut})</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Guest Information</span>
                      <strong className="text-slate-800 font-semibold">{voucher.guests}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Total Stay Rate</span>
                      <strong className="text-navy-950 font-bold text-base font-serif">${voucher.total}</strong>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-3 text-[11px] text-slate-500">
                    Pay upon check-in. Free cancellation up to 48 hours before arrival.
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center pt-2">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setVoucher(null)}
                  >
                    Make Another Booking
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    icon={Printer}
                    onClick={() => window.print()}
                  >
                    Print Voucher
                  </Button>
                </div>
              </div>
            ) : (
              /* Active Booking Form */
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-light text-brand-blue border border-brand-blue/20 mb-2">
                    <BedDouble className="w-3.5 h-3.5" />
                    Online Reservation Engine
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950">
                    Request a Suite Reservation
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Fill out your dates and requirements below for instant confirmation.
                  </p>
                </div>

                {/* 1. Room Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Room or Apartment Selection
                  </label>
                  <select
                    value={formData.roomId}
                    onChange={(e) => handleInputChange('roomId', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium text-sm focus:ring-2 focus:ring-brand-blue outline-none transition"
                  >
                    {HOTEL_ROOMS.map(r => (
                      <option key={r.id} value={r.id}>
                        {r.name} — ${r.price}/night ({r.size})
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      min={todayStr}
                      value={formData.checkIn}
                      onChange={(e) => handleInputChange('checkIn', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium text-sm focus:ring-2 focus:ring-brand-blue outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      min={formData.checkIn || todayStr}
                      value={formData.checkOut}
                      onChange={(e) => handleInputChange('checkOut', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue outline-none transition ${
                        errors.checkOut ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {errors.checkOut && <p className="text-xs text-rose-500 mt-1">{errors.checkOut}</p>}
                  </div>
                </div>

                {/* 3. Guests */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Adults
                    </label>
                    <select
                      value={formData.adults}
                      onChange={(e) => handleInputChange('adults', parseInt(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium text-sm focus:ring-2 focus:ring-brand-blue outline-none transition"
                    >
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Adult' : 'Adults'}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Children (0-12 yrs)
                    </label>
                    <select
                      value={formData.children}
                      onChange={(e) => handleInputChange('children', parseInt(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium text-sm focus:ring-2 focus:ring-brand-blue outline-none transition"
                    >
                      {[0, 1, 2, 3, 4].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 4. Guest Details */}
                <div className="space-y-4 pt-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Guest Information
                  </label>

                  <div>
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue outline-none transition ${
                        errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="email"
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue outline-none transition ${
                          errors.email ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number *"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue outline-none transition ${
                          errors.phone ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <textarea
                      rows={2}
                      placeholder="Special Requests (e.g. Early check-in, high floor, anniversary setup, dietary preferences)"
                      value={formData.specialRequests}
                      onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-brand-blue outline-none transition resize-none"
                    />
                  </div>
                </div>

                {/* 5. Addons */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Enhance Your Stay
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={formData.addOns.breakfast}
                          onChange={() => handleAddOnToggle('breakfast')}
                          className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                        />
                        <span className="text-xs font-semibold text-slate-800">Artisan Gourmet Breakfast Buffet</span>
                      </div>
                      <span className="text-xs font-bold text-navy-900">+$25/person/day</span>
                    </label>

                    <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={formData.addOns.airportTransfer}
                          onChange={() => handleAddOnToggle('airportTransfer')}
                          className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                        />
                        <span className="text-xs font-semibold text-slate-800">Private Airport Chauffeur Pickup</span>
                      </div>
                      <span className="text-xs font-bold text-navy-900">+$75 flat</span>
                    </label>
                  </div>
                </div>

                {/* Pricing Summary Box */}
                <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200/80 space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Stay Duration:</span>
                    <span className="font-semibold text-slate-800">{nights} {nights === 1 ? 'Night' : 'Nights'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal + Taxes:</span>
                    <span className="font-semibold text-slate-800">${grandTotal}</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 flex justify-between items-baseline text-navy-950 font-bold">
                    <span className="text-sm">Total Estimated Rate:</span>
                    <span className="text-2xl font-serif text-brand-blue">${grandTotal}</span>
                  </div>
                </div>

                {/* Submit CTA */}
                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  loading={isSubmitting}
                  className="w-full shadow-glow-gold"
                >
                  Request a Reservation
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Cards + Interactive Map (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Details Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-luxury space-y-5">
              <h3 className="text-xl font-serif font-bold text-navy-950 border-b border-slate-200 pb-3">
                Hotel Concierge &amp; Location
              </h3>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-brand-light text-brand-blue shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-slate-400 block">Address</span>
                    <span className="text-slate-800 font-medium leading-relaxed block">{HOTEL_INFO.address}</span>
                    <span className="text-xs text-brand-blue font-mono mt-0.5 block">{HOTEL_INFO.coordinates}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-brand-light text-brand-blue shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-slate-400 block">Telephone Inquiries</span>
                    <a href={`tel:${HOTEL_INFO.phone.replace(/[^0-9+]/g, '')}`} className="text-navy-900 font-bold hover:text-brand-blue block">
                      {HOTEL_INFO.phone}
                    </a>
                    <span className="text-xs text-slate-500">Reception Desk: {HOTEL_INFO.receptionPhone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-brand-light text-brand-blue shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-slate-400 block">Email Inquiries</span>
                    <a href={`mailto:${HOTEL_INFO.email}`} className="text-navy-900 font-semibold hover:text-brand-blue block">
                      {HOTEL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-slate-400 block">Instant Chat</span>
                    <a
                      href={HOTEL_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-bold hover:underline block"
                    >
                      Connect on WhatsApp Concierge
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-luxury overflow-hidden">
              <h4 className="text-sm font-serif font-bold text-navy-950 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-blue" /> Resort Map &amp; Arrival
              </h4>
              <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-slate-200 border border-slate-200">
                <iframe
                  title="Primos Hotel Resort Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105912.86873539828!2d-118.52848972584285!3d34.02047915998634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2a4d33454b523%3A0x6a0a0344d9f10927!2sSanta%20Monica%2C%20CA!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span>Direct beach access • Valet parking bay</span>
                <span className="text-brand-blue font-semibold">Get Directions</span>
              </div>
            </div>

          </div>
        </div>

        {/* Frequently Asked Questions Accordion Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200 shadow-luxury">
          <SectionHeading
            badge="Frequently Asked Questions"
            title="Everything You Need to Know"
            subtitle="Clear answers regarding our reservation procedures, amenities, and hotel policies."
          />

          <div className="max-w-3xl mx-auto mt-10 divide-y divide-slate-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-2 focus:outline-none group cursor-pointer"
                  >
                    <span className="font-serif font-bold text-base sm:text-lg text-navy-950 group-hover:text-brand-blue transition-colors">
                      {faq.question}
                    </span>
                    <div className={`p-1.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-brand-blue group-hover:text-white transition-all ${
                      isOpen ? 'rotate-180 bg-brand-blue text-white' : ''
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-slate-600 leading-relaxed pt-2 pb-3">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
