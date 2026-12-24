import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Download,
  Eye,
  FileText,
  Globe,
  Layers,
  Smartphone,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  CERTIFICATE_GROUPS,
  CERTIFICATE_ITEMS,
  EXPERIENCE_ITEMS,
  PROJECT_ITEMS,
  getWorkLetter,
  type CertificateGroupId,
  type CertificateItem,
  type ProjectItem,
  type ProjectPlatform,
} from '../data/portfolio';
import {
  getLocalizedCert,
  getLocalizedCertGroup,
  getLocalizedExperience,
  getLocalizedProject,
} from '../data/translations';
import { CertificateViewerModal } from './CertificateViewerModal';
import { NarasumberSection } from './NarasumberSection';
import { ProjectCarouselModal } from './ProjectCarouselModal';
import { TechIcon } from './TechIcon';

export type DetailSection =
  | 'experience'
  | 'narasumber'
  | 'certificates'
  | 'projects'
  | null;

interface DetailPageProps {
  section: Exclude<DetailSection, null>;
  focusedProjectId?: string | null;
  focusedPlatform?: ProjectPlatform | null;
  onBack: () => void;
  onSelectSection: (section: Exclude<DetailSection, null>) => void;
  onOpenProject: (projectId?: string, platform?: ProjectPlatform) => void;
}

const PAGE_META_BY_LANG = {
  id: {
    experience: {
      badge: 'Pengalaman',
      title: 'Perjalanan Karier & Dampak',
      subtitle: 'Peran, tanggung jawab utama, dan teknologi sepanjang perjalanan saya.',
    },
    narasumber: {
      badge: 'Narasumber',
      title: 'Workshop & Sesi Berbagi',
      subtitle:
        'Pengalaman sebagai narasumber workshop AI, coding, dan digitalisasi pembelajaran.',
    },
    certificates: {
      badge: 'Sertifikat',
      title: 'Sertifikat & Penghargaan',
      subtitle: 'Daftar sertifikat pelatihan, kompetensi, dan pencapaian profesional.',
    },
    projects: {
      badge: 'Proyek',
      title: 'Karya Terpilih',
      subtitle: 'Proyek rekayasa perangkat lunak web, mobile, dan full-stack.',
    },
  },
  en: {
    experience: {
      badge: 'My Experience',
      title: 'Career Timeline & Impact',
      subtitle: 'Roles, key responsibilities, and technologies across my journey.',
    },
    narasumber: {
      badge: 'Speaker',
      title: 'Workshops & Speaking Sessions',
      subtitle:
        'Speaking engagements on AI, coding workshops, and digital learning transformation.',
    },
    certificates: {
      badge: 'Certificates',
      title: 'Certificates & Credentials',
      subtitle: 'Verified training, technical certifications, and professional credentials.',
    },
    projects: {
      badge: 'My Projects',
      title: 'Selected Work',
      subtitle: 'Full-stack web, mobile, and interactive engineering projects.',
    },
  },
} as const;

