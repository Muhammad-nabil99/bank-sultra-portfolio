import { Download } from 'lucide-react';
import { siFacebook, siGithub, siInstagram } from 'simple-icons';
import { useLanguage } from '../context/LanguageContext';
import { SOCIAL_LINKS, type SocialPlatform } from '../data/portfolio';

interface HeroProps {
  onBookCall: () => void;
}

export function SocialIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === 'instagram') {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-4 h-4 shrink-0"
        fill={`#${siInstagram.hex}`}
      >
        <path d={siInstagram.path} />
      </svg>
    );
  }

  if (platform === 'facebook') {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-4 h-4 shrink-0"
        fill={`#${siFacebook.hex}`}
      >
        <path d={siFacebook.path} />
      </svg>
    );
  }

  if (platform === 'github') {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-4 h-4 shrink-0"
        fill={`#${siGithub.hex}`}
      >
        <path d={siGithub.path} />
      </svg>
    );
  }

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="w-4 h-4 shrink-0"
      fill="#0A66C2"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Hero({ onBookCall }: HeroProps) {
  const { lang, t } = useLanguage();
  const cvHref =
    lang === 'id'
      ? '/assets/cv/CV_Muhammad_Nabil_ID.pdf'
      : '/assets/cv/CV_Muhammad_Nabil_EN.pdf';
  const cvFileName =
    lang === 'id'
      ? 'CV_Muhammad_Nabil_ID.pdf'
      : 'CV_Muhammad_Nabil_EN.pdf';

  return (
    <section className="max-w-[540px] mx-auto w-full flex flex-col gap-gutter-lg pt-gutter-sm">
      <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
        <span className="block">
          {t('Halo, saya Muhammad Nabil!', 'Hi, I’m Muhammad Nabil!')}
        </span>
        <span className="block mt-1">
          <span className="text-light-on-surface-variant font-medium">
            {t('Seorang', 'I’m a')}
          </span>
          <span className="text-brand-orange"> Software Engineer </span>
        </span>
        <span className="flex flex-wrap items-center gap-gutter-sm mt-1">
          <span
            role="status"
            className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] align-middle"
          >
            <span
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-status-available-glow"
              aria-hidden="true"
            >
              <span className="w-2 h-2 rounded-full bg-status-available" />
            </span>
            <span className="font-label text-label-md text-light-on-surface">
              {t('Siap bekerja', 'Open to work')}
            </span>
          </span>
        </span>
      </h1>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        <button
          id="book-call-btn"
          type="button"
          onClick={onBookCall}
          className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer"
        >
          <span>{t('Hubungi Saya!', 'Hit Me Up!')}</span>
        </button>
        <a
          id="download-cv-btn"
          href={cvHref}
          download={cvFileName}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface px-5 py-3 font-label text-label-md shadow-[0_1px_4px_rgba(0,0,0,0.03)] transition-all duration-state-change ease-state-change hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.98]"
        >
          <Download className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
          <span>{t('Unduh CV', 'Download CV')}</span>
        </a>
        <p className="font-body text-body-md text-light-on-surface max-w-[300px] text-pretty w-full sm:w-auto mt-1 sm:mt-0">
          {t(
            'Silakan jelajahi portofolio saya dan hubungi saya — saya sangat senang bisa terhubung!',
            'Feel free to explore my portfolio and reach out — I’d love to connect!'
          )}
        </p>
      </div>

      <div
        aria-label="Social media links"
        className="flex flex-wrap items-center gap-2.5"
      >
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.platform}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="inline-flex items-center gap-2 rounded-[10px] bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 font-label text-label-md text-light-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.03)] transition-all duration-state-change ease-state-change hover:border-light-outline hover:bg-light-surface-container-low hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <SocialIcon platform={social.platform} />
            <span>{social.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
