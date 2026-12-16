import React from 'react';
import { BookOpen } from 'lucide-react';
import { Lang, POV_LIST, PovId, PROJECT_INFO } from '../data/projectData';
import { prefetchPov } from '../utils/prefetch';

interface TopNavProps {
  activePov: PovId;
  onSelectPov: (pov: PovId) => void;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onOpenQuickRef: () => void;
}

export function TopNav({
  activePov,
  onSelectPov,
  lang,
  onChangeLang,
  onOpenQuickRef,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E6EC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-12 sm:h-14 lg:h-16 max-w-[1320px] items-center justify-between gap-2 sm:gap-3 xl:gap-4 px-3 sm:px-6 lg:px-4 xl:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectPov('home')}
          className="flex items-center gap-2 sm:gap-2.5 text-left shrink-0 cursor-pointer group min-h-[40px]"
        >
          <div className="flex h-8 w-8 sm:h-8.5 sm:w-8.5 items-center justify-center rounded-lg bg-[#141619] text-white group-hover:bg-[#1D4ED8] transition-colors">
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M3 10.5 12 4l9 6.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5.5 9.5V19.5h13V9.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 19.5v-5.5h5v5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className="font-display text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight text-[#141619] leading-none whitespace-nowrap">
              {PROJECT_INFO.name[lang]}
            </div>
            <div className="mt-0.5 text-[11px] text-[#6B7280] leading-none hidden sm:block lg:hidden xl:block whitespace-nowrap">
              {PROJECT_INFO.revision[lang]}
            </div>
          </div>
        </button>

        {/* Desktop horizontal POV navigation */}
        <nav aria-label="House perspectives" className="hidden lg:flex items-center gap-0.5 xl:gap-1 h-full">
          <button
            type="button"
            onClick={() => onSelectPov('home')}
            className={`relative flex h-full items-center px-2 xl:px-3 text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activePov === 'home'
                ? 'text-[#1D4ED8]'
                : 'text-[#4B5563] hover:text-[#141619]'
            }`}
          >
            {lang === 'en' ? 'Overview' : 'मुख्य पृष्ठ'}
            {activePov === 'home' && (
              <span className="absolute inset-x-1.5 xl:inset-x-2 bottom-0 h-[2px] bg-[#1D4ED8]" />
            )}
          </button>

          {POV_LIST.map((pov) => {
            const active = activePov === pov.id;
            return (
              <button
                key={pov.id}
                type="button"
                onClick={() => onSelectPov(pov.id)}
                onMouseEnter={() => prefetchPov(pov.id)}
                onFocus={() => prefetchPov(pov.id)}
                className={`relative flex h-full items-center gap-1 xl:gap-1.5 px-2 xl:px-3 text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'text-[#1D4ED8]' : 'text-[#4B5563] hover:text-[#141619]'
                }`}
              >
                <span className="font-mono text-[10.5px] xl:text-[11px] text-[#9CA3AF]">{pov.step}</span>
                <span>{pov.navLabel[lang]}</span>
                {active && (
                  <span className="absolute inset-x-1.5 xl:inset-x-2 bottom-0 h-[2px] bg-[#1D4ED8]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right utility actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenQuickRef}
            aria-label={lang === 'en' ? 'Quick Key' : 'रंग व नियम'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E6EC] bg-white px-2.5 xl:px-3 text-[12.5px] xl:text-[13px] font-medium text-[#374151] hover:bg-[#F3F4F6] hover:text-[#141619] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span className="hidden xs:inline sm:inline">
              {lang === 'en' ? 'Key' : 'नियम'}
            </span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              {lang === 'en' ? ' · Quick Ref' : ' व रंग'}
            </span>
          </button>

          <div
            className="inline-flex h-9 items-center rounded-lg border border-[#E2E6EC] bg-[#F8FAFC] p-0.5 shrink-0"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`h-7.5 rounded-md px-2 text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-[#141619] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#141619]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('hi')}
              className={`h-7.5 rounded-md px-2 text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'hi'
                  ? 'bg-white text-[#141619] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#141619]'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & tablet scrollable POV bar */}
      <nav
        aria-label="Mobile perspectives"
        className="flex lg:hidden items-center gap-1.5 overflow-x-auto border-t border-[#ECEFF4] bg-[#FAFBFD] px-3 py-1.5 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          type="button"
          onClick={() => onSelectPov('home')}
          className={`h-8 rounded-md px-3 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activePov === 'home'
              ? 'bg-[#1D4ED8] text-white'
              : 'bg-white border border-[#E2E6EC] text-[#374151]'
          }`}
        >
          {lang === 'en' ? 'Overview' : 'सारांश'}
        </button>
        {POV_LIST.map((pov) => {
          const active = activePov === pov.id;
          return (
            <button
              key={pov.id}
              type="button"
              onClick={() => onSelectPov(pov.id)}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-3 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-white border border-[#E2E6EC] text-[#374151]'
              }`}
            >
              <span className={`font-mono text-[11px] ${active ? 'text-blue-200' : 'text-[#9CA3AF]'}`}>
                {pov.step}
              </span>
              <span>{pov.navLabel[lang]}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
