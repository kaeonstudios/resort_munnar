import React from 'react';
import {
  Clock,
  Plus,
  Check,
  Sparkles,
  ArrowRight,
  Star,
  MapPin,
  Info,
  Compass,
} from 'lucide-react';
import { EXPERIENCES, NEARBY_ATTRACTIONS, formatINR } from '../data/resortData';
import { useBooking } from '../context/BookingContext';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const ExperiencesPage: React.FC = () => {
  const { selectedExperienceIds, toggleExperience, openCheckout, guests } = useBooking();

  return (
    <div className="min-h-screen bg-[#1B2A38] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* SECTION 1: ON-PROPERTY RESORT EXPERIENCES */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
                Curated Munnar &amp; Kerala Immersion
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                On-Property Resort Experiences
              </h1>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                From misty cardamom slope walks and orthodox tea tastings to evening Ayurvedic
                Abhyanga therapies and banana-leaf Sadhya feasts.
              </p>
            </div>

            {selectedExperienceIds.length > 0 && (
              <button
                type="button"
                onClick={openCheckout}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] text-[#1B2A38] px-5 py-3 text-sm font-bold hover:bg-white transition-colors cursor-pointer shrink-0 shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                Review {selectedExperienceIds.length} Added Experience
                {selectedExperienceIds.length > 1 ? 's' : ''}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp) => {
              const isAdded = selectedExperienceIds.includes(exp.id);
              return (
                <article
                  key={exp.id}
                  className={`glass-surface rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                    isAdded ? 'border-[#F59E0B]' : 'border-white/12'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/9] bg-[#141E28] overflow-hidden">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141E28]/85 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full bg-[#141E28]/80 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-semibold text-[#F59E0B]">
                        {exp.category}
                      </span>
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-xs text-white/85 bg-[#141E28]/70 px-3 py-1 rounded-full backdrop-blur-md">
                        <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {exp.duration} • {exp.timing}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <div>
                        <h2 className="text-xl font-bold text-white">{exp.title}</h2>
                        <p className="text-xs text-[#F59E0B] mt-0.5">{exp.subtitle}</p>
                      </div>
                      <p className="text-sm text-white/75 leading-relaxed">{exp.description}</p>
                      <ul className="space-y-1.5 pt-2">
                        {exp.includes.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-center gap-2 text-xs text-white/80"
                          >
                            <Check className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-5 border-t border-white/10 flex items-center justify-between gap-4 bg-[#141E28]/40">
                    <div className="tabular-nums">
                      <p className="text-lg font-bold text-white">{exp.priceLabel}</p>
                      <p className="text-[11px] text-white/55">
                        For {guests} guest{guests > 1 ? 's' : ''}:{' '}
                        {formatINR(exp.pricePerGuest * guests)} + 18% GST
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExperience(exp.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#F59E0B] text-[#1B2A38]'
                          : 'bg-white text-[#1B2A38] hover:bg-[#F59E0B]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          Added to Stay
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          Add to Booking
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          </RevealOnScroll>
        </section>

        {/* SECTION 2: NEARBY MUNNAR SIGHTSEEING & ADVENTURES */}
        <section className="space-y-8 pt-6 border-t border-white/10">
          <RevealOnScroll>
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
              Explore the High Ranges
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
              <Compass className="w-7 h-7 text-[#F59E0B]" />
              Nearby Munnar Sightseeing &amp; Adventures
            </h2>
            <p className="text-sm text-white/70">
              Iconic viewpoints, national parks, waterfalls, and high-altitude tea estates easily
              accessible from WoodNest Munnar.
            </p>
          </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEARBY_ATTRACTIONS.map((spot) => {
              const isAddonAdded = spot.bookableAddonId
                ? selectedExperienceIds.includes(spot.bookableAddonId)
                : false;

              return (
                <article
                  key={spot.id}
                  className="glass-surface rounded-3xl p-6 border border-white/12 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F59E0B]">
                          <MapPin className="w-3 h-3" />
                          {spot.type}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-0.5">{spot.name}</h3>
                        <p className="text-xs text-white/55">{spot.elevationOrArea}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/15 px-2.5 py-1 text-xs font-bold text-white tabular-nums shrink-0">
                        <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                        {spot.rating.toFixed(1)}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                      {spot.description}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      <p className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
                        Highlights
                      </p>
                      <ul className="space-y-1.5">
                        {spot.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2 text-xs text-white/80"
                          >
                            <Check className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/10">
                    {spot.practicalNote && (
                      <div className="rounded-xl bg-[#141E28]/75 border border-white/10 p-3 flex items-start gap-2 text-xs text-white/75">
                        <Info className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{spot.practicalNote}</span>
                      </div>
                    )}

                    {spot.bookableAddonId && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!isAddonAdded) toggleExperience(spot.bookableAddonId!);
                          openCheckout();
                        }}
                        className={`w-full rounded-xl py-2.5 px-4 text-xs font-bold transition-colors cursor-pointer ${
                          isAddonAdded
                            ? 'bg-[#F59E0B] text-[#1B2A38]'
                            : 'bg-white text-[#1B2A38] hover:bg-[#F59E0B]'
                        }`}
                      >
                        {isAddonAdded
                          ? '4:30 AM Sunrise Jeep Excursion Added ✓'
                          : 'Book 4:30 AM Sunrise Jeep Excursion'}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          </RevealOnScroll>
        </section>
      </div>
    </div>
  );
};
