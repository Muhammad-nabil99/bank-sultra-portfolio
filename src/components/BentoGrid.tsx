import { ArrowUpRight, Award, Globe, Layers, Mic, Smartphone } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  CERTIFICATE_ITEMS,
  EXPERIENCE_ITEMS,
  PROJECT_ITEMS,
  SPEAKER_SESSIONS,
} from '../data/portfolio';
import {
  getLocalizedExperience,
  getLocalizedProject,
  getLocalizedSpeaker,
} from '../data/translations';
import { AboutCard } from './AboutCard';
import { ContactCard } from './ContactCard';
import type { DetailSection } from './DetailPage';
import { SkillsCard } from './SkillsCard';

interface BentoGridProps {
  onBookCall: () => void;
  onSelectDetail: (section: Exclude<DetailSection, null>) => void;
}

export function BentoGrid({ onBookCall, onSelectDetail }: BentoGridProps) {
  const { lang, t } = useLanguage();

  const handleCardKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    section: Exclude<DetailSection, null>
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectDetail(section);
    }
  };

  return (
      <section
        aria-label="Portfolio highlights"
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch"
      >
        {/* About */}
        <AboutCard />

        {/* 2x2 Highlight Cards: Experience, Projects, Narasumber, Sertifikat */}
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        {/* Card 1: My Experience */}
        <article
          id="experience"
          role="button"
          tabIndex={0}
          aria-label="View experience details"
          onClick={() => onSelectDetail('experience')}
          onKeyDown={(e) => handleCardKeyDown(e, 'experience')}
          className="group rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col gap-gutter-md h-full cursor-pointer transition-all duration-state-change ease-state-change hover:border-light-outline hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <header className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1">
              <span className="font-label text-label-sm text-light-on-surface">
                {t('Pengalaman', 'My Experience')}
              </span>
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-light-on-surface-muted group-hover:text-light-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-state-change"
              aria-hidden="true"
            />
          </header>
          <div className="relative pl-4 flex flex-col gap-2 border-l border-light-outline-variant ml-1.5">
            {EXPERIENCE_ITEMS.slice(0, 4).map((rawItem) => {
              const item = getLocalizedExperience(rawItem, lang);
              return (
              <div
                key={item.id}
                className="group/item relative flex items-start gap-2.5 rounded-md px-2 py-1.5 -mx-2 transition-all duration-state-change hover:bg-light-surface-container-low"
              >
                <span
                  className={`absolute -left-[13px] top-3 w-2 h-2 rounded-full transition-all duration-state-change group-hover/item:bg-brand-orange group-hover/item:scale-125 ${
                    item.isCurrent ? 'bg-brand-orange' : 'bg-light-on-surface'
                  }`}
                  aria-hidden="true"
                />
                <img
                  src={item.logo}
                  alt={item.heading}
                  loading="lazy"
                  decoding="async"
                  className="w-6 h-6 rounded-sm object-contain bg-light-surface-container-low border border-light-outline-variant p-0.5 shrink-0 mt-0.5"
                />
                <div className="min-w-0">
                  <p className="font-title text-title-sm text-light-on-surface line-clamp-1 group-hover/item:text-brand-orange transition-colors duration-state-change">
                    {item.heading}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-1">
                    {item.role} · {item.timeline}
                  </p>
                </div>
              </div>
              );
            })}
          </div>
          <footer className="mt-auto pt-2 border-t border-light-outline-variant">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {EXPERIENCE_ITEMS.length}{' '}
              {t('pengalaman · Klik untuk melihat semua', 'experiences · Click to view all')}
            </p>
          </footer>
        </article>

        {/* Card 2: My Projects */}
        <article
          id="projects"
          role="button"
          tabIndex={0}
          aria-label="View projects details"
          onClick={() => onSelectDetail('projects')}
          onKeyDown={(e) => handleCardKeyDown(e, 'projects')}
          className="group rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col gap-gutter-md h-full cursor-pointer transition-all duration-state-change ease-state-change hover:border-light-outline hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <header className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1">
              <span className="font-label text-label-sm text-light-on-surface">
                {t('Proyek', 'My Projects')}
              </span>
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-light-on-surface-muted group-hover:text-light-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-state-change"
              aria-hidden="true"
            />
          </header>

          <div className="flex flex-col gap-2">
            {PROJECT_ITEMS.slice(0, 4).map((rawProject) => {
              const project = getLocalizedProject(rawProject, lang);
              return (
              <div
                key={project.id}
                className="group/item flex items-start gap-2.5 rounded-md px-2 py-1.5 -mx-2 transition-all duration-state-change hover:bg-light-surface-container-low"
              >
                {project.previewImage ? (
                  <img
                    src={project.previewImage}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-6 rounded-sm object-cover object-top bg-light-surface-container-low border border-light-outline-variant shrink-0 mt-0.5"
                  />
                ) : (
                  <span
                    className="inline-flex items-center justify-center w-8 h-6 rounded-sm bg-light-surface-container-low border border-light-outline-variant text-brand-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Layers className="w-3.5 h-3.5" />
                  </span>
                )}
                <div className="min-w-0">
                  <p className="font-title text-title-sm text-light-on-surface line-clamp-1 group-hover/item:text-brand-orange transition-colors duration-state-change">
                    {project.title}
                  </p>
                  <p className="inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant max-w-full">
                    {project.platform === 'android' ? (
                      <Smartphone className="w-3 h-3 shrink-0" aria-hidden="true" />
                    ) : (
                      <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">
                      {project.sdlc} · {project.year}
                    </span>
                  </p>
                </div>
              </div>
              );
            })}
          </div>

          <footer className="mt-auto pt-2 border-t border-light-outline-variant">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {PROJECT_ITEMS.length}{' '}
              {t('proyek · Klik untuk melihat semua', 'projects · Click to view all')}
            </p>
          </footer>
        </article>

        {/* Card 3: Narasumber */}
        <article
          id="narasumber"
          role="button"
          tabIndex={0}
          aria-label="View narasumber details"
          onClick={() => onSelectDetail('narasumber')}
          onKeyDown={(e) => handleCardKeyDown(e, 'narasumber')}
          className="group rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-gutter-md h-full cursor-pointer transition-all duration-state-change ease-state-change hover:border-light-outline hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <header className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1">
              <span className="font-label text-label-sm text-light-on-surface">
                {t('Narasumber', 'Speaker')}
              </span>
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-light-on-surface-muted group-hover:text-light-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-state-change"
              aria-hidden="true"
            />
          </header>
          <div className="flex flex-col gap-3">
            {SPEAKER_SESSIONS.map((rawSession) => {
              const session = getLocalizedSpeaker(rawSession, lang);
              return (
              <div key={session.id} className="flex items-start gap-2.5">
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-surface-container-low border border-light-outline-variant text-brand-orange shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <Mic className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-title text-title-sm text-light-on-surface leading-snug line-clamp-2">
                    {session.title}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {session.location}
                  </p>
                </div>
              </div>
              );
            })}
          </div>
          <footer className="pt-1 border-t border-light-outline-variant">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {SPEAKER_SESSIONS.length}{' '}
              {t('sesi · Klik untuk melihat detail', 'sessions · Click to view details')}
            </p>
          </footer>
        </article>

        {/* Card 4: Sertifikat */}
        <article
          id="certificates"
          role="button"
          tabIndex={0}
          aria-label="View certificates details"
          onClick={() => onSelectDetail('certificates')}
          onKeyDown={(e) => handleCardKeyDown(e, 'certificates')}
          className="group rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-gutter-md h-full cursor-pointer transition-all duration-state-change ease-state-change hover:border-light-outline hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <header className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1">
              <span className="font-label text-label-sm text-light-on-surface">
                {t('Sertifikat', 'Certificates')}
              </span>
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-light-on-surface-muted group-hover:text-light-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-state-change"
              aria-hidden="true"
            />
          </header>
          <div className="flex flex-col gap-3">
            {CERTIFICATE_ITEMS.slice(0, 3).map((cert) => (
              <div
                key={cert.id}
                className="group/item flex items-start gap-2.5 rounded-md px-2 py-1 -mx-2 transition-colors duration-state-change hover:bg-light-surface-container-low"
              >
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-surface-container-low border border-light-outline-variant text-brand-orange shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <Award className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-title text-title-sm text-light-on-surface leading-snug line-clamp-1 group-hover/item:text-brand-orange transition-colors duration-state-change">
                    {cert.title}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-1">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <footer className="mt-auto pt-2 border-t border-light-outline-variant">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {CERTIFICATE_ITEMS.length}{' '}
              {t('sertifikat · Klik untuk melihat detail', 'certificates · Click to view details')}
            </p>
          </footer>
        </article>
        </div>

        {/* Skills */}
        <SkillsCard />

        {/* Contact */}
        <ContactCard onBookCall={onBookCall} />
      </section>
  );
}
