import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  CloudFog,
  Thermometer,
  Plane,
  Car,
  ExternalLink,
  Mountain,
  CheckCircle2,
  Compass,
  Clock,
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { RevealOnScroll } from '../components/RevealOnScroll';

const NEARBY_DISTANCES = [
  {
    name: 'Attukad Waterfalls',
    distance: '6 km • 12 mins drive',
    detail: 'Between Munnar Town & Pallivasal — misty bridges & cardamom chai stalls',
  },
  {
    name: 'Eravikulam National Park',
    distance: '11 km • 22 mins drive',
    detail: 'Kannan Devan Hills — Nilgiri Tahr habitat (7:00 AM – 4:00 PM, pre-book slots)',
  },
  {
    name: 'Mattupetty Dam',
    distance: '15 km • 25 mins drive',
    detail: '~1,700m reservoir — speedboat rides & lakeside photography walks',
  },
  {
    name: 'Lockhart Gap View',
    distance: '18 km • 30 mins drive',
    detail: 'Gap Road — golden-hour cloud inversions & sunset ridge vistas',
  },
  {
    name: 'Kolukkumalai Tea Estate',
    distance: '32 km • 4:30 AM Jeep Excursion',
    detail: '~8,000 ft near Suryanelli — sunrise above the clouds & 1930s tea factory',
  },
];

export const LocationsPage: React.FC = () => {
  const { openCheckout } = useBooking();
  const [pickupRequested, setPickupRequested] = useState(false);

  return (
    <div className="min-h-screen bg-[#1B2A38] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
                Idukki District, Kerala • 10.0889° N, 77.0595° E
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                Locations &amp; Getting to Munnar
              </h1>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                Perched at ~1,600m (5,200 ft) above sea level along the scenic NH 85 Western Ghats
                corridor, surrounded by cardamom hills and heritage tea estates.
              </p>
            </div>

            <a
              href="https://www.google.com/maps/dir//Munnar,+Keralam,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl bg-white text-[#1B2A38] px-6 py-3.5 text-sm font-bold hover:bg-[#F59E0B] transition-colors shrink-0 shadow-lg"
            >
              <Navigation className="w-4 h-4" />
              Get Directions to Munnar
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </RevealOnScroll>

        {/* Highland Distances & Climate Grid (Map Removed) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Estate Coordinates & Nearby Sightseeing Distances */}
          <RevealOnScroll className="lg:col-span-8">
            <div className="glass-surface rounded-3xl p-6 sm:p-8 border border-white/12 space-y-6 h-full">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#F59E0B]" />
                    Chithirapuram Tea Ridge — Distances
                  </h2>
                  <p className="text-xs text-white/60 mt-1">
                    Drive times from WoodNest Munnar to iconic High Range landmarks
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-[#F59E0B] tabular-nums">
                  <MapPin className="w-3.5 h-3.5" />
                  10.0889° N, 77.0595° E
                </span>
              </div>

              <div className="space-y-3">
                {NEARBY_DISTANCES.map((spot) => (
                  <div
                    key={spot.name}
                    className="rounded-2xl bg-[#141E28]/75 border border-white/10 hover:border-[#F59E0B]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-bold text-white">{spot.name}</p>
                      <p className="text-xs text-white/65 mt-0.5">{spot.detail}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] tabular-nums shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                      {spot.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Elevation & Seasonal Weather Widget */}
          <RevealOnScroll delayMs={120} className="lg:col-span-4 space-y-6">
            <div className="glass-surface rounded-3xl p-6 border border-white/12 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">Highland Climate</h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F59E0B] bg-[#F59E0B]/10 px-2.5 py-1 rounded-full">
                  <Mountain className="w-3.5 h-3.5" />
                  1,600m / 5,200 ft
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 tabular-nums">
                <div className="rounded-2xl bg-[#141E28]/70 border border-white/10 p-4">
                  <Thermometer className="w-5 h-5 text-[#F59E0B] mb-2" />
                  <p className="text-2xl font-bold text-white">12°–19°C</p>
                  <p className="text-xs text-white/60">Winter &amp; Mist Season</p>
                </div>
                <div className="rounded-2xl bg-[#141E28]/70 border border-white/10 p-4">
                  <CloudFog className="w-5 h-5 text-[#4A6B82] mb-2" />
                  <p className="text-2xl font-bold text-white">High Mist</p>
                  <p className="text-xs text-white/60">Dawn &amp; Dusk Fog</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5 text-xs text-white/75">
                <p className="font-semibold text-white">Packing Tips for Munnar</p>
                <p>
                  Pack a light woollen layer or fleece for twilight bonfire evenings, comfortable
                  grip shoes for morning tea trails, and an umbrella between June–September.
                </p>
              </div>
            </div>

            {/* Private Chauffeur Pickup */}
            <div className="glass-surface rounded-3xl p-6 border border-white/12 space-y-4">
              <h3 className="text-base font-bold text-white">Need a Chauffeur Transfer?</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Book an Innova Crysta pickup directly from Cochin International Airport (COK) or
                Ernakulam Junction with our trusted highland drivers.
              </p>
              {pickupRequested ? (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Transfer note ready! Complete your cottage reservation to confirm.</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPickupRequested(true);
                    openCheckout();
                  }}
                  className="w-full rounded-xl bg-white/10 hover:bg-[#F59E0B] hover:text-[#1B2A38] text-white border border-white/15 py-3 text-xs font-bold transition-colors cursor-pointer"
                >
                  Request Chauffeur Pickup
                </button>
              )}
            </div>
          </RevealOnScroll>
        </div>

        {/* Route Breakdown Cards */}
        <RevealOnScroll delayMs={150}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-surface rounded-3xl p-6 border border-white/12 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">By Road via NH 85</h3>
                  <p className="text-xs text-[#F59E0B] tabular-nums">
                    ~182 km • ~4 hrs 24 mins • Estimated Tolls ~₹180
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                From Kochi / Thrissur corridor, take NH 85 through Kothamangalam, Neriamangalam
                (&ldquo;Gateway to the High Ranges&rdquo;), Cheeyappara Waterfalls, and Adimali up
                to Chithirapuram Tea Ridge.
              </p>
            </div>

            <div className="glass-surface rounded-3xl p-6 border border-white/12 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Nearest Airport &amp; Railhead</h3>
                  <p className="text-xs text-[#F59E0B] tabular-nums">
                    Cochin Int&apos;l Airport (COK) ~110 km • Aluva / Ernakulam Rail ~115 km
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                COK connects directly with Bengaluru, Mumbai, Delhi, Chennai, and Hyderabad. Scenic
                private hill transfers take ~3.5 hours from the airport to WoodNest Munnar.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
};
