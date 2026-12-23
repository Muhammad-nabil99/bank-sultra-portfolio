import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_EMAIL } from '../data/portfolio';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="booking-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-30 flex items-center justify-center bg-light-on-surface/20 p-4"
    >
      <div className="w-full max-w-sm rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2
            id="booking-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            {t('Jadwalkan panggilan diskusi', 'Book a discovery call')}
          </h2>
          <button
            id="close-modal"
            type="button"
            aria-label={t('Tutup dialog', 'Close booking dialog')}
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-low text-light-on-surface-variant cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-body-sm text-light-on-surface-variant">
          {t(
            `Hubungi langsung melalui ${CONTACT_EMAIL} untuk menjadwalkan diskusi singkat mengenai proyek, peluang kerja, atau kolaborasi.`,
            `Reach out directly at ${CONTACT_EMAIL} or pick a 30-minute intro slot to discuss engineering, product development, or collaboration.`
          )}
        </p>

        <div className="flex items-center justify-end gap-2">
          <button
            id="dismiss-modal"
            type="button"
            onClick={onClose}
            className="rounded-full bg-light-surface-container-low text-light-on-surface px-4 py-2 font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
          >
            <span>{t('Tutup', 'Close')}</span>
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Discovery%20Call`}
            className="rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-label-md hover:bg-light-secondary transition-colors duration-state-change"
          >
            <span>{t('Kirim Email', 'Send Email')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
