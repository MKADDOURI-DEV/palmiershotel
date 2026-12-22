'use client';
import React, { useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/context/LanguageContext';
import { BOOKING_URL, HOTEL_CONFIG } from '@/lib/config';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoom?: string;
  initialDates?: { arrival: string; departure: string };
  initialGuests?: { adults: number; children: number; rooms: number };
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const { t, lang } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const openLabel =
    lang === 'fr' ? 'Ouvrir dans un nouvel onglet' : lang === 'en' ? 'Open in a new tab' : 'فتح في علامة تبويب جديدة';

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-hero w-full max-w-5xl mx-2 h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-border px-4 py-3 flex items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-foreground">{HOTEL_CONFIG.name}</h2>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-accent text-xs !py-2 ml-auto">
            {openLabel}
          </a>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted" aria-label={t('common', 'close')}>
            <Icon name="XMarkIcon" size={20} />
          </button>
        </div>
        <iframe src={BOOKING_URL} title={t('booking', 'modalTitle')} className="w-full flex-1 border-0" allow="payment" />
      </div>
    </div>
  );
}
