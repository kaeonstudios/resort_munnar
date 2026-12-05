import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ExternalLink, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111A22] border-t border-white/10 pt-14 pb-24 md:pb-12 text-white/75">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="text-lg font-bold text-white tracking-tight">WoodNest Munnar</span>
          </div>
          <p className="text-sm leading-relaxed text-white/60">
            Boutique Kerala teakwood & laterite cottages nestled at 1,600m in the misty tea estates
            of Munnar, Idukki District, Kerala.
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-[#F59E0B]">
            <ShieldCheck className="w-4 h-4" />
            Kerala Tourism Responsible Retreat
          </p>
        </div>

        {/* Explore */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-[#F59E0B] transition-colors">
                Home & Gallery
              </Link>
            </li>
            <li>
              <Link to="/rooms" className="hover:text-[#F59E0B] transition-colors">
                Rooms & Cottages
              </Link>
            </li>
            <li>
              <Link to="/experiences" className="hover:text-[#F59E0B] transition-colors">
                Experiences & Ayurveda
              </Link>
            </li>
            <li>
              <Link to="/locations" className="hover:text-[#F59E0B] transition-colors">
                Locations & NH 85 Route
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#F59E0B] transition-colors">
                Pre-Arrival Concierge
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies & Check-in */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Guest Transparency
          </h4>
          <ul className="space-y-2 text-sm text-white/65 tabular-nums">
            <li>Check-in: After 2:00 PM</li>
            <li>Check-out: Until 11:00 AM</li>
            <li>Taxes: +18% GST itemized at checkout</li>
            <li>ID Required: Aadhaar, Passport, DL, or Voter ID</li>
            <li>Free cancellation up to 7 days prior</li>
          </ul>
        </div>

        {/* Location & Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Estate Desk
          </h4>
          <div className="space-y-2.5 text-sm">
            <p className="flex items-start gap-2 text-white/70">
              <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
              <span>Chithirapuram Tea Ridge, Munnar, Idukki, Kerala 685565 (1,600m)</span>
            </p>
            <p className="flex items-center gap-2 text-white/70 tabular-nums">
              <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>+91 4865 231 840 (24/7 Concierge)</span>
            </p>
            <p className="flex items-center gap-2 text-white/70">
              <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>stay@woodnestmunnar.in</span>
            </p>
            <a
              href="https://www.google.com/maps/dir//Munnar,+Keralam,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] hover:underline pt-1"
            >
              Get Directions via NH 85
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
        <p>© {new Date().getFullYear()} WoodNest Munnar Hospitality Pvt. Ltd. All rights reserved.</p>
        <p className="tabular-nums">10.0889° N, 77.0595° E • Elevation ~5,200 ft</p>
      </div>
    </footer>
  );
};
