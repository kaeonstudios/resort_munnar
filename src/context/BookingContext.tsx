import React, { createContext, useContext, useState, useMemo } from 'react';
import { COTTAGES, CottageTier, EXPERIENCES, ExperienceItem } from '../data/resortData';

interface BookingContextValue {
  selectedCottage: CottageTier;
  setSelectedCottageId: (id: string) => void;
  checkIn: Date;
  checkOut: Date;
  setDates: (checkIn: Date, checkOut: Date) => void;
  guests: number;
  setGuests: (count: number) => void;
  selectedExperienceIds: string[];
  toggleExperience: (id: string) => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  nights: number;
  baseTariff: number;
  experiencesList: ExperienceItem[];
  experiencesTotal: number;
  gstAmount: number;
  totalPayable: number;
}

const BookingContext = createContext<BookingContextValue | null>(null);

const getDefaultDates = (): { checkIn: Date; checkOut: Date } => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkIn = new Date(today);
  checkIn.setDate(today.getDate() + 7);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkIn.getDate() + 3);
  return { checkIn, checkOut };
};

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const defaults = useMemo(() => getDefaultDates(), []);
  const [selectedCottageId, setSelectedCottageId] = useState<string>('evergreen-lodge');
  const [checkIn, setCheckIn] = useState<Date>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<Date>(defaults.checkOut);
  const [guests, setGuests] = useState<number>(2);
  const [selectedExperienceIds, setSelectedExperienceIds] = useState<string[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  const selectedCottage = useMemo(
    () => COTTAGES.find((c) => c.id === selectedCottageId) ?? COTTAGES[1],
    [selectedCottageId]
  );

  const setDates = (start: Date, end: Date) => {
    const s = new Date(start);
    s.setHours(0, 0, 0, 0);
    const e = new Date(end);
    e.setHours(0, 0, 0, 0);
    if (e <= s) {
      const nextDay = new Date(s);
      nextDay.setDate(s.getDate() + 1);
      setCheckIn(s);
      setCheckOut(nextDay);
    } else {
      setCheckIn(s);
      setCheckOut(e);
    }
  };

  const toggleExperience = (id: string) => {
    setSelectedExperienceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const nights = useMemo(() => {
    const diff = checkOut.getTime() - checkIn.getTime();
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
  }, [checkIn, checkOut]);

  const baseTariff = selectedCottage.pricePerNight * nights;

  const experiencesList = useMemo(
    () => EXPERIENCES.filter((exp) => selectedExperienceIds.includes(exp.id)),
    [selectedExperienceIds]
  );

  const experiencesTotal = useMemo(
    () => experiencesList.reduce((sum, exp) => sum + exp.pricePerGuest * guests, 0),
    [experiencesList, guests]
  );

  const subtotal = baseTariff + experiencesTotal;
  const gstAmount = Math.round(subtotal * 0.18);
  const totalPayable = subtotal + gstAmount;

  return (
    <BookingContext.Provider
      value={{
        selectedCottage,
        setSelectedCottageId,
        checkIn,
        checkOut,
        setDates,
        guests,
        setGuests,
        selectedExperienceIds,
        toggleExperience,
        isCheckoutOpen,
        openCheckout: () => setIsCheckoutOpen(true),
        closeCheckout: () => setIsCheckoutOpen(false),
        nights,
        baseTariff,
        experiencesList,
        experiencesTotal,
        gstAmount,
        totalPayable,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextValue => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
};
