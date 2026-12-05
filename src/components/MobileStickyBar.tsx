import React from 'react';
import { useBooking } from '../context/BookingContext';
import { formatINR } from '../data/resortData';

export const MobileStickyBar: React.FC = () => {
  const { selectedCottage, openCheckout } = useBooking();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 glass-surface border-t border-white/15 px-4 py-3 flex items-center justify-between shadow-2xl">
      <div>
        <p className="text-[11px] text-white/60 leading-tight truncate max-w-[175px]">
          {selectedCottage.shortName}
        </p>
        <p className="text-base font-bold text-white tabular-nums">
          {formatINR(selectedCottage.pricePerNight)}
          <span className="text-xs font-normal text-white/65"> / night</span>
        </p>
      </div>
      <button
        type="button"
        onClick={openCheckout}
        className="rounded-xl bg-white text-[#1B2A38] px-5 py-2.5 text-sm font-bold hover:bg-[#F59E0B] transition-colors cursor-pointer shrink-0"
      >
        Book Now
      </button>
    </div>
  );
};
