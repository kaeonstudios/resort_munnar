import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface DarkCalendarPickerProps {
  checkIn: Date;
  checkOut: Date;
  onSelectRange: (start: Date, end: Date) => void;
  onClose: () => void;
}

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const DarkCalendarPicker: React.FC<DarkCalendarPickerProps> = ({
  checkIn,
  checkOut,
  onSelectRange,
  onClose,
}) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(checkIn.getFullYear());
  const [viewMonth, setViewMonth] = useState(checkIn.getMonth());
  const [draftStart, setDraftStart] = useState<Date | null>(checkIn);
  const [draftEnd, setDraftEnd] = useState<Date | null>(checkOut);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  // Monday = 0, Sunday = 6
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (day: number) => {
    const clicked = new Date(viewYear, viewMonth, day);
    clicked.setHours(0, 0, 0, 0);
    if (clicked < today) return;

    if (!draftStart || (draftStart && draftEnd)) {
      setDraftStart(clicked);
      setDraftEnd(null);
    } else if (clicked <= draftStart) {
      setDraftStart(clicked);
      setDraftEnd(null);
    } else {
      setDraftEnd(clicked);
      onSelectRange(draftStart, clicked);
    }
  };

  const cells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const nights =
    draftStart && draftEnd
      ? Math.max(1, Math.round((draftEnd.getTime() - draftStart.getTime()) / (1000 * 60 * 60 * 24)))
      : 0;

  return (
    <div
      className="glass-surface rounded-2xl p-4 shadow-2xl border border-white/15 w-full max-w-[340px] bg-[#141E28]/95"
      role="dialog"
      aria-label="Select check-in and check-out dates"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-sm font-semibold text-white tracking-wide">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={handleNextMonth}
          className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="text-[11px] font-medium text-white/45 py-1">
            {wd}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-1 text-center tabular-nums">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} />;
          const date = new Date(viewYear, viewMonth, day);
          date.setHours(0, 0, 0, 0);
          const isPast = date < today;
          const isStart = draftStart ? isSameDay(date, draftStart) : false;
          const isEnd = draftEnd ? isSameDay(date, draftEnd) : false;
          const inRange =
            draftStart && draftEnd && date > draftStart && date < draftEnd;

          return (
            <button
              key={day}
              type="button"
              disabled={isPast}
              onClick={() => handleDayClick(day)}
              className={`h-8 w-full rounded-lg text-xs font-medium transition-all cursor-pointer ${
                isPast
                  ? 'text-white/20 cursor-not-allowed'
                  : isStart || isEnd
                  ? 'bg-[#F59E0B] text-[#1B2A38] font-bold shadow-sm shadow-[#F59E0B]/40'
                  : inRange
                  ? 'bg-[#F59E0B]/20 text-white'
                  : 'text-white/85 hover:bg-white/10'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-white/70">
          <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
          {nights > 0 ? `${nights} night${nights > 1 ? 's' : ''} selected` : 'Select check-out date'}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-[#F59E0B] font-semibold hover:underline cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};
