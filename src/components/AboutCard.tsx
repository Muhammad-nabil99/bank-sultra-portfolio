import { useLanguage } from '../context/LanguageContext';
import { ABOUT_CONTENT, PORTFOLIO_ASSETS } from '../data/portfolio';
import { getLocalizedAbout } from '../data/translations';

export function AboutCard() {
  const { lang, t } = useLanguage();
  const about = getLocalizedAbout(ABOUT_CONTENT, lang);
  const [firstParagraph, ...restParagraphs] = about.paragraphs;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="md:col-span-3 flex flex-col gap-6 py-2"
    >
      {/* Editorial Top Heading */}
      <header className="flex flex-col gap-1">
        <h2
          id="about-heading"
          className="font-display text-4xl font-bold uppercase tracking-tight text-light-on-surface leading-none"
        >
          {t('Tentang Saya', 'About')}
        </h2>
        <p className="font-mono text-mono-xs uppercase tracking-[0.16em] text-light-on-surface-variant">
          Muhammad Nabil · Software Engineer
        </p>
      </header>

      {/* 2-Column Editorial Split: Portrait Left, Bio Text Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
        <div className="md:col-span-5 w-full">
          <div className="w-full aspect-[4/5] overflow-hidden rounded-lg bg-light-surface-container-low border border-light-outline-variant shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <img
              src={PORTFOLIO_ASSETS.portrait}
              alt="Portrait of Muhammad Nabil"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col gap-4 text-left">
          <p className="font-title text-title-md text-light-on-surface leading-snug text-pretty">
            {about.headline}
          </p>

          {firstParagraph && (
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
              <strong className="font-semibold uppercase tracking-wide text-light-on-surface">
                Muhammad Nabil
              </strong>{' '}
              {firstParagraph.replace(
                /^(I’m Muhammad Nabil|Saya Muhammad Nabil),\s*/i,
                '— '
              )}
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

        </div>
      </div>
    </section>
  );
}
