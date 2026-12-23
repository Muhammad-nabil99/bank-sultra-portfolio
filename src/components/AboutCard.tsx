import { ABOUT_CONTENT } from '../data/portfolio';

export function AboutCard() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="md:col-span-3 flex flex-col gap-3 py-1"
    >
      <header>
        <span className="inline-flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
          <span className="font-label text-label-sm text-light-on-surface">
            About
          </span>
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <h2
          id="about-heading"
          className="font-headline text-lg font-bold text-light-on-surface text-balance"
        >
          {ABOUT_CONTENT.headline}
        </h2>
        <div className="flex flex-col w-11/12 mx-auto my-6 gap-2  text-center items-center">
          {ABOUT_CONTENT.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="font-body text-body-lg text-light-on-surface-variant text-pretty"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
