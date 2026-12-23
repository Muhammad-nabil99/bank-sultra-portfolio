import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HARD_SKILL_GROUPS, SOFT_SKILLS } from '../data/portfolio';
import { SKILL_CATEGORY_ID, SOFT_SKILLS_ID } from '../data/translations';
import { TechIcon } from './TechIcon';

type SkillFilter = 'all' | 'hard' | 'soft';

export function SkillsCard() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<SkillFilter>('all');

  const filterOptions: { id: SkillFilter; label: string }[] = [
    { id: 'all', label: t('Semua', 'All') },
    { id: 'hard', label: t('Hard Skills', 'Hard skills') },
    { id: 'soft', label: t('Soft Skills', 'Soft skills') },
  ];

  const showHard = filter === 'all' || filter === 'hard';
  const showSoft = filter === 'all' || filter === 'soft';

  return (
    <article
      id="skills"
      className="md:col-span-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col gap-5"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1">
          <span className="font-label text-label-sm text-light-on-surface">
            {t('Keahlian', 'Skills')}
          </span>
        </span>

        <div
          role="tablist"
          aria-label={t('Filter keahlian', 'Filter skills')}
          className="inline-flex items-center rounded-full bg-light-surface-container-low p-1 gap-1"
        >
          {filterOptions.map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(option.id)}
                className={`rounded-full px-3 py-1.5 font-label text-label-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </header>

      {showHard && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full bg-brand-orange"
              aria-hidden="true"
            />
            <h3 className="font-headline text-headline-md text-light-on-surface">
              {t('Hard Skills', 'Hard skills')}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HARD_SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-md bg-light-surface-container-low/70 border border-light-outline-variant p-4 flex flex-col gap-2.5"
              >
                <h4 className="font-mono text-mono-xs text-light-on-surface-variant uppercase tracking-widest">
                  {lang === 'id'
                    ? (SKILL_CATEGORY_ID[group.category] ?? group.category)
                    : group.category}
                </h4>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-2.5 py-1 font-label text-label-md text-light-on-surface"
                    >
                      <TechIcon name={skill} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {showHard && showSoft && (
        <div className="border-t border-light-outline-variant" aria-hidden="true" />
      )}

      {showSoft && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full bg-light-on-surface"
              aria-hidden="true"
            />
            <h3 className="font-headline text-headline-md text-light-on-surface">
              {t('Soft Skills', 'Soft skills')}
            </h3>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SOFT_SKILLS.map((skill) => (
              <li
                key={skill}
                className="rounded-md bg-light-surface-container-low/70 border border-light-outline-variant px-4 py-3 flex items-center justify-between"
              >
                <span className="font-title text-title-sm text-light-on-surface">
                  {lang === 'id' ? (SOFT_SKILLS_ID[skill] ?? skill) : skill}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-brand-orange"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
