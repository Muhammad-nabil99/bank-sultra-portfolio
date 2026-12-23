import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Images,
  MapPin,
  Mic,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  SOCIAL_LINKS,
  SPEAKER_SESSIONS,
  type SpeakerSession,
} from '../data/portfolio';
import { getLocalizedSpeaker } from '../data/translations';
import { SocialIcon } from './Hero';

const NARASUMBER_SOCIAL_ORDER = ['facebook', 'instagram', 'linkedin'] as const;

const NARASUMBER_SOCIAL_LINKS = NARASUMBER_SOCIAL_ORDER.map((platform) =>
  SOCIAL_LINKS.find((item) => item.platform === platform)
).filter((item): item is (typeof SOCIAL_LINKS)[number] => Boolean(item));

interface LightboxState {
  title: string;
  label: string;
  images: string[];
  index: number;
}

function SpeakerSessionCard({
  session,
  index,
  onOpenLightbox,
}: {
  session: SpeakerSession;
  index: number;
  onOpenLightbox: (state: LightboxState) => void;
}) {
  const { t } = useLanguage();
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const currentGallery = session.galleries[activeGalleryIdx] ?? session.galleries[0];
  const images = currentGallery?.images ?? [];
  const coverImage = images[0];
  const hasMultipleGalleries = session.galleries.length > 1;

  return (
    <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 md:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-3">
        <div className="flex items-start gap-3 min-w-0 sm:flex-1">
          <span
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-brand-orange shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Mic className="w-4 h-4" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
              {session.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
              <p className="inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{session.location}</span>
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 font-label text-label-sm">
                <GraduationCap className="w-3 h-3" aria-hidden="true" />
                <span>
                  {t('Jenjang', 'Level')} {session.jenjang}
                </span>
              </span>
            </div>
          </div>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-label text-label-sm text-light-on-surface-variant shrink-0 self-start">
          0{index + 1} · {session.topic}
        </span>
      </div>

      {/* Single Cover Photo (click to open full gallery lightbox) */}
      {coverImage && (
        <div className="flex flex-col gap-3">
          {hasMultipleGalleries && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={`Dokumentasi ${session.title}`}
                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant p-1"
              >
                {session.galleries.map((gallery, gIdx) => {
                  const isActive = gIdx === activeGalleryIdx;
                  return (
                    <button
                      key={gallery.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveGalleryIdx(gIdx)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <span>{gallery.label}</span>
                      <span
                        className={`font-mono text-mono-xs ${
                          isActive
                            ? 'text-light-on-primary/75'
                            : 'text-light-on-surface-muted'
                        }`}
                      >
                        {gallery.images.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                title: session.title,
                label: currentGallery.label,
                images,
                index: 0,
              })
            }
            aria-label={`Lihat galeri ${session.title} (${images.length} foto)`}
            className="group/photo relative w-full aspect-video overflow-hidden rounded-lg bg-light-surface-container-low border border-light-outline-variant cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <img
              src={coverImage}
              alt={`${session.title} - ${currentGallery.label}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover/photo:scale-[1.02]"
            />
            {images.length > 1 && (
              <span className="inline-flex items-center gap-1.5 absolute bottom-3 right-3 rounded-full bg-light-on-surface/75 backdrop-blur-xs px-3 py-1 font-mono text-mono-xs text-light-surface-container-lowest transition-colors group-hover/photo:bg-brand-orange">
                <Images className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {t(`Lihat ${images.length} foto`, `View ${images.length} photos`)}
                </span>
              </span>
            )}
          </button>
        </div>
      )}

      {/* Description & Summary */}
      <div className="flex flex-col gap-2.5">
        {session.description && session.description.length > 0 ? (
          session.description.map((paragraph, pIdx) => (
            <p
              key={pIdx}
              className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed"
            >
              {paragraph}
            </p>
          ))
        ) : (
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
            {session.summary}
          </p>
        )}

        {session.hashtags && session.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {session.hashtags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-2.5 py-0.5 font-mono text-mono-xs text-light-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Social Media Footer */}
      {!session.hideSocialLinks && (
        <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-outline-variant/70">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            {t('Lihat dokumentasi di sosial media:', 'See documentation on social media:')}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {NARASUMBER_SOCIAL_LINKS.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Lihat di ${social.label}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-light-outline hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <SocialIcon platform={social.platform} />
                <span>{social.label}</span>
                <ArrowUpRight
                  className="w-3 h-3 text-light-on-surface-muted"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </footer>
      )}
    </article>
  );
}

export function NarasumberSection() {
  const { lang, t } = useLanguage();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      } else if (event.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: Math.min(prev.index + 1, prev.images.length - 1) }
            : null
        );
      } else if (event.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: Math.max(prev.index - 1, 0) } : null
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox]);

  return (
    <>
      <div className="flex flex-col gap-6">
        {SPEAKER_SESSIONS.map((rawSession, index) => {
          const session = getLocalizedSpeaker(rawSession, lang);
          return (
            <SpeakerSessionCard
              key={session.id}
              session={session}
              index={index}
              onOpenLightbox={setLightbox}
            />
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri ${lightbox.title}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightbox(null);
            }
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-light-on-surface/75 backdrop-blur-[3px] p-3 md:p-6"
        >
          <div className="w-full max-w-4xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-light-outline-variant">
              <div className="min-w-0">
                <h3 className="font-title text-title-sm text-light-on-surface truncate">
                  {lightbox.title}
                </h3>
                <p className="font-mono text-mono-xs text-light-on-surface-variant">
                  {lightbox.label} · {t('Foto', 'Photo')} {lightbox.index + 1} /{' '}
                  {lightbox.images.length}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup galeri foto"
                onClick={() => setLightbox(null)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface transition-colors cursor-pointer shrink-0"
              >
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-light-surface-container-low flex items-center justify-center min-h-[280px] max-h-[76vh] select-none">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} - ${lightbox.label} foto ${lightbox.index + 1}`}
                className="max-h-[76vh] w-auto max-w-full object-contain"
              />

              {lightbox.index > 0 && (
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev ? { ...prev, index: Math.max(prev.index - 1, 0) } : null
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-on-surface shadow-md hover:bg-light-surface-container-lowest cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              )}

              {lightbox.index < lightbox.images.length - 1 && (
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: Math.min(
                              prev.index + 1,
                              prev.images.length - 1
                            ),
                          }
                        : null
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-on-surface shadow-md hover:bg-light-surface-container-lowest cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
