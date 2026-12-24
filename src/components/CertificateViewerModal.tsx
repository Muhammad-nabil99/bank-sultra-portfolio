import { ArrowUpRight, Download, ExternalLink, FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { CertificateItem } from '../data/portfolio';

interface CertificateViewerModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateViewerModal({
  certificate,
  onClose,
}: CertificateViewerModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate || !certificate.fileUrl) return null;

  return (
    <div
      id="certificate-viewer-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-light-on-surface/50 backdrop-blur-[3px] p-3 md:p-5"
    >
      <div className="w-full max-w-4xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 border-b border-light-outline-variant">
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low border border-light-outline-variant text-brand-orange shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="certificate-modal-title"
                className="font-headline text-headline-md text-light-on-surface leading-snug truncate"
              >
                {certificate.title}
              </h2>
              <p className="font-mono text-mono-xs text-light-on-surface-variant truncate">
                {certificate.issuer} · {certificate.year}
                {certificate.credentialId ? ` · ${certificate.credentialId}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 max-w-full">
            <a
              href={certificate.fileUrl}
              download={certificate.fileName ?? `${certificate.title}.pdf`}
              className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-3.5 py-1.5 font-label text-label-sm hover:bg-brand-orange transition-colors duration-state-change"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('Unduh PDF', 'Download PDF')}</span>
            </a>
            <a
              href={certificate.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-light-outline transition-colors duration-state-change"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t('Tab Baru', 'New Tab')}</span>
            </a>
            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-light-outline transition-colors duration-state-change"
              >
                <span className="hidden sm:inline">
                  {t('Verifikasi', 'Verify')}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              aria-label={t('Tutup pratinjau sertifikat', 'Close certificate preview')}
              onClick={onClose}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change cursor-pointer"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-light-surface-container-low min-h-0">
          <iframe
            src={`${certificate.fileUrl}#view=FitH`}
            title={certificate.title}
            className="w-full h-[68vh] md:h-[74vh] border-0"
          />
        </div>
      </div>
    </div>
  );
}
