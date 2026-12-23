import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL, NAV_ITEMS, PORTFOLIO_ASSETS } from '../data/portfolio';

interface HeaderProps {
  onNavItemClick?: (href: string) => void;
}

export function Header({ onNavItemClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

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
    <header className="flex items-center justify-between relative">
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
      >
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-light-surface-container-lowest shadow-sm overflow-hidden bg-light-surface-container-low shrink-0">
          <img
            src={PORTFOLIO_ASSETS.portrait}
            alt="Portrait of Muhammad Nabil"
            className="w-full h-full object-cover"
          />
        </span>
        <span className="font-body text-body-sm text-light-on-surface underline underline-offset-4 decoration-light-outline group-hover:decoration-light-on-surface transition-colors duration-state-change ease-state-change">
          {CONTACT_EMAIL}
        </span>
      </a>

      <div ref={menuContainerRef} className="relative">
        <button
          id="menu-toggle"
          type="button"
          aria-label="Open navigation menu"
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
            aria-label="Portfolio sections"
            className="absolute right-0 mt-gutter-sm w-44 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-gutter-xs z-20 flex flex-col gap-0.5"
          >
            {NAV_ITEMS.map((item) => (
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
