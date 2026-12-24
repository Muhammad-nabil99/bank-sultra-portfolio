import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectItem } from '../data/portfolio';
import { getLocalizedProject } from '../data/translations';

interface ProjectCarouselModalProps {
  project: ProjectItem | null;
  initialIndex?: number;
  onClose: () => void;
}

export function ProjectCarouselModal({
  project: rawProject,
  initialIndex = 0,
  onClose,
}: ProjectCarouselModalProps) {
  const { lang, t } = useLanguage();
  const project = rawProject ? getLocalizedProject(rawProject, lang) : null;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [project?.id, initialIndex]);

  useEffect(() => {
    if (!project) return;

    const total = project.slides.length;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(prev + 1, total - 1));
      } else if (event.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || project.slides.length === 0) return null;

  const totalSlides = project.slides.length;
  const slide = project.slides[currentIndex] ?? project.slides[0];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSlides - 1;
  const externalLink = project.liveUrl ?? project.repoUrl;

  return (
    <div
      id="project-carousel-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="carousel-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-light-on-surface/50 backdrop-blur-[3px] p-4"
    >
      <div className="w-full max-w-2xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Instagram-style Progress Bars */}
        <div className="flex items-center gap-1.5 px-4 pt-3 pb-1">
          {project.slides.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setCurrentIndex(idx)}
              className="h-1 flex-1 rounded-full bg-light-surface-container overflow-hidden cursor-pointer"
            >
              <span
                className={`block h-full rounded-full transition-all duration-200 ${
                  idx <= currentIndex ? 'bg-brand-orange w-full' : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-light-outline-variant">
          <div className="flex items-center gap-3 min-w-0">
            {project.logo && (
              <img
                src={project.logo}
                alt={`Logo ${project.title}`}
                className="w-9 h-9 rounded-lg object-contain bg-light-surface-container-low border border-light-outline-variant p-1 shrink-0"
              />
            )}
            <div className="min-w-0">
              <h2
                id="carousel-modal-title"
                className="font-headline text-headline-md text-light-on-surface truncate"
              >
                {project.title}
              </h2>
              <p className="font-mono text-mono-xs text-light-on-surface-variant">
                {currentIndex + 1} / {totalSlides} · SDLC: {project.sdlc}
                {slide.stage ? ` · ${slide.stage}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {externalLink && (
              <a
                href={externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-light-outline transition-colors duration-state-change"
              >
                <span>Link</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              aria-label="Close project preview"
              onClick={onClose}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change cursor-pointer"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Media Stage (Image or Collage Above Description) */}
        <div className="relative w-full aspect-video bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-center overflow-hidden select-none">
          {slide.collageImages && slide.collageImages.length > 0 ? (
            <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1.5 p-2 bg-light-surface-container-low">
              {slide.collageImages.map((imgSrc, idx) => {
                const isLastTile = idx === slide.collageImages!.length - 1;
                const showMoreOverlay =
                  isLastTile && typeof slide.collageMoreCount === 'number';
                return (
                  <div
                    key={imgSrc}
                    className="relative w-full h-full overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest"
                  >
                    <img
                      src={imgSrc}
                      alt={`${project.title} - ${slide.title} ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    {showMoreOverlay && (
                      <div className="absolute inset-0 bg-light-on-surface/65 backdrop-blur-[1.5px] flex flex-col items-center justify-center p-3 text-center">
                        <span className="font-display text-2xl sm:text-3xl font-bold text-light-surface-container-lowest leading-none">
                          +{slide.collageMoreCount}
                        </span>
                        {slide.collageMoreLabel && (
                          <span className="font-label text-label-sm text-light-surface-container-lowest/90 mt-1 text-balance">
                            {slide.collageMoreLabel}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : slide.image ? (
            <img
              src={slide.image}
              alt={`${project.title} - ${slide.title}`}
              decoding="async"
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-brand-orange shadow-xs">
                <Layers className="w-6 h-6" aria-hidden="true" />
              </span>
              <span className="font-title text-title-sm text-light-on-surface">
                {slide.title}
              </span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">
                Slide {currentIndex + 1} of {totalSlides}
              </span>
            </div>
          )}

          {/* Left Overlay Arrow */}
          {!isFirst && (
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-on-surface shadow-md hover:bg-light-surface-container-lowest transition-all duration-state-change cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          )}

          {/* Right Overlay Arrow */}
          {!isLast && (
            <button
              type="button"
              aria-label="Next slide"
              onClick={() =>
                setCurrentIndex((prev) => Math.min(prev + 1, totalSlides - 1))
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-on-surface shadow-md hover:bg-light-surface-container-lowest transition-all duration-state-change cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Description Below Image */}
        <div className="p-5 flex flex-col gap-4 overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-mono-xs text-brand-orange">
                {String(currentIndex + 1).padStart(2, '0')} · {slide.title}
              </span>
              {slide.stage && (
                <span className="inline-flex items-center rounded-full bg-brand-orange/10 text-brand-orange px-2 py-0.5 font-mono text-mono-xs">
                  {slide.stage}
                </span>
              )}
            </div>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {slide.description}
            </p>
          </div>

          {/* Bottom Controls: Prev / Dots / Next */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-label text-label-sm border transition-colors duration-state-change ${
                isFirst
                  ? 'bg-light-surface-container-low/50 border-light-outline-variant text-light-on-surface-muted cursor-not-allowed'
                  : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:border-light-outline cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('Sebelumnya', 'Prev')}</span>
            </button>

            <div className="flex items-center gap-1.5" aria-label="Slide indicators">
              {project.slides.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-state-change cursor-pointer ${
                    idx === currentIndex
                      ? 'w-5 bg-brand-orange'
                      : 'w-2 bg-light-outline hover:bg-light-on-surface-variant'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={isLast}
              onClick={() =>
                setCurrentIndex((prev) => Math.min(prev + 1, totalSlides - 1))
              }
              className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 font-label text-label-sm transition-colors duration-state-change ${
                isLast
                  ? 'bg-light-surface-container-low/50 border border-light-outline-variant text-light-on-surface-muted cursor-not-allowed'
                  : 'bg-light-primary text-light-on-primary hover:bg-brand-orange cursor-pointer'
              }`}
            >
              <span>{t('Berikutnya', 'Next')}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