export function DetailPage({
  section,
  focusedProjectId,
  focusedPlatform,
  onBack,
  onSelectSection,
  onOpenProject,
}: DetailPageProps) {
  const { lang, t } = useLanguage();
  const [projectTab, setProjectTab] = useState<ProjectPlatform>(
    focusedPlatform ?? 'website'
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedProjectSlide, setSelectedProjectSlide] = useState(0);
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);
  const [certificateFilter, setCertificateFilter] = useState<
    'all' | CertificateGroupId
  >('all');

  const tabs: { id: Exclude<DetailSection, null>; label: string }[] = [
    { id: 'experience', label: t('Pengalaman', 'Experience') },
    { id: 'narasumber', label: t('Narasumber', 'Speaker') },
    { id: 'certificates', label: t('Sertifikat', 'Certificates') },
    { id: 'projects', label: t('Proyek', 'Projects') },
  ];

  const openWorkLetter = (company: string, timeline: string) => {
    const letter = getWorkLetter(company);
    if (!letter) return;
    setSelectedCertificate({
      id: `work-letter-${company}`,
      title: `${t('Surat Keterangan Kerja', 'Work Reference Letter')} — ${company}`,
      issuer: company,
      year: timeline,
      category: t('Surat Keterangan Kerja', 'Work Reference Letter'),
      group: 'msib',
      summary: '',
      fileUrl: letter.fileUrl,
      fileName: letter.fileName,
    });
  };

  useEffect(() => {
    if (section !== 'projects') return;
    if (focusedPlatform) {
      setProjectTab(focusedPlatform);
    }
    if (focusedProjectId) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(`project-${focusedProjectId}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }, [section, focusedProjectId, focusedPlatform]);
  const meta = PAGE_META_BY_LANG[lang][section];
  const filteredProjects = PROJECT_ITEMS.filter(
    (project) => project.platform === projectTab
  );
  const websiteCount = PROJECT_ITEMS.filter((p) => p.platform === 'website').length;
  const androidCount = PROJECT_ITEMS.filter((p) => p.platform === 'android').length;

  return (
    <section aria-labelledby="detail-page-title" className="flex flex-col gap-6">
      {/* Top Navigation Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface shadow-sm hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('Kembali ke portofolio', 'Back to portfolio')}</span>
        </button>

        <nav
          aria-label="Detail sections"
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full bg-light-surface-container-lowest border border-light-outline-variant p-1 shadow-sm max-w-full"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === section;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSection(tab.id)}
                className={`rounded-full px-3 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Page Heading */}
      <header className="flex flex-col gap-2">
        <span className="inline-flex w-fit items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
          <span className="font-label text-label-sm text-light-on-surface">
            {meta.badge}
          </span>
        </span>
        <h1
          id="detail-page-title"
          className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
        >
          {meta.title}
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-[560px]">
          {meta.subtitle}
        </p>
      </header>

      {/* Experience Page Content */}
      {section === 'experience' && (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 md:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="relative pl-4 sm:pl-6 flex flex-col gap-5 border-l-2 border-light-outline-variant ml-1 sm:ml-2">
            {EXPERIENCE_ITEMS.map((rawItem) => {
              const item = getLocalizedExperience(rawItem, lang);
              return (
              <article
                key={item.id}
                className="group/item relative rounded-xl border border-transparent p-3 sm:p-4 -ml-1 sm:-ml-2 transition-all duration-state-change ease-state-change hover:bg-light-surface-container-low/80 hover:border-light-outline-variant hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col gap-3"
              >
                <span
                  className={`absolute -left-[19px] sm:-left-[25px] top-5 sm:top-6 w-3 h-3 rounded-full ring-4 ring-light-surface-container-lowest transition-all duration-state-change group-hover/item:bg-brand-orange group-hover/item:scale-125 group-hover/item:ring-brand-orange/20 ${
                    item.isCurrent ? 'bg-brand-orange' : 'bg-light-on-surface'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <img
                      src={item.logo}
                      alt={item.heading}
                      loading="lazy"
                      decoding="async"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-md object-contain bg-light-surface-container-lowest border border-light-outline-variant p-1 shadow-xs shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-headline text-headline-md text-light-on-surface group-hover/item:text-brand-orange transition-colors duration-state-change text-balance">
                        {item.heading}
                      </h2>
                      <p className="font-title text-title-sm text-light-on-surface-variant mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <span className="w-fit font-mono text-mono-xs text-light-on-surface-variant tabular-nums bg-light-surface-container-low group-hover/item:bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-2.5 py-1 shrink-0 transition-colors duration-state-change">
                    {item.timeline}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.company && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 font-label text-label-sm">
                      <Building2 className="w-3 h-3" aria-hidden="true" />
                      <span>{item.company}</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low group-hover/item:bg-light-surface-container-lowest border border-light-outline-variant px-2.5 py-0.5 font-label text-label-sm text-light-on-surface-variant transition-colors duration-state-change">
                    <Briefcase className="w-3 h-3" aria-hidden="true" />
                    <span>{item.contract}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low group-hover/item:bg-light-surface-container-lowest border border-light-outline-variant px-2.5 py-0.5 font-label text-label-sm text-light-on-surface-variant transition-colors duration-state-change">
                    <Users className="w-3 h-3" aria-hidden="true" />
                    <span>
                      {t('Tim', 'Team')}: {item.team}{' '}
                      {t('orang', item.team === 1 ? 'person' : 'people')}
                    </span>
                  </span>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.summary}
                </p>

                <ul className="list-disc pl-4 flex flex-col gap-1.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="font-body text-body-sm text-light-on-surface"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-light-outline-variant/70 min-w-0">
                  <div className="flex flex-wrap gap-1.5 min-w-0">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low group-hover/item:bg-light-surface-container-lowest border border-light-outline-variant px-2.5 py-0.5 font-label text-label-sm text-light-on-surface transition-colors duration-state-change"
                      >
                        <TechIcon name={tech} className="w-3 h-3" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto max-w-full">
                    {item.company && (() => {
                      const workLetter = getWorkLetter(item.company);
                      return workLetter ? (
                        <button
                          type="button"
                          onClick={() =>
                            openWorkLetter(item.company!, item.timeline)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low group-hover/item:bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-brand-orange hover:text-brand-orange transition-colors duration-state-change cursor-pointer max-w-full"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {t('Surat Keterangan Kerja', 'Work Reference Letter')}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled
                          title={t(
                            'Surat keterangan kerja belum tersedia',
                            'Work reference letter not yet available'
                          )}
                          className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low/60 border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface-muted opacity-55 cursor-not-allowed max-w-full"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {t('Surat Keterangan Kerja', 'Work Reference Letter')}
                          </span>
                        </button>
                      );
                    })()}
                    <button
                      type="button"
                      onClick={() =>
                        onOpenProject(item.projectId, item.projectPlatform)
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-light-primary text-light-on-primary px-3.5 py-1.5 font-label text-label-sm hover:bg-brand-orange transition-colors duration-state-change cursor-pointer"
                    >
                      <span>{t('Lihat Proyek', 'View Project')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Narasumber Page Content */}
      {section === 'narasumber' && <NarasumberSection />}

      {/* Certificates Page Content */}
      {section === 'certificates' && (
        <div className="flex flex-col gap-6">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter kategori sertifikat"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={certificateFilter === 'all'}
              onClick={() => setCertificateFilter('all')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label text-label-sm border transition-colors duration-state-change cursor-pointer ${
                certificateFilter === 'all'
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface hover:border-light-outline'
              }`}
            >
              <span>{t('Semua', 'All')}</span>
              <span
                className={`font-mono text-mono-xs ${
                  certificateFilter === 'all'
                    ? 'text-light-on-primary/75'
                    : 'text-light-on-surface-muted'
                }`}
              >
                {CERTIFICATE_ITEMS.length}
              </span>
            </button>

            {CERTIFICATE_GROUPS.map((rawGroup) => {
              const group = getLocalizedCertGroup(rawGroup, lang);
              const count = CERTIFICATE_ITEMS.filter(
                (item) => item.group === group.id
              ).length;
              if (count === 0) return null;
              const isActive = certificateFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCertificateFilter(group.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label text-label-sm border transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface hover:border-light-outline'
                  }`}
                >
                  <span>{group.heading}</span>
                  <span
                    className={`font-mono text-mono-xs ${
                      isActive
                        ? 'text-light-on-primary/75'
                        : 'text-light-on-surface-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grouped Certificate Sections */}
          <div className="flex flex-col gap-8">
            {CERTIFICATE_GROUPS.filter(
              (group) =>
                certificateFilter === 'all' || certificateFilter === group.id
            ).map((rawGroup) => {
              const group = getLocalizedCertGroup(rawGroup, lang);
              const items = CERTIFICATE_ITEMS.filter(
                (item) => item.group === group.id
              ).map((item) => getLocalizedCert(item, lang));
              if (items.length === 0) return null;

              return (
                <section
                  key={group.id}
                  aria-labelledby={`cert-group-${group.id}`}
                  className="flex flex-col gap-3.5"
                >
                  <div className="flex flex-col gap-1 pb-2 border-b border-light-outline-variant">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2
                        id={`cert-group-${group.id}`}
                        className="font-headline text-headline-md text-light-on-surface"
                      >
                        {group.heading}
                      </h2>
                      <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-2.5 py-0.5 font-mono text-mono-xs text-light-on-surface-variant">
                        {items.length} {t('sertifikat', 'certificates')}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {group.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {items.map((cert, index) => (
                      <article
                        key={cert.id}
                        className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col gap-3 transition-all duration-state-change hover:border-light-outline hover:shadow-[0_6px_18px_rgba(0,0,0,0.05)]"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-3">
                          <div className="flex items-start gap-3 min-w-0 sm:flex-1">
                            <span
                              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-brand-orange shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              <Award className="w-4 h-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-title text-title-md text-light-on-surface leading-snug text-pretty">
                                {cert.title}
                              </h3>
                              <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                                {cert.issuer} · {cert.year}
                              </p>
                              {cert.credentialId && (
                                <p className="font-mono text-mono-xs text-light-on-surface-muted mt-0.5 break-all">
                                  No: {cert.credentialId}
                                </p>
                              )}
                            </div>
                          </div>

                          <span className="inline-flex w-fit items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-label text-label-sm text-light-on-surface-variant shrink-0 self-start">
                            {String(index + 1).padStart(2, '0')} · {cert.category}
                          </span>
                        </div>

                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {cert.summary}
                        </p>

                        {(cert.fileUrl || cert.credentialUrl) && (
                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant/70 max-w-full">
                            {cert.fileUrl && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setSelectedCertificate(cert)}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-3 py-1.5 font-label text-label-sm hover:bg-brand-orange transition-colors duration-state-change cursor-pointer max-w-full"
                                >
                                  <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>
                                    {t('Lihat Sertifikat', 'View Certificate')}
                                  </span>
                                </button>
                                <a
                                  href={cert.fileUrl}
                                  download={cert.fileName ?? `${cert.title}.pdf`}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-light-outline hover:bg-light-surface-container transition-colors duration-state-change max-w-full"
                                >
                                  <Download
                                    className="w-3.5 h-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{t('Unduh PDF', 'Download PDF')}</span>
                                </a>
                              </>
                            )}
                            {cert.credentialUrl && (
                              <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface hover:border-light-outline transition-colors duration-state-change max-w-full"
                              >
                                <span>{t('Verifikasi', 'Verify')}</span>
                                <ArrowUpRight
                                  className="w-3.5 h-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* Projects Page Content */}
      {section === 'projects' && (
        <div className="flex flex-col gap-5">
          <div
            role="tablist"
            aria-label="Project platform"
            className="inline-flex w-fit items-center gap-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant p-1 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={projectTab === 'website'}
              onClick={() => setProjectTab('website')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                projectTab === 'website'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Website</span>
              <span
                className={`font-mono text-mono-xs ${
                  projectTab === 'website'
                    ? 'text-light-on-primary/75'
                    : 'text-light-on-surface-muted'
                }`}
              >
                {websiteCount}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={projectTab === 'android'}
              onClick={() => setProjectTab('android')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                projectTab === 'android'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Android</span>
              <span
                className={`font-mono text-mono-xs ${
                  projectTab === 'android'
                    ? 'text-light-on-primary/75'
                    : 'text-light-on-surface-muted'
                }`}
              >
                {androidCount}
              </span>
            </button>
          </div>

          {filteredProjects.map((rawProject) => {
            const project = getLocalizedProject(rawProject, lang);
            return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className={`rounded-xl bg-light-surface-container-lowest border p-5 md:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col gap-5 transition-all duration-state-change ${
                focusedProjectId === project.id
                  ? 'border-brand-orange ring-2 ring-brand-orange/20'
                  : 'border-light-outline-variant'
              }`}
            >
              {project.previewImage ? (
                <div className="w-full rounded-lg bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
                  <img
                    src={project.previewImage}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
              ) : (
                <div className="w-full py-8 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col items-center justify-center gap-2 text-center">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-brand-orange shadow-xs">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">
                    {project.category}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 sm:flex-1">
                    {project.logo && (
                      <img
                        src={project.logo}
                        alt={`Logo ${project.title}`}
                        loading="lazy"
                        decoding="async"
                        className="w-11 h-11 rounded-lg object-contain bg-light-surface-container-low border border-light-outline-variant p-1 shadow-xs shrink-0 mt-0.5"
                      />
                    )}
                    <div className="min-w-0">
                      <h2 className="font-headline text-headline-md text-light-on-surface">
                        {project.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <p className="font-mono text-mono-xs text-light-on-surface-variant">
                          {project.category} · {project.year}
                        </p>
                        <span className="inline-flex items-center rounded-full bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 font-mono text-mono-xs">
                          SDLC: {project.sdlc}
                        </span>
                        {project.company && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 font-label text-label-sm">
                            <Building2 className="w-3 h-3" aria-hidden="true" />
                            <span>{project.company}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto max-w-full">
                    {project.company && (() => {
                      const workLetter = getWorkLetter(project.company);
                      return workLetter ? (
                        <button
                          type="button"
                          onClick={() =>
                            openWorkLetter(project.company!, project.year)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-brand-orange hover:text-brand-orange transition-colors duration-state-change cursor-pointer max-w-full"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {t('Surat Keterangan Kerja', 'Work Reference Letter')}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled
                          title={t(
                            'Surat keterangan kerja belum tersedia',
                            'Work reference letter not yet available'
                          )}
                          className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low/60 border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface-muted opacity-55 cursor-not-allowed max-w-full"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {t('Surat Keterangan Kerja', 'Work Reference Letter')}
                          </span>
                        </button>
                      );
                    })()}
                    {(project.liveUrl || project.repoUrl) && (
                      <a
                        href={project.liveUrl ?? project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-on-surface hover:border-light-outline transition-colors duration-state-change"
                      >
                        <span>{t('Tautan', 'Link')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProjectSlide(0);
                        setSelectedProject(rawProject);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-3.5 py-1.5 font-label text-label-sm hover:bg-brand-orange transition-colors duration-state-change cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t('Lihat Detail', 'See Details')}</span>
                    </button>
                  </div>
                </div>

                {project.tagline && (
                  <p className="font-title text-title-sm text-light-on-surface text-pretty">
                    {project.tagline}
                  </p>
                )}

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {project.summary}
                </p>

                {project.details &&
                  project.details.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    >
                      {paragraph}
                    </p>
                  ))}

                <div className="flex flex-col gap-1.5">
                  {project.highlightsHeading && (
                    <h3 className="font-title text-title-sm text-light-on-surface">
                      {project.highlightsHeading}
                    </h3>
                  )}
                  <ul
                    className={`${
                      project.highlightsHeading ? 'list-decimal' : 'list-disc'
                    } pl-4 flex flex-col gap-1.5`}
                  >
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="font-body text-body-sm text-light-on-surface"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {project.closingNote && (
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {project.closingNote}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant px-2.5 py-0.5 font-label text-label-sm text-light-on-surface"
                    >
                      <TechIcon name={tech} className="w-3 h-3" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
            );
          })}
        </div>
      )}

      <ProjectCarouselModal
        project={selectedProject}
        initialIndex={selectedProjectSlide}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateViewerModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
