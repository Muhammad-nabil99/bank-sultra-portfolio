import { Globe, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { NAV_ITEMS_BY_LANG } from '../data/translations';

interface HeaderProps {
  onNavItemClick?: (href: string) => void;
}

export function Header({ onNavItemClick }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const navItems = NAV_ITEMS_BY_LANG[lang];

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="flex items-center justify-end gap-2.5 relative">
      {/* Language Switcher (ID / EN) */}
      <div
        role="group"
        aria-label={t('Pilih bahasa', 'Select language')}
        className="inline-flex items-center gap-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant p-1 shadow-sm"
      >
        <Globe
          className="w-3.5 h-3.5 text-light-on-surface-muted ml-2 mr-1"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={() => setLang('id')}
          aria-pressed={lang === 'id'}
          className={`rounded-full px-2.5 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
            lang === 'id'
              ? 'bg-light-primary text-light-on-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          ID
        </button>
        <button
          type="button"
          onClick={() => setLang('en')}
          aria-pressed={lang === 'en'}
          className={`rounded-full px-2.5 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
            lang === 'en'
              ? 'bg-light-primary text-light-on-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          EN
        </button>
      </div>

      <div ref={menuContainerRef} className="relative">
        <button
          id="menu-toggle"
          type="button"
          aria-label={t('Buka menu navigasi', 'Open navigation menu')}
          aria-expanded={menuOpen}
          aria-controls="nav-popover"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
        >
          {menuOpen ? (
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          ) : (
            <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
          )}
        </button>

        {menuOpen && (
          <nav
            id="nav-popover"
            aria-label={t('Bagian portofolio', 'Portfolio sections')}
            className="absolute right-0 mt-gutter-sm w-44 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-gutter-xs z-20 flex flex-col gap-0.5"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setMenuOpen(false);
                  onNavItemClick?.(item.href);
                }}
                className="rounded-sm px-3 py-2 font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
