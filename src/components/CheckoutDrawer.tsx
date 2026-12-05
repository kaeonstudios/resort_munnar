import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Users,
  Sparkles,
  IdCard,
  Coffee,
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { COTTAGES, formatINR } from '../data/resortData';

const formatShortDate = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const CheckoutDrawer: React.FC = () => {
  const {
    selectedCottage,
    setSelectedCottageId,
    checkIn,
    checkOut,
    guests,
    setGuests,
    nights,
    baseTariff,
    experiencesList,
    selectedExperienceIds,
    gstAmount,
    totalPayable,
    isCheckoutOpen,
    closeCheckout,
    toggleExperience,
  } = useBooking();

  const kolukkumalaiAdded = selectedExperienceIds.includes('kolukkumalai-sunrise-jeep');

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [requests, setRequests] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  if (!isCheckoutOpen) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = 'WNM-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmedRef(randomCode);
  };

  const resetAndClose = () => {
    setConfirmedRef(null);
    closeCheckout();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Booking Summary & Checkout"
    >
      <div className="w-full max-w-lg bg-[#141E28] border-l border-white/12 h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
                Direct Estate Reservation
              </span>
              <h2 className="text-xl font-bold text-white mt-0.5">
                {confirmedRef ? 'Reservation Confirmed' : 'Transparent Stay Summary'}
              </h2>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/75 hover:text-white transition-colors cursor-pointer"
              aria-label="Close booking drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {confirmedRef ? (
            <div className="py-8 space-y-6">
              <div className="rounded-2xl bg-[#1B2A38] border border-[#F59E0B]/40 p-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#F59E0B] mx-auto" />
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Booking Reference
                </p>
                <p className="text-2xl font-bold text-white tabular-nums tracking-wider">
                  {confirmedRef}
                </p>
                <p className="text-sm text-white/75">
                  Thank you, <span className="text-white font-semibold">{fullName || 'Guest'}</span>.
                  Your Kerala highland sanctuary is reserved. Our Munnar concierge will reach out on{' '}
                  <span className="text-[#F59E0B]">{phone || 'your phone'}</span> with NH 85 route
                  assistance.
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-2.5 text-sm">
                <div className="flex justify-between text-white/75">
                  <span>Cottage</span>
                  <span className="text-white font-medium text-right">{selectedCottage.shortName}</span>
                </div>
                <div className="flex justify-between text-white/75 tabular-nums">
                  <span>Dates</span>
                  <span className="text-white font-medium">
                    {formatShortDate(checkIn)} → {formatShortDate(checkOut)} ({nights}N)
                  </span>
                </div>
                <div className="flex justify-between text-white/75 tabular-nums">
                  <span>Total Payable (incl. 18% GST)</span>
                  <span className="text-[#F59E0B] font-bold">{formatINR(totalPayable)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full rounded-xl bg-white text-[#1B2A38] py-3.5 text-sm font-semibold hover:bg-[#F59E0B] transition-colors cursor-pointer"
              >
                Return to WoodNest Munnar
              </button>
            </div>
          ) : (
            <div className="py-5 space-y-6">
              {/* Cottage Selector */}
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase tracking-wider text-white/55">
                  Selected Cottage
                </label>
                <select
                  value={selectedCottage.id}
                  onChange={(e) => setSelectedCottageId(e.target.value)}
                  className="w-full rounded-xl bg-[#1B2A38] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F59E0B]"
                >
                  {COTTAGES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortName} — {formatINR(c.pricePerNight)}/night
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates & Guests Summary */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#1B2A38] border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-white/55 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Check-in / Out</span>
                  </div>
                  <p className="text-xs font-semibold text-white tabular-nums">
                    {formatShortDate(checkIn)}
                  </p>
                  <p className="text-xs text-white/70 tabular-nums">
                    to {formatShortDate(checkOut)} ({nights}N)
                  </p>
                </div>

                <div className="rounded-xl bg-[#1B2A38] border border-white/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-white/55 mb-1">
                    <Users className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Guests</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-sm font-semibold text-white tabular-nums">
                      {guests} Guest{guests > 1 ? 's' : ''}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        className="w-6 h-6 rounded-md bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuests(Math.min(selectedCottage.maxGuests, guests + 1))}
                        className="w-6 h-6 rounded-md bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tariff Breakdown */}
              <div className="rounded-2xl bg-[#1B2A38]/80 border border-white/12 p-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-white/80 tabular-nums">
                  <span>
                    {formatINR(selectedCottage.pricePerNight)} × {nights} night{nights > 1 ? 's' : ''}
                  </span>
                  <span className="font-medium text-white">{formatINR(baseTariff)}</span>
                </div>

                {experiencesList.map((exp) => (
                  <div key={exp.id} className="flex justify-between items-center text-white/80 tabular-nums">
                    <span className="flex items-center gap-1.5 text-xs">
                      <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                      {exp.title} ({guests}×)
                      <button
                        type="button"
                        onClick={() => toggleExperience(exp.id)}
                        className="text-white/40 hover:text-red-400 underline ml-1 cursor-pointer"
                      >
                        remove
                      </button>
                    </span>
                    <span className="font-medium text-white">
                      {formatINR(exp.pricePerGuest * guests)}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between text-emerald-300/90 text-xs pt-1">
                  <span className="flex items-center gap-1.5">
                    <Coffee className="w-3.5 h-3.5" />
                    Includes Breakfast &amp; Evening Chai and Snacks
                  </span>
                  <span className="font-semibold">₹0 (Included)</span>
                </div>

                {/* Bookable Kolukkumalai Add-On */}
                <div className="rounded-xl bg-[#141E28]/80 border border-white/10 p-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      4:30 AM Sunrise Jeep Excursion (Kolukkumalai)
                    </p>
                    <p className="text-[11px] text-white/55 tabular-nums">
                      8,000 ft sunrise &amp; 1930s tea factory • ₹2,800/guest
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleExperience('kolukkumalai-sunrise-jeep')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 transition-colors cursor-pointer ${
                      kolukkumalaiAdded
                        ? 'bg-[#F59E0B] text-[#1B2A38]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {kolukkumalaiAdded ? 'Added ✓' : '+ Add'}
                  </button>
                </div>

                <div className="flex justify-between text-white/75 tabular-nums">
                  <span>18% GST (Goods & Services Tax)</span>
                  <span>{formatINR(gstAmount)}</span>
                </div>

                <div className="pt-2.5 border-t border-white/12 flex justify-between items-baseline tabular-nums">
                  <span className="font-semibold text-white">Total Payable</span>
                  <span className="text-xl font-bold text-[#F59E0B]">{formatINR(totalPayable)}</span>
                </div>
              </div>

              {/* Guest Details Form */}
              <form id="checkout-form" onSubmit={handleConfirm} className="space-y-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  Primary Guest Details
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name (as on Govt. Photo ID)"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl bg-[#1B2A38] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F59E0B]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    required
                    placeholder="+91 Mobile Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl bg-[#1B2A38] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F59E0B]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-[#1B2A38] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs text-white/60">
                    <IdCard className="w-3.5 h-3.5 text-[#F59E0B]" />
                    Accepted Indian Govt. Photo ID at Check-in (2:00 PM)
                  </label>
                  <select
                    value={idType}
                    onChange={(e) => setIdType(e.target.value)}
                    className="w-full rounded-xl bg-[#1B2A38] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Aadhaar Card">Aadhaar Card</option>
                    <option value="Passport">Passport</option>
                    <option value="Driving License">Driving License</option>
                    <option value="Voter ID">Voter ID</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  placeholder="Special requests (e.g., extra mattress, dietary notes, Kochi airport pickup)"
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                  className="w-full rounded-xl bg-[#1B2A38] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F59E0B]"
                />
              </form>
            </div>
          )}
        </div>

        {!confirmedRef && (
          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <button
              type="submit"
              form="checkout-form"
              className="w-full rounded-xl bg-white text-[#1B2A38] py-3.5 text-sm font-bold hover:bg-[#F59E0B] transition-colors cursor-pointer shadow-lg"
            >
              Confirm Reservation — {formatINR(totalPayable)}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-white/55">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
              Free cancellation up to 7 days prior • Pay at estate or UPI/Card
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
