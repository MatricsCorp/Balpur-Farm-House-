import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Maximize2, Minimize2, Printer, RotateCw } from 'lucide-react';
import {
  EmbeddedModuleId,
  Lang,
  MODULES,
  XRAY_TOURS,
} from '../data/projectData';
import {
  isWebGlFrameAllowed,
  isWebGlModule,
  prefetchModule,
  prefetchThreeVendor,
  subscribeWebGlPool,
  touchWebGlFrame,
} from '../utils/prefetch';

interface EmbeddedStageProps {
  moduleIds: EmbeddedModuleId[];
  activeModuleId: EmbeddedModuleId;
  onSelectModule: (id: EmbeddedModuleId) => void;
  lang: Lang;
  activeTourId?: string;
  onChangeTour?: (tourId: string) => void;
  heightClass?: string;
  isPageActive?: boolean;
  plus8Message?: { type: 'balpur-plus8-depths'; depths: Record<string, number>; summary: string };
}

export function EmbeddedStage({
  moduleIds,
  activeModuleId,
  onSelectModule,
  lang,
  activeTourId = 'whole',
  onChangeTour,
  heightClass = 'h-[62dvh] min-h-[380px] sm:h-[72vh] sm:min-h-[540px] max-h-[820px]',
  isPageActive = true,
  plus8Message,
}: EmbeddedStageProps) {
  const stageKey = useMemo(() => moduleIds.join(','), [moduleIds]);
  const getPoolKey = useCallback(
    (id: EmbeddedModuleId) => `${stageKey}::${id}`,
    [stageKey]
  );

  const iframeRefs = useRef<Partial<Record<EmbeddedModuleId, HTMLIFrameElement | null>>>({});
  const initialToursRef = useRef<Partial<Record<EmbeddedModuleId, string>>>({
    [activeModuleId]: activeTourId,
  });

  const [mountedIds, setMountedIds] = useState<EmbeddedModuleId[]>(() => {
    if (isPageActive && isWebGlModule(activeModuleId)) {
      touchWebGlFrame(`${moduleIds.join(',')}::${activeModuleId}`);
    }
    return isPageActive ? [activeModuleId] : [];
  });
  const [reloadCounts, setReloadCounts] = useState<Partial<Record<EmbeddedModuleId, number>>>({});
  const [readyKeys, setReadyKeys] = useState<Record<string, boolean>>({});
  const [fullscreen, setFullscreen] = useState(false);

  const mod = MODULES[activeModuleId];
  const activeReload = reloadCounts[activeModuleId] ?? 0;
  const activeFrameInstanceKey = `${activeModuleId}-${activeReload}`;
  const isCurrentLoading = !readyKeys[activeFrameInstanceKey];

  // Keep active module mounted when visible, and respect the global WebGL LRU cap
  useEffect(() => {
    if (!isPageActive) return;
    if (!initialToursRef.current[activeModuleId]) {
      initialToursRef.current[activeModuleId] = activeTourId;
    }
    if (isWebGlModule(activeModuleId)) {
      touchWebGlFrame(getPoolKey(activeModuleId));
    }
    prefetchThreeVendor();
    setMountedIds((prev) => {
      const next = prev.includes(activeModuleId) ? prev : [...prev, activeModuleId];
      return next.filter((id) => !isWebGlModule(id) || isWebGlFrameAllowed(getPoolKey(id)));
    });
  }, [activeModuleId, activeTourId, getPoolKey, isPageActive]);

  // Evict older WebGL frames from hidden stages when another stage hits the global cap
  useEffect(() => {
    return subscribeWebGlPool(() => {
      setMountedIds((prev) => {
        const filtered = prev.filter(
          (id) => !isWebGlModule(id) || isWebGlFrameAllowed(getPoolKey(id))
        );
        return filtered.length === prev.length ? prev : filtered;
      });
    });
  }, [getPoolKey]);

  // Listen for early "balpur-ready" signals from embedded 3D modules so we hide spinner on first draw
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!e.data || e.data.type !== 'balpur-ready') return;
      for (const id of mountedIds) {
        const win = iframeRefs.current[id]?.contentWindow;
        if (win && e.source === win) {
          const instanceKey = `${id}-${reloadCounts[id] ?? 0}`;
          setReadyKeys((prev) => (prev[instanceKey] ? prev : { ...prev, [instanceKey]: true }));
          break;
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [mountedIds, reloadCounts]);

  // Pause background animation loops in hidden iframes and wake active ones cleanly
  useEffect(() => {
    mountedIds.forEach((id) => {
      const shouldBeActive = isPageActive && id === activeModuleId;
      try {
        iframeRefs.current[id]?.contentWindow?.postMessage(
          { type: 'balpur-active', active: shouldBeActive },
          '*'
        );
      } catch {
        // ignore if frame not ready
      }
    });
  }, [mountedIds, activeModuleId, isPageActive, readyKeys]);

  // Idle prefetch of sibling modules inside this stage
  useEffect(() => {
    if (!isPageActive || isCurrentLoading || moduleIds.length <= 1) return;
    const t = window.setTimeout(() => {
      moduleIds.forEach((id) => {
        if (id !== activeModuleId) prefetchModule(id);
      });
    }, 500);
    return () => window.clearTimeout(t);
  }, [isPageActive, isCurrentLoading, activeModuleId, moduleIds]);

  // Sync X-ray tour hash without reloading the iframe
  useEffect(() => {
    if (!isPageActive || !mod.supportsTours || !activeTourId || isCurrentLoading) return;
    try {
      const win = iframeRefs.current[activeModuleId]?.contentWindow;
      if (win && win.location.hash !== `#${activeTourId}`) {
        win.location.hash = `#${activeTourId}`;
      }
    } catch {
      // ignore cross-origin hash errors if any
    }
  }, [isPageActive, activeModuleId, activeTourId, mod.supportsTours, isCurrentLoading]);

  // Forward live +8 ft as-cast beam depths into the embedded plus8-3d check model
  useEffect(() => {
    if (!plus8Message || !mountedIds.includes('plus8-3d')) return;
    try {
      iframeRefs.current['plus8-3d']?.contentWindow?.postMessage(plus8Message, '*');
    } catch {
      // ignore if frame not ready
    }
  }, [plus8Message, mountedIds, readyKeys]);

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
      const win = iframeRefs.current[activeModuleId]?.contentWindow;
      if (win) {
        win.focus();
        win.print();
      }
    } catch {
      // ignore if print is unavailable
    }
  };

  const handleReload = () => {
    initialToursRef.current[activeModuleId] = activeTourId;
    setReloadCounts((prev) => ({
      ...prev,
      [activeModuleId]: (prev[activeModuleId] ?? 0) + 1,
    }));
  };

  const markFrameReady = (id: EmbeddedModuleId, rCount: number) => {
    const instanceKey = `${id}-${rCount}`;
    setReadyKeys((prev) => (prev[instanceKey] ? prev : { ...prev, [instanceKey]: true }));
    try {
      iframeRefs.current[id]?.contentWindow?.postMessage(
        { type: 'balpur-active', active: isPageActive && id === activeModuleId },
        '*'
      );
    } catch {
      // ignore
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
            onClick={handleReload}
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
        {isCurrentLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#F6F7F9]/95">
            <Loader2 className="h-6 w-6 animate-spin text-[#1D4ED8]" />
            <div className="text-[13.5px] font-medium text-[#141619]">
              {lang === 'en' ? `Loading ${mod.shortTitle.en}…` : `${mod.shortTitle.hi} लोड हो रहा है…`}
            </div>
          </div>
        )}

        {mountedIds.map((id) => {
          const item = MODULES[id];
          const rCount = reloadCounts[id] ?? 0;
          const instanceKey = `${id}-${rCount}`;
          const initialTour = initialToursRef.current[id];
          const srcUrl =
            item.supportsTours && initialTour
              ? `${item.filePath}#${initialTour}`
              : item.filePath;
          const isCurrent = id === activeModuleId;

          return (
            <iframe
              key={instanceKey}
              ref={(el) => {
                iframeRefs.current[id] = el;
              }}
              src={srcUrl}
              title={item.title[lang]}
              onLoad={() => markFrameReady(id, rCount)}
              className={isCurrent ? 'h-full w-full border-0 block' : 'hidden'}
              allow="fullscreen"
            />
          );
        })}
      </div>
    </div>
  );
}
