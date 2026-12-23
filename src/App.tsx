/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BentoGrid } from './components/BentoGrid';
import { BookingModal } from './components/BookingModal';
import { DetailPage, type DetailSection } from './components/DetailPage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LanguageProvider } from './context/LanguageContext';
import type { ProjectPlatform } from './data/portfolio';

function getSectionFromUrl(): DetailSection {
  const params = new URLSearchParams(window.location.search);
  const page = params.get('page');
  if (
    page === 'experience' ||
    page === 'narasumber' ||
    page === 'certificates' ||
    page === 'projects'
  ) {
    return page;
  }
  return null;
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activePage, setActivePage] = useState<DetailSection>(() =>
    getSectionFromUrl()
  );
  const [focusedProjectId, setFocusedProjectId] = useState<string | null>(null);
  const [focusedPlatform, setFocusedPlatform] =
    useState<ProjectPlatform | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getSectionFromUrl());
      setFocusedProjectId(null);
      setFocusedPlatform(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToDetail = (section: Exclude<DetailSection, null>) => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', section);
    url.hash = '';
    window.history.pushState({ page: section }, '', url);
    setFocusedProjectId(null);
    setFocusedPlatform(null);
    setActivePage(section);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const navigateToProject = (
    projectId?: string,
    platform?: ProjectPlatform
  ) => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', 'projects');
    url.hash = '';
    window.history.pushState({ page: 'projects' }, '', url);
    setFocusedProjectId(projectId ?? null);
    setFocusedPlatform(platform ?? 'website');
    setActivePage('projects');
    if (!projectId) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const navigateHome = (hash?: string) => {
    const url = new URL(window.location.href);
    url.searchParams.delete('page');
    url.hash = hash ?? '';
    window.history.pushState({ page: null }, '', url);
    setFocusedProjectId(null);
    setFocusedPlatform(null);
    setActivePage(null);
    if (hash) {
      window.requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        target?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col justify-between max-w-[820px] mx-auto px-4 sm:px-gutter-lg py-gutter-lg md:py-gutter-xl">
        <Header
          onNavItemClick={(href) => {
            if (activePage) {
              navigateHome(href);
            }
          }}
        />
        <main className="flex flex-col gap-section my-gutter-xl flex-1">
          {activePage ? (
            <DetailPage
              section={activePage}
              focusedProjectId={focusedProjectId}
              focusedPlatform={focusedPlatform}
              onBack={() => navigateHome()}
              onSelectSection={navigateToDetail}
              onOpenProject={navigateToProject}
            />
          ) : (
            <>
              <Hero onBookCall={() => setBookingOpen(true)} />
              <BentoGrid
                onBookCall={() => setBookingOpen(true)}
                onSelectDetail={navigateToDetail}
              />
            </>
          )}
        </main>
        <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
