import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Calendar, Users, Check, Sparkles, BedDouble, 
  CreditCard, ShieldCheck, Car, Coffee, HeartHandshake,
  Download, Printer, CheckCircle2
} from 'lucide-react';
import { HOTEL_ROOMS } from '../../data/hotelData';
import Button from './Button';

export default function BookingModal({
  isOpen,
  onClose,
  initialRoom = null,
  initialData = {},
  onSuccess
}) {
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    roomId: initialRoom?.id || HOTEL_ROOMS[0].id,
    checkIn: initialData.checkIn || todayStr,
    checkOut: initialData.checkOut || tomorrowStr,
    adults: initialData.adults || 2,
    children: initialData.children || 0,
    fullName: '',
    email: '',
    phone: '',
    specialRequests: '',
    addOns: {
      breakfast: false,
      airportTransfer: false,
      lateCheckout: false,
    }
  });

  const [submittedVoucher, setSubmittedVoucher] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialRoom) {
      setFormData(prev => ({ ...prev, roomId: initialRoom.id }));
    }
    if (initialData.checkIn) {
      setFormData(prev => ({
        ...prev,
        checkIn: initialData.checkIn,
        checkOut: initialData.checkOut || prev.checkOut,
        adults: initialData.adults || prev.adults,
        children: initialData.children ?? prev.children,
        roomId: initialData.roomId || prev.roomId
      }));
    }
  }, [initialRoom, initialData]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSubmittedVoucher(null);
      setErrors({});
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const selectedRoom = HOTEL_ROOMS.find(r => r.id === formData.roomId) || HOTEL_ROOMS[0];

  // Calculate nights
  const checkInDate = new Date(formData.checkIn);
  const checkOutDate = new Date(formData.checkOut);
  const diffTime = Math.max(1, checkOutDate - checkInDate);
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Calculate prices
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Valid email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      newErrors.checkOut = "Check-out date must be after check-in date";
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
      setSubmittedVoucher(voucherData);
      if (onSuccess) onSuccess(voucherData);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-navy-950/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35 }}
          className="relative z-10 w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl my-auto border border-slate-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-850 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/30 border border-brand-blue/50 flex items-center justify-center">
                <BedDouble className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-white">
                  {submittedVoucher ? 'Reservation Confirmed' : 'Reserve Your Stay'}
                </h2>
                <p className="text-xs text-slate-300">
                  {submittedVoucher ? 'Your 5-Star Luxury Experience Awaits' : 'Guaranteed Best Rate & Instant Confirmation'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Close booking modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {submittedVoucher ? (
            /* Digital Confirmation Voucher Screen */
            <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
              <div className="text-center max-w-lg mx-auto mb-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Confirmed &amp; Secured
                </span>
                <h3 className="text-2xl font-serif font-bold text-navy-950 mt-2">
                  Thank You, {submittedVoucher.guestName}!
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  A detailed confirmation email and receipt have been dispatched to <strong className="text-navy-900">{submittedVoucher.email}</strong>.
                </p>
              </div>

              {/* Luxury Digital Voucher Card */}
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-3xl p-6 relative overflow-hidden max-w-2xl mx-auto shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Booking Reference</span>
                    <h4 className="text-xl font-mono font-bold text-brand-blue tracking-wider">{submittedVoucher.ref}</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Hotel</span>
                    <span className="text-sm font-bold text-navy-900 block font-serif">PRIMOS HOTEL &amp; RESORT</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-xs text-slate-400 block">Selected Suite</span>
                    <strong className="text-slate-800 font-medium">{submittedVoucher.room}</strong>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Check-In</span>
                    <strong className="text-slate-800 font-medium">{submittedVoucher.checkIn}</strong>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Check-Out</span>
                    <strong className="text-slate-800 font-medium">{submittedVoucher.checkOut}</strong>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Duration &amp; Guests</span>
                    <strong className="text-slate-800 font-medium">{submittedVoucher.nights} Nights ({submittedVoucher.guests})</strong>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-emerald-700">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Free cancellation up to 48 hours prior to arrival</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-500 block">Total Amount</span>
                    <span className="text-2xl font-serif font-bold text-navy-950">${submittedVoucher.total}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                <Button
                  variant="primary"
                  size="md"
                  onClick={onClose}
                >
                  Done &amp; Return to Website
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
            /* Booking Form Content */
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Input Fields (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Room Selection */}
                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                      1. Select Accommodation Type
                    </label>
                    <select
                      value={formData.roomId}
                      onChange={(e) => handleInputChange('roomId', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition"
                    >
                      {HOTEL_ROOMS.map(room => (
                        <option key={room.id} value={room.id}>
                          {room.name} — ${room.price}/night ({room.size})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                        Check-in Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          min={todayStr}
                          value={formData.checkIn}
                          onChange={(e) => handleInputChange('checkIn', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                        Check-out Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          min={formData.checkIn || todayStr}
                          value={formData.checkOut}
                          onChange={(e) => handleInputChange('checkOut', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border bg-white text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition ${
                            errors.checkOut ? 'border-rose-500' : 'border-slate-300'
                          }`}
                        />
                      </div>
                      {errors.checkOut && (
                        <p className="text-xs text-rose-500 mt-1">{errors.checkOut}</p>
                      )}
                    </div>
                  </div>

                  {/* Guests Selector */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                        Adults
                      </label>
                      <select
                        value={formData.adults}
                        onChange={(e) => handleInputChange('adults', parseInt(e.target.value))}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition"
                      >
                        {[1, 2, 3, 4, 5, 6].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Adult' : 'Adults'}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                        Children (0-12 yrs)
                      </label>
                      <select
                        value={formData.children}
                        onChange={(e) => handleInputChange('children', parseInt(e.target.value))}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition"
                      >
                        {[0, 1, 2, 3, 4].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Guest Contact Details */}
                  <div className="space-y-4 pt-2">
                    <label className="block text-xs font-bold tracking-wider uppercase text-slate-600">
                      2. Guest Contact Information
                    </label>

                    <div>
                      <input
                        type="text"
                        placeholder="Full Name *"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition ${
                          errors.fullName ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300 bg-white'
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
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition ${
                            errors.email ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300 bg-white'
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
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition ${
                            errors.phone ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300 bg-white'
                          }`}
                        />
                        {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <textarea
                        rows={2}
                        placeholder="Special Requests (e.g., High Floor, Airport Flight details, Dietary preferences)"
                        value={formData.specialRequests}
                        onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition resize-none"
                      />
                    </div>
                  </div>

                  {/* Luxury Add-ons */}
                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                      3. Enhance Your Experience (Optional)
                    </label>
                    <div className="space-y-2.5">
                      <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={formData.addOns.breakfast}
                            onChange={() => handleAddOnToggle('breakfast')}
                            className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                          />
                          <div className="text-xs sm:text-sm">
                            <span className="font-semibold text-slate-900 block">Artisan Gourmet Breakfast Buffet</span>
                            <span className="text-slate-500">Fresh bakery, hot chef station, organic coffee</span>
                          </div>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-navy-900">+$25/person</span>
                      </label>

                      <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={formData.addOns.airportTransfer}
                            onChange={() => handleAddOnToggle('airportTransfer')}
                            className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                          />
                          <div className="text-xs sm:text-sm">
                            <span className="font-semibold text-slate-900 block">Private Airport Limousine Chauffeur</span>
                            <span className="text-slate-500">Direct luxury pickup &amp; luggage assistance</span>
                          </div>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-navy-900">+$75 flat</span>
                      </label>

                      <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={formData.addOns.lateCheckout}
                            onChange={() => handleAddOnToggle('lateCheckout')}
                            className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                          />
                          <div className="text-xs sm:text-sm">
                            <span className="font-semibold text-slate-900 block">Guaranteed Late Check-out (until 3:00 PM)</span>
                            <span className="text-slate-500">Extended pool &amp; room access</span>
                          </div>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-navy-900">+$40 flat</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Right: Booking Summary Card (5 cols) */}
                <div className="lg:col-span-5">
                  <div className="bg-navy-950 text-white rounded-3xl p-6 border border-white/10 shadow-xl sticky top-2">
                    <h3 className="text-lg font-serif font-bold text-white mb-4 pb-3 border-b border-white/10 flex items-center justify-between">
                      <span>Stay Summary</span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-brand-blue/30 text-brand-sky border border-brand-blue/40 font-sans">
                        {nights} {nights === 1 ? 'Night' : 'Nights'}
                      </span>
                    </h3>

                    {/* Room Mini Card */}
                    <div className="flex gap-3 items-center mb-5 pb-5 border-b border-white/10">
                      <img
                        src={selectedRoom.heroImage}
                        alt={selectedRoom.name}
                        className="w-16 h-16 rounded-xl object-cover border border-white/20"
                      />
                      <div>
                        <h4 className="font-semibold text-sm text-white font-serif">{selectedRoom.name}</h4>
                        <span className="text-xs text-slate-400 block">{selectedRoom.size}</span>
                        <span className="text-xs text-gold font-medium">${selectedRoom.price} / night</span>
                      </div>
                    </div>

                    {/* Pricing Breakdown */}
                    <div className="space-y-2.5 text-xs text-slate-300 mb-6">
                      <div className="flex justify-between">
                        <span>Room Rate ({nights} × ${selectedRoom.price})</span>
                        <span className="font-medium text-white">${roomBaseTotal}</span>
                      </div>

                      {formData.addOns.breakfast && (
                        <div className="flex justify-between">
                          <span>Gourmet Breakfast ({formData.adults + formData.children} guests)</span>
                          <span className="font-medium text-white">+${breakfastTotal}</span>
                        </div>
                      )}

                      {formData.addOns.airportTransfer && (
                        <div className="flex justify-between">
                          <span>Airport Chauffeur</span>
                          <span className="font-medium text-white">+${airportTotal}</span>
                        </div>
                      )}

                      {formData.addOns.lateCheckout && (
                        <div className="flex justify-between">
                          <span>Late Check-out Privilege</span>
                          <span className="font-medium text-white">+${lateCheckoutTotal}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>Resort Fees &amp; Taxes (12%)</span>
                        <span className="font-medium text-white">${tax}</span>
                      </div>

                      <div className="border-t border-white/10 pt-3 flex justify-between items-baseline text-white">
                        <span className="text-sm font-semibold">Total Stay Cost</span>
                        <span className="text-2xl font-serif font-bold text-gold">${grandTotal}</span>
                      </div>
                    </div>

                    {/* Security Guarantee */}
                    <div className="bg-white/5 rounded-xl p-3 mb-6 border border-white/5 text-[11px] text-slate-300 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-emerald-400">
                        <ShieldCheck className="w-3.5 h-3.5" /> Best Rate Guaranteed
                      </div>
                      <p>No immediate payment required today. Pay upon check-in at the front desk.</p>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="gold"
                      size="lg"
                      loading={isSubmitting}
                      className="w-full"
                    >
                      Confirm Reservation
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
