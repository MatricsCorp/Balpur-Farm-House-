import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Maximize2, Minimize2, Printer, RotateCw } from 'lucide-react';
import {
  EmbeddedModuleId,
  Lang,
  MODULES,
  XRAY_TOURS,
} from '../data/projectData';
import { prefetchModule, prefetchThreeVendor } from '../utils/prefetch';

interface EmbeddedStageProps {
  moduleIds: EmbeddedModuleId[];
  activeModuleId: EmbeddedModuleId;
  onSelectModule: (id: EmbeddedModuleId) => void;
  lang: Lang;
  activeTourId?: string;
  onChangeTour?: (tourId: string) => void;
  heightClass?: string;
}

export function EmbeddedStage({
  moduleIds,
  activeModuleId,
  onSelectModule,
  lang,
  activeTourId = 'whole',
  onChangeTour,
  heightClass = 'h-[62dvh] min-h-[380px] sm:h-[72vh] sm:min-h-[540px] max-h-[820px]',
}: EmbeddedStageProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const mod = MODULES[activeModuleId];
  const initialTourRef = useRef(activeTourId);

  const srcUrl =
    mod.supportsTours && initialTourRef.current
      ? `${mod.filePath}#${initialTourRef.current}`
      : mod.filePath;

  useEffect(() => {
    setLoading(true);
    initialTourRef.current = activeTourId;
    prefetchThreeVendor();
  }, [activeModuleId, reloadKey]);

  useEffect(() => {
    if (loading || moduleIds.length <= 1) return;
    const t = window.setTimeout(() => {
      moduleIds.forEach((id) => {
        if (id !== activeModuleId) prefetchModule(id);
      });
    }, 500);
    return () => window.clearTimeout(t);
  }, [loading, activeModuleId, moduleIds]);

  useEffect(() => {
    if (!mod.supportsTours || !activeTourId || loading) return;
    try {
      const win = iframeRef.current?.contentWindow;
      if (win && win.location.hash !== `#${activeTourId}`) {
        win.location.hash = `#${activeTourId}`;
      }
    } catch {
      // ignore cross-origin hash errors if any
    }
  }, [activeTourId, mod.supportsTours, loading]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  const handlePrint = () => {
    try {
      const win = iframeRef.current?.contentWindow;
      if (win) {
        win.focus();
        win.print();
      }
    } catch {
      // ignore if print is unavailable
    }
  };

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-white'
          : 'rounded-xl border border-[#E2E6EC] bg-white overflow-hidden shadow-[0_1px_4px_rgba(17,24,39,0.04)]'
      }
    >
      {/* Top toolbar of the embedded viewer */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E2E6EC] bg-[#FAFBFD] px-2.5 sm:px-4 py-2 sm:py-2.5 shrink-0">
        {/* Module Switcher Tabs (or single title) */}
        {moduleIds.length > 1 ? (
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 min-w-0 flex-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {moduleIds.map((id) => {
              const item = MODULES[id];
              const active = id === activeModuleId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectModule(id)}
                  onMouseEnter={() => prefetchModule(id)}
                  onFocus={() => prefetchModule(id)}
                  className={`h-9 sm:h-8.5 rounded-lg px-2.5 sm:px-3 text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#141619] text-white'
                      : 'text-[#4B5563] hover:bg-[#ECEFF4] hover:text-[#141619]'
                  }`}
                >
                  {item.shortTitle[lang]}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="min-w-0 flex-1">
            <div className="text-[13.5px] sm:text-[14px] font-semibold text-[#141619] truncate">
              {mod.title[lang]}
            </div>
            <div className="text-[11.5px] sm:text-[12px] text-[#6B7280] truncate">{mod.meta[lang]}</div>
          </div>
        )}

        {/* Controls: Print, Reload, Fullscreen */}
        <div className="flex items-center gap-1.5 shrink-0">
          {mod.printable && (
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex h-9 sm:h-8.5 items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-2.5 sm:px-3 text-[12px] sm:text-[12.5px] font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{lang === 'en' ? 'Print / PDF' : 'प्रिंट / PDF'}</span>
              <span className="sm:hidden">{lang === 'en' ? 'PDF' : 'प्रिंट'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            title={lang === 'en' ? 'Reload model' : 'रीलोड करें'}
            aria-label={lang === 'en' ? 'Reload model' : 'रीलोड करें'}
            className="inline-flex h-9 w-9 sm:h-8.5 sm:w-8.5 items-center justify-center rounded-lg border border-[#E2E6EC] bg-white text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#141619] transition-colors cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="inline-flex h-9 sm:h-8.5 items-center gap-1.5 rounded-lg border border-[#E2E6EC] bg-white px-2.5 text-[12px] sm:text-[12.5px] font-medium text-[#374151] hover:bg-[#F3F4F6] hover:text-[#141619] transition-colors whitespace-nowrap cursor-pointer"
          >
            {fullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                {lang === 'en' ? 'Back' : 'लौटें'}
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="sm:hidden">{lang === 'en' ? 'Full' : 'फुल'}</span>
                <span className="hidden sm:inline">
                  {lang === 'en' ? 'Fullscreen' : 'फुलस्क्रीन'}
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Subtitle bar when multiple modules exist (hidden on small screens to maximize canvas space) */}
      {moduleIds.length > 1 && (
        <div className="hidden sm:flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEFF4] bg-white px-4 py-2 text-[12.5px] text-[#4B5563] shrink-0">
          <span className="truncate">{mod.subtitle[lang]}</span>
          <span className="font-mono text-[11.5px] text-[#6B7280] shrink-0">{mod.meta[lang]}</span>
        </div>
      )}

      {/* X-ray 15-tour quick jump bar */}
      {mod.supportsTours && (
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#E2E6EC] bg-white px-3 py-1.5 sm:px-3.5 sm:py-2 shrink-0 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] pr-1 whitespace-nowrap shrink-0">
            {lang === 'en' ? 'Tours' : 'जोड़'}
          </span>
          {XRAY_TOURS.map((tour) => {
            const isActive = activeTourId === tour.id;
            return (
              <button
                key={tour.id}
                type="button"
                onClick={() => onChangeTour?.(tour.id)}
                title={tour.summary[lang]}
                className={`h-8 sm:h-7 rounded-md px-2.5 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB] hover:text-[#141619]'
                }`}
              >
                {tour.label[lang]}
              </button>
            );
          })}
        </div>
      )}

      {/* Embedded iframe canvas */}
      <div
        className={`relative w-full bg-[#F6F7F9] ${
          fullscreen ? 'flex-1 min-h-0' : heightClass
        }`}
      >
        {loading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#F6F7F9]/95">
            <Loader2 className="h-6 w-6 animate-spin text-[#1D4ED8]" />
            <div className="text-[13.5px] font-medium text-[#141619]">
              {lang === 'en' ? `Loading ${mod.shortTitle.en}…` : `${mod.shortTitle.hi} लोड हो रहा है…`}
            </div>
          </div>
        )}

        <iframe
          key={`${activeModuleId}-${reloadKey}`}
          ref={iframeRef}
          src={srcUrl}
          title={mod.title[lang]}
          onLoad={() => setLoading(false)}
          className="h-full w-full border-0 block"
          allow="fullscreen"
        />
      </div>
    </div>
  );
}
