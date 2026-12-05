import React, { useState, useRef, useEffect } from 'react';
import {
  Star,
  Calendar,
  Pencil,
  Users,
  ShieldCheck,
  Award,
  Compass,
  Wifi,
  X,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Info,
} from 'lucide-react';
import {
  COTTAGES,
  GALLERY_ITEMS,
  GUEST_REVIEWS,
  GalleryItem,
  formatINR,
} from '../data/resortData';
import { useBooking } from '../context/BookingContext';
import { DarkCalendarPicker } from '../components/DarkCalendarPicker';
import { RevealOnScroll } from '../components/RevealOnScroll';

const formatWidgetDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const HomePage: React.FC = () => {
  const {
    selectedCottage,
    setSelectedCottageId,
    checkIn,
    checkOut,
    setDates,
    guests,
    setGuests,
    nights,
    openCheckout,
  } = useBooking();

  const [showCalendar, setShowCalendar] = useState(false);
  const [showCottagePicker, setShowCottagePicker] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [reviewFilter, setReviewFilter] = useState<string>('All');

  const calendarWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (calendarWrapRef.current && !calendarWrapRef.current.contains(e.target as Node)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const scrollToReviews = () => {
    const el = document.getElementById('verified-reviews');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const filteredReviews =
    reviewFilter === 'All'
      ? GUEST_REVIEWS
      : GUEST_REVIEWS.filter((r) => r.travelerType === reviewFilter);

  return (
    <div className="min-h-screen bg-[#1B2A38]">
      {/* 1. FULL-BLEED HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-3 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Hero Image with rich contrast */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.03] brightness-[0.95] contrast-[1.06]"
          style={{ backgroundImage: `url('/images/hero-cottage.jpg')` }}
          aria-hidden="true"
        />

        {/* Directional Depth Vignettes (keeps cottage & amber windows vivid) */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#141E28]/70 via-transparent to-[#1B2A38]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141E28]/75 via-[#141E28]/15 to-[#141E28]/60"
          aria-hidden="true"
        />

        {/* Warm Amber Tungsten Spill & Ground Reflection Bloom */}
        <div
          className="absolute left-[42%] top-[54%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[340px] rounded-full blur-3xl pointer-events-none mix-blend-screen animate-amber-pulse"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.34) 0%, rgba(245, 158, 11, 0.12) 45%, rgba(27, 42, 56, 0) 75%)',
          }}
          aria-hidden="true"
        />

        {/* Upper Cool Misty Teal Highland Rim Light */}
        <div
          className="absolute inset-x-0 top-0 h-[45vh] pointer-events-none blur-3xl opacity-50"
          style={{
            background:
              'radial-gradient(ellipse at 60% 15%, rgba(74, 107, 130, 0.45) 0%, rgba(27, 42, 56, 0) 70%)',
          }}
          aria-hidden="true"
        />

        {/* Hero Drifting Mist Layers (Foreground & Midground Depth) */}
        <div
          className="absolute -inset-x-32 bottom-0 h-72 pointer-events-none blur-2xl animate-mist-slow"
          style={{
            background:
              'radial-gradient(ellipse at 45% 82%, rgba(165, 200, 224, 0.32) 0%, rgba(27, 42, 56, 0) 72%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute -inset-x-24 top-1/4 h-56 pointer-events-none blur-3xl animate-mist-reverse"
          style={{
            background:
              'radial-gradient(ellipse at 70% 50%, rgba(130, 170, 196, 0.2) 0%, rgba(27, 42, 56, 0) 70%)',
          }}
          aria-hidden="true"
        />

        {/* Framed Rounded Glass Border Aesthetic (inspired by hero_reference.png) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto rounded-[28px] border border-white/25 bg-gradient-to-b from-white/[0.04] via-transparent to-[#141E28]/35 p-6 sm:p-10 lg:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.25)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end min-h-[70vh]">
            {/* Left Editorial Headline & Social Proof */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-8 pt-4 lg:pt-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#141E28]/55 border border-white/20 px-3.5 py-1 text-xs font-medium text-white/95 backdrop-blur-md mb-5 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_8px_#F59E0B]" />
                  Munnar, Kerala • 1,600m Tea Highlands
                </span>

                <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-semibold tracking-tight leading-[1.05] drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
                  <span className="text-white block">Nature&apos;s</span>
                  <span className="text-white/70 block">Perfect</span>
                  <span className="text-white block">
                    Hideaways<span className="text-[#F59E0B]">:</span> Munnar
                  </span>
                </h1>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6 lg:pt-16">
                <p className="text-sm sm:text-base text-white/85 max-w-md leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                  Discover handpicked luxury Kerala teak cottages in breathtaking misty estates.
                  Unplug, unwind, and reconnect with what matters most.
                </p>

                {/* Clickable Social Proof Badge -> Scrolls to Reviews */}
                <button
                  type="button"
                  onClick={scrollToReviews}
                  className="group text-left sm:text-right shrink-0 rounded-2xl bg-[#141E28]/60 hover:bg-[#141E28]/85 border border-white/15 hover:border-[#F59E0B]/50 px-4 py-3 backdrop-blur-md transition-all cursor-pointer shadow-lg"
                >
                  <div className="flex items-center sm:justify-end gap-1.5 text-2xl font-bold text-white tabular-nums">
                    <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B] drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                    <span>4.7</span>
                  </div>
                  <p className="text-xs text-white/75 group-hover:text-[#F59E0B] transition-colors">
                    from 1,800+ stays ↓
                  </p>
                </button>
              </div>
            </div>

            {/* Right Floating Glassmorphic Booking Widget */}
            <div className="lg:col-span-5 flex justify-end">
              <div className="glass-surface w-full max-w-md rounded-3xl p-6 shadow-[0_28px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.22)] border border-white/20 space-y-5 relative">
                {/* Cottage Title + Edit Switcher */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#F59E0B] font-semibold mb-1">
                      Featured Highland Stay
                    </p>
                    <h2 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                      {selectedCottage.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCottagePicker((v) => !v)}
                    className="p-2 rounded-full bg-white/10 hover:bg-[#F59E0B] hover:text-[#1B2A38] text-white/80 transition-colors shrink-0 cursor-pointer"
                    aria-label="Switch cottage category"
                    title="Switch cottage category"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>

                {/* Inline Cottage Switcher Dropdown */}
                {showCottagePicker && (
                  <div className="rounded-2xl bg-[#141E28] border border-white/15 p-2 space-y-1">
                    {COTTAGES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedCottageId(c.id);
                          setShowCottagePicker(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          c.id === selectedCottage.id
                            ? 'bg-[#F59E0B]/20 text-[#F59E0B] font-semibold'
                            : 'text-white/80 hover:bg-white/5'
                        }`}
                      >
                        <span className="truncate pr-2">{c.shortName}</span>
                        <span className="tabular-nums shrink-0">{formatINR(c.pricePerNight)}/nt</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Date Pickers */}
                <div className="relative" ref={calendarWrapRef}>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowCalendar((v) => !v)}
                      className="flex items-center justify-between rounded-xl bg-[#141E28]/70 border border-white/12 hover:border-[#F59E0B]/60 px-3.5 py-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#F59E0B]" />
                        <span className="text-sm font-medium text-white tabular-nums">
                          {formatWidgetDate(checkIn)}
                        </span>
                      </div>
                      <ChevronDown className="w-3.5 h-3.5 text-white/50" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowCalendar((v) => !v)}
                      className="flex items-center justify-between rounded-xl bg-[#141E28]/70 border border-white/12 hover:border-[#F59E0B]/60 px-3.5 py-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#F59E0B]" />
                        <span className="text-sm font-medium text-white tabular-nums">
                          {formatWidgetDate(checkOut)}
                        </span>
                      </div>
                      <ChevronDown className="w-3.5 h-3.5 text-white/50" />
                    </button>
                  </div>

                  {showCalendar && (
                    <div className="absolute right-0 mt-2 z-30">
                      <DarkCalendarPicker
                        checkIn={checkIn}
                        checkOut={checkOut}
                        onSelectRange={(s, e) => setDates(s, e)}
                        onClose={() => setShowCalendar(false)}
                      />
                    </div>
                  )}
                </div>

                {/* Check-in / Check-out Times */}
                <div className="grid grid-cols-2 rounded-xl bg-[#141E28]/50 border border-white/10 divide-x divide-white/10">
                  <div className="px-3.5 py-2.5">
                    <p className="text-[11px] text-white/50">Check-in</p>
                    <p className="text-xs font-semibold text-white tabular-nums mt-0.5">
                      After 2:00 PM
                    </p>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <p className="text-[11px] text-white/50">Check-out</p>
                    <p className="text-xs font-semibold text-white tabular-nums mt-0.5">
                      Until 11:00 AM
                    </p>
                  </div>
                </div>

                {/* Pricing & Occupancy */}
                <div className="flex items-end justify-between pt-1">
                  <div>
                    <div className="flex items-baseline gap-1 tabular-nums">
                      <span className="text-2xl sm:text-3xl font-bold text-white">
                        {formatINR(selectedCottage.pricePerNight)}
                      </span>
                      <span className="text-sm text-white/65">/ night</span>
                    </div>
                    <p
                      className="inline-flex items-center gap-1 text-[11px] text-white/60 mt-0.5 tabular-nums"
                      title="18% GST is itemized transparently at checkout"
                    >
                      <span>+ 18% GST • {nights}N • Breakfast &amp; evening chai incl.</span>
                      <Info className="w-3 h-3 text-[#F59E0B]" />
                    </p>
                  </div>

                  {/* Guests Selector */}
                  <div className="flex items-center gap-2 rounded-xl bg-[#141E28]/70 border border-white/12 px-3 py-2">
                    <Users className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <select
                      aria-label="Select guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer tabular-nums"
                    >
                      {Array.from({ length: selectedCottage.maxGuests }, (_, i) => i + 1).map(
                        (num) => (
                          <option key={num} value={num} className="bg-[#1B2A38] text-white">
                            {num} Guest{num > 1 ? 's' : ''} ({selectedCottage.capacityLabel})
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                {/* Reserve CTA */}
                <button
                  type="button"
                  onClick={openCheckout}
                  className="w-full rounded-xl bg-white text-[#1B2A38] py-3.5 text-sm font-bold hover:bg-[#F59E0B] transition-colors cursor-pointer shadow-lg"
                >
                  Reserve
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CURATED GALLERY & VISUAL PROOF SECTION */}
      <section id="gallery" className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <RevealOnScroll>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
              Blue-Hour & Misty Dawn Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Curated Estate Gallery
            </h2>
            <p className="text-sm text-white/65 mt-2 max-w-xl">
              Every photograph captures genuine dusk and dawn light across our carved teakwood
              cottages, laterite courtyards, and Munnar tea slopes.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Cottages', 'Interiors', 'Kerala Dining', 'Experiences'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setGalleryFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  galleryFilter === tab
                    ? 'bg-[#F59E0B] text-[#1B2A38]'
                    : 'bg-white/5 text-white/75 hover:bg-white/10 border border-white/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        </RevealOnScroll>

        {/* 6-Card Grid */}
        <RevealOnScroll delayMs={100}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left rounded-2xl overflow-hidden glass-surface border border-white/12 hover:border-[#F59E0B]/50 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141E28]/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-[#141E28]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-[#F59E0B]">
                  {item.category}
                </span>
              </div>
              <div className="p-5 space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white group-hover:text-[#F59E0B] transition-colors">
                    {index + 1}. {item.title}
                  </h3>
                  <p className="text-xs text-white/65 mt-1 leading-relaxed">{item.caption}</p>
                </div>
                <p className="text-[11px] text-white/45 pt-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {item.verifiedTag}
                </p>
              </div>
            </button>
          ))}
        </div>
        </RevealOnScroll>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="glass-surface rounded-3xl max-w-3xl w-full overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#141E28]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#141E28]/80 text-white hover:bg-[#F59E0B] hover:text-[#1B2A38] transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-white">{lightboxItem.title}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {lightboxItem.verifiedTag}
                </span>
              </div>
              <p className="text-sm text-white/75">{lightboxItem.caption}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <span className="text-white/50 block">Architectural Spec</span>
                  <span className="text-white font-medium mt-0.5 block">
                    {lightboxItem.archSpec}
                  </span>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <span className="text-white/50 block">Lighting & Capture</span>
                  <span className="text-white font-medium mt-0.5 block">
                    {lightboxItem.lightingNote}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. TRUST & "WHY WOODNEST" STRIP */}
      <section className="bg-white text-[#1B2A38] py-16 px-5 sm:px-8">
        <RevealOnScroll>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#755644]">
              Direct Booking Assurance
            </span>
            <h2 className="text-3xl font-bold text-[#1B2A38] mt-1">Why WoodNest Munnar</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-[#1B2A38]/10 bg-[#F8FAFC] p-6 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#1B2A38] text-[#F59E0B] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Verified Reviews</h3>
              <p className="text-xs text-[#1B2A38]/75 leading-relaxed">
                4.7★ across 1,800+ verified stays — Cleanliness 4.9, Hospitality 4.9, Location 4.8,
                Food 4.8.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1B2A38]/10 bg-[#F8FAFC] p-6 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#1B2A38] text-[#F59E0B] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Best Rate Guarantee</h3>
              <p className="text-xs text-[#1B2A38]/75 leading-relaxed">
                Direct perks: complimentary welcome herbal drink, evening Munnar tea & snacks, and
                free cancellation up to 7 days prior.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1B2A38]/10 bg-[#F8FAFC] p-6 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#1B2A38] text-[#F59E0B] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Local Host Expertise</h3>
              <p className="text-xs text-[#1B2A38]/75 leading-relaxed">
                24/7 on-property concierge with curated plantation trails and Eravikulam & Top
                Station dawn guides.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1B2A38]/10 bg-[#F8FAFC] p-6 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#1B2A38] text-[#F59E0B] flex items-center justify-center">
                <Wifi className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Highland Comfort & Wi-Fi</h3>
              <p className="text-xs text-[#1B2A38]/75 leading-relaxed">
                120+ Mbps fiber Wi-Fi, fireplace & room heaters, automatic silent power backup, and
                secure covered parking.
              </p>
            </div>
          </div>
        </div>
        </RevealOnScroll>
      </section>

      {/* 4. GUEST REVIEWS & AUTHENTIC STAY STORIES */}
      <section id="verified-reviews" className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <RevealOnScroll>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
              1,800+ Verified Stays
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Guest Stories from the Mist
            </h2>

            {/* Category Breakdown */}
            <div className="flex flex-wrap gap-4 mt-4 text-xs tabular-nums">
              {[
                { label: 'Cleanliness', score: '4.9' },
                { label: 'Hospitality', score: '4.9' },
                { label: 'Location', score: '4.8' },
                { label: 'Food', score: '4.8' },
              ].map((cat) => (
                <div
                  key={cat.label}
                  className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2 flex items-center gap-2"
                >
                  <span className="text-white/65">{cat.label}</span>
                  <span className="font-bold text-[#F59E0B]">{cat.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Filter by Traveler Type */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Family Getaway', 'Couples Retreat', 'Workcation'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setReviewFilter(type)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  reviewFilter === type
                    ? 'bg-white text-[#1B2A38]'
                    : 'bg-white/5 text-white/75 hover:bg-white/10 border border-white/10'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="glass-surface rounded-2xl p-6 space-y-4 border border-white/12 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-3 py-1 rounded-full">
                    <Sparkles className="w-3 h-3" />
                    {review.travelerType}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-white tabular-nums">
                    <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    {review.rating.toFixed(1)}
                  </span>
                </div>

                <p className="text-sm text-white/85 leading-relaxed">&ldquo;{review.quote}&rdquo;</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-white">
                    {review.guestName} • <span className="text-white/60">{review.city}</span>
                  </p>
                  <p className="text-white/50 mt-0.5">
                    {review.cottageStayed} • {review.stayDate}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Stay
                </span>
              </div>
            </article>
          ))}
        </div>
        </RevealOnScroll>
      </section>
    </div>
  );
};
