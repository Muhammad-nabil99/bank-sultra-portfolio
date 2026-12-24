import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ABOUT_CONTENT, PORTFOLIO_ASSETS } from '../data/portfolio';
import { getLocalizedAbout } from '../data/translations';

interface AboutPhoto {
  src: string;
  captionId: string;
  captionEn: string;
  objectPosition?: string;
}

const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    src: PORTFOLIO_ASSETS.portrait,
    captionId: 'Muhammad Nabil · Software Engineer',
    captionEn: 'Muhammad Nabil · Software Engineer',
    objectPosition: 'object-top',
  },
  {
    src: '/assets/project/website-profil-dan-dashboard/launcing-1.webp',
    captionId: 'Launching · Website Profil Dinas Pendidikan Sultra',
    captionEn: 'Launch · Provincial Education Office Website',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/project/edutech-fesival-btikp-sultra/launcing-3.webp',
    captionId: 'Edutech Creative Festival BTIKP 2026',
    captionEn: 'Edutech Creative Festival BTIKP 2026',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/project/spmb/bimtek-penggunaan-app.webp',
    captionId: 'Bimtek · SPMB SULTRA 2026',
    captionEn: 'Technical Training · SPMB SULTRA 2026',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/project/sikap/planning.webp',
    captionId: 'Planning · SIKAP Kepegawaian Sultra',
    captionEn: 'Planning · SIKAP Promotion System',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/project/spmb/evaluation-hari-kedua.webp',
    captionId: 'Evaluasi · SPMB SULTRA 2026',
    captionEn: 'Evaluation · SPMB SULTRA 2026',
    objectPosition: 'object-center',
  },
];

export function AboutCard() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const about = getLocalizedAbout(ABOUT_CONTENT, lang);
  const [firstParagraph, ...restParagraphs] = about.paragraphs;

  const total = ABOUT_PHOTOS.length;
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const currentPhoto = ABOUT_PHOTOS[activeIndex];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="md:col-span-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 md:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col gap-6"
    >
      {/* Matching Pill Heading like My Experience, My Projects, Skills, Contact */}
      <header className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1">
          <h2
            id="about-heading"
            className="font-label text-label-sm text-light-on-surface"
          >
            {t('Tentang Saya', 'About')}
          </h2>
        </span>
        <span className="font-mono text-mono-xs text-light-on-surface-muted">
          Muhammad Nabil
        </span>
      </header>

      {/* Stacked Photo Carousel Left, Bio Text Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
        {/* Stacked Photo Carousel */}
        <div className="md:col-span-5 md:sticky md:top-6 flex flex-col items-center gap-4">
          <div className="relative w-full max-w-[260px] aspect-[4/5] mx-auto select-none">
            {ABOUT_PHOTOS.map((photo, idx) => {
              const offset = (idx - activeIndex + total) % total;
              const isFront = offset === 0;
              const isSecond = offset === 1;
              const isThird = offset === 2;

              let transformClass =
                'translate-x-0 translate-y-4 scale-[0.88] -rotate-6 opacity-0 pointer-events-none z-0';
              if (isFront) {
                transformClass =
                  'translate-x-0 translate-y-0 scale-100 rotate-0 opacity-100 z-30 shadow-[0_12px_28px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 cursor-pointer';
              } else if (isSecond) {
                transformClass =
                  'translate-x-3 translate-y-2 scale-[0.95] rotate-[4deg] opacity-90 z-20 shadow-[0_6px_18px_rgba(0,0,0,0.07)] cursor-pointer';
              } else if (isThird) {
                transformClass =
                  '-translate-x-3 translate-y-3 scale-[0.91] -rotate-[4deg] opacity-75 z-10 shadow-[0_4px_12px_rgba(0,0,0,0.05)] pointer-events-none';
              }

              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={goNext}
                  aria-label={t(
                    `Foto ${idx + 1}: ${photo.captionId}. Klik untuk foto berikutnya`,
                    `Photo ${idx + 1}: ${photo.captionEn}. Click for next photo`
                  )}
                  tabIndex={isFront ? 0 : -1}
                  className={`absolute inset-0 w-full h-full rounded-xl overflow-hidden bg-light-surface-container-low border-2 border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${transformClass}`}
                >
                  <img
                    src={photo.src}
                    alt={lang === 'id' ? photo.captionId : photo.captionEn}
                    loading={isFront ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={isFront ? 'high' : 'low'}
                    className={`w-full h-full object-cover ${photo.objectPosition ?? 'object-center'}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Caption & Controls */}
          <div className="flex flex-col items-center gap-2 w-full max-w-[260px]">
            <p className="font-mono text-mono-xs text-light-on-surface-variant text-center truncate w-full">
              {lang === 'id' ? currentPhoto.captionId : currentPhoto.captionEn}
            </p>
            <div className="flex items-center justify-between w-full gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={t('Foto sebelumnya', 'Previous photo')}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-outline hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5">
                {ABOUT_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={t(`Pilih foto ${idx + 1}`, `Go to photo ${idx + 1}`)}
                    className={`h-1.5 rounded-full transition-all duration-state-change cursor-pointer ${
                      idx === activeIndex
                        ? 'w-5 bg-brand-orange'
                        : 'w-1.5 bg-light-outline hover:bg-light-on-surface-variant'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label={t('Foto berikutnya', 'Next photo')}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-outline hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bio Text */}
        <div className="md:col-span-7 flex flex-col gap-4 text-left">
          <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-light-on-surface leading-snug text-pretty">
            {about.headline}
          </p>

          {firstParagraph && (
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
              {firstParagraph}
            </p>
          )}

          {restParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty"
            >
              {paragraph}
            </p>
          ))}

          {/* Education */}
          <div className="mt-1 pt-4 border-t border-light-outline-variant/70">
            <div className="flex items-start gap-3 rounded-lg bg-light-surface-container-low/70 border border-light-outline-variant p-3.5">
              <span
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-brand-orange shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <GraduationCap className="w-4 h-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface-muted">
                    {t('Pendidikan', 'Education')}
                  </span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-2.5 py-0.5">
                    2021 – 2025
                  </span>
                </div>
                <p className="font-title text-title-sm text-light-on-surface mt-1">
                  {t(
                    'Sarjana (S1) Teknik Informatika',
                    "Bachelor's Degree in Informatics Engineering"
                  )}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Universitas Nahdlatul Ulama Sulawesi Tenggara
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
