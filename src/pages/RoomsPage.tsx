import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Maximize2,
  Users,
  Layers,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { COTTAGES, CottageTier, formatINR } from '../data/resortData';
import { useBooking } from '../context/BookingContext';
import { RevealOnScroll } from '../components/RevealOnScroll';

const CottageCard: React.FC<{ cottage: CottageTier }> = ({ cottage }) => {
  const { setSelectedCottageId, openCheckout } = useBooking();
  const [imgIndex, setImgIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'amenities' | 'floorplan'>('amenities');

  const prevImg = () =>
    setImgIndex((i) => (i === 0 ? cottage.images.length - 1 : i - 1));
  const nextImg = () =>
    setImgIndex((i) => (i === cottage.images.length - 1 ? 0 : i + 1));

  const handleSelectDates = () => {
    setSelectedCottageId(cottage.id);
    openCheckout();
  };

  return (
    <article className="glass-surface rounded-3xl overflow-hidden border border-white/12 grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
      {/* Interactive Photo Slider */}
      <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] bg-[#141E28]">
        <img
          src={cottage.images[imgIndex]}
          alt={`${cottage.shortName} view ${imgIndex + 1}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141E28]/80 via-transparent to-transparent" />

        {/* Slider Controls */}
        <button
          type="button"
          onClick={prevImg}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#141E28]/75 hover:bg-[#F59E0B] text-white hover:text-[#1B2A38] transition-colors cursor-pointer"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextImg}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#141E28]/75 hover:bg-[#F59E0B] text-white hover:text-[#1B2A38] transition-colors cursor-pointer"
          aria-label="Next photo"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {cottage.images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setImgIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === imgIndex ? 'w-6 bg-[#F59E0B]' : 'w-2 bg-white/45'
              }`}
              aria-label={`View photo ${idx + 1}`}
            />
          ))}
        </div>

        {/* Highlights Pill */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {cottage.highlights.slice(0, 1).map((h) => (
            <span
              key={h}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141E28]/80 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-medium text-[#F59E0B]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {h}
            </span>
          ))}
        </div>
      </div>

      {/* Details & Floor Plan */}
      <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/65 tabular-nums">
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <Maximize2 className="w-3.5 h-3.5 text-[#F59E0B]" />
              {cottage.areaSqFt.toLocaleString('en-IN')} sq. ft.
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <Users className="w-3.5 h-3.5 text-[#F59E0B]" />
              {cottage.capacityLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              {cottage.viewType}
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">{cottage.name}</h2>
            <p className="text-sm text-white/70 mt-1.5">{cottage.tagline}</p>
            <p className="text-xs text-[#F59E0B] mt-1">{cottage.bedConfig}</p>
          </div>

          {/* Toggle: Amenities vs Floor Plan */}
          <div className="inline-flex rounded-xl bg-[#141E28] p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab('amenities')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'amenities'
                  ? 'bg-[#F59E0B] text-[#1B2A38]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Amenities
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('floorplan')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'floorplan'
                  ? 'bg-[#F59E0B] text-[#1B2A38]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Floor Plan
            </button>
          </div>

          {activeTab === 'amenities' ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/80">
              {cottage.amenities.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-2.5">
              {cottage.floorPlan.map((fp) => (
                <div
                  key={fp.zone}
                  className="rounded-xl bg-[#141E28]/70 border border-white/10 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <div>
                    <p className="text-xs font-semibold text-white">{fp.zone}</p>
                    <p className="text-[11px] text-white/60">{fp.detail}</p>
                  </div>
                  <span className="text-xs font-mono text-[#F59E0B] shrink-0">
                    {fp.dimensions}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tariff & CTA */}
        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="tabular-nums">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {formatINR(cottage.pricePerNight)}
              </span>
              <span className="text-sm text-white/65">/ night</span>
            </div>
            <p className="text-[11px] text-white/55 mt-0.5">
              + 18% GST (includes breakfast &amp; evening chai and snacks) • Extra mattress:{' '}
              {formatINR(cottage.extraMattressFee)}/night
            </p>
          </div>

          <button
            type="button"
            onClick={handleSelectDates}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#1B2A38] px-6 py-3.5 text-sm font-bold hover:bg-[#F59E0B] transition-colors cursor-pointer shadow-lg"
          >
            <Calendar className="w-4 h-4" />
            Select Dates
          </button>
        </div>
      </div>
    </article>
  );
};

export const RoomsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1B2A38] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
            Kerala Teakwood & Laterite Sanctuaries
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Rooms &amp; Highland Cottages
          </h1>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            Each cottage is oriented toward Munnar&apos;s misty eastern valleys with sloped
            insulating roofs, warm tungsten lighting, and transparent Indian Rupee tariffs.
          </p>
        </div>

        <div className="space-y-8">
          {COTTAGES.map((cottage, idx) => (
            <RevealOnScroll key={cottage.id} delayMs={idx * 90}>
              <CottageCard cottage={cottage} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
};
