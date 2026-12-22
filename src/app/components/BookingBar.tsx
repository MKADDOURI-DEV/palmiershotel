'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/context/LanguageContext';
import { buildBookingUrl } from '@/lib/config';

const FIELD =
  'w-full px-3 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary';
const LABEL = 'block text-xs font-bold text-muted-foreground mb-1 uppercase tracking-wider';

export default function BookingBar() {
  const { t, lang } = useLanguage();
  const [dates, setDates] = useState({ arrival: '', departure: '' });
  const [adults, setAdults] = useState(2);
  const [childAges, setChildAges] = useState<string[]>([]);

  const today = new Date().toISOString().split('T')[0];
  const nextDay = (d: string) => new Date(Date.parse(d) + 86400000).toISOString().split('T')[0];
  const ageLabel = lang === 'fr' ? 'Âge enfant' : lang === 'en' ? 'Child age' : 'عمر الطفل';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildBookingUrl({ ...dates, adults, childAges }), '_blank', 'noopener');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative z-20 bg-white shadow-card-hover border border-border sm:rounded-2xl sm:mx-6 sm:-mt-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <label className={LABEL}>
            {t('booking', 'arrival')}
            <input
              type="date"
              required
              min={today}
              value={dates.arrival}
              onChange={(e) => {
                const arrival = e.target.value;
                setDates((d) => ({ arrival, departure: d.departure > arrival ? d.departure : '' }));
              }}
              className={FIELD}
            />
          </label>
          <label className={LABEL}>
            {t('booking', 'departure')}
            <input
              type="date"
              required
              min={nextDay(dates.arrival || today)}
              value={dates.departure}
              onChange={(e) => setDates((d) => ({ ...d, departure: e.target.value }))}
              className={FIELD}
            />
          </label>
          <label className={LABEL}>
            {t('booking', 'adults')}
            <select value={adults} onChange={(e) => setAdults(+e.target.value)} className={FIELD}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className={LABEL}>
            {t('booking', 'children')}
            <select
              value={childAges.length}
              onChange={(e) => setChildAges((a) => Array.from({ length: +e.target.value }, (_, i) => a[i] ?? ''))}
              className={FIELD}
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary text-sm justify-center !py-3 col-span-2 lg:col-span-1">
            <Icon name="CalendarIcon" size={16} />
            {lang === 'fr' ? 'Réserver' : lang === 'en' ? 'Book' : 'احجز'}
          </button>
        </div>

        {childAges.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {childAges.map((age, i) => (
              <label key={i} className={LABEL}>
                {ageLabel} {i + 1}
                <select
                  required
                  value={age}
                  onChange={(e) => setChildAges((a) => a.map((v, j) => (j === i ? e.target.value : v)))}
                  className={FIELD}
                >
                  <option value="" disabled>—</option>
                  {Array.from({ length: 18 }, (_, n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        )}
      </div>
    </form>
  );
}
