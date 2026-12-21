import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  EmbeddedModuleId,
  Lang,
  POV_LIST,
  PovId,
  PROJECT_INFO,
} from './data/projectData';
import type { OldTankPlan } from './data/povData';
import { TopNav } from './components/TopNav';
import { prefetchThreeVendor } from './utils/prefetch';

const HomeLandingPage = lazy(() =>
  import('./components/HomeLandingPage').then((m) => ({ default: m.HomeLandingPage }))
);
const ConstructionPage = lazy(() =>
  import('./components/ConstructionPage').then((m) => ({ default: m.ConstructionPage }))
);
const WiringPage = lazy(() =>
  import('./components/WiringPage').then((m) => ({ default: m.WiringPage }))
);
const InteriorPage = lazy(() =>
  import('./components/InteriorPage').then((m) => ({ default: m.InteriorPage }))
);
const GardenPage = lazy(() =>
  import('./components/GardenPage').then((m) => ({ default: m.GardenPage }))
);
const WaterPage = lazy(() =>
  import('./components/WaterPage').then((m) => ({ default: m.WaterPage }))
);
const QuickReferenceDrawer = lazy(() =>
  import('./components/QuickReferenceDrawer').then((m) => ({ default: m.QuickReferenceDrawer }))
);

const CHECKLIST_TOTAL = 12;
const WIRING_ZONE_TOTAL = 8;

const STORAGE_KEYS = {
  lang: 'balpur-hub-lang-v1',
  checks: 'balpur-hub-prepour-checks-v1',
  pourDate: 'balpur-hub-pour-date-v1',
  curing: 'balpur-hub-curing-days-v1',
  wiringChecks: 'balpur-hub-wiring-checks-v1',
  wiringNotes: 'balpur-hub-wiring-notes-v1',
  interiorNotes: 'balpur-hub-interior-notes-v1',
  oldTankPlan: 'balpur-hub-old-tank-plan-v1',
  sealingChecks: 'balpur-hub-sealing-checks-v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

const VALID_POVS: PovId[] = ['home', 'construction', 'wiring', 'interior', 'garden', 'water'];

function getInitialPov(): PovId {
  const hash = window.location.hash.replace('#', '') as PovId;
  return VALID_POVS.includes(hash) ? hash : 'home';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => readStorage<Lang>(STORAGE_KEYS.lang, 'en'));
  const [activePov, setActivePov] = useState<PovId>(getInitialPov);
  const [visitedPovs, setVisitedPovs] = useState<Set<PovId>>(() => new Set([getInitialPov()]));
  const [constructionModule, setConstructionModule] = useState<EmbeddedModuleId>('rebar-xray');
  const [wiringModule, setWiringModule] = useState<EmbeddedModuleId>('wiring-walk');
  const [waterModule, setWaterModule] = useState<EmbeddedModuleId>('water-walk');
  const [activeTourId, setActiveTourId] = useState<string>('whole');
  const [quickRefOpen, setQuickRefOpen] = useState(false);

  // Persisted site tools state
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_KEYS.checks, {})
  );
  const [pourDate, setPourDate] = useState<string>(() =>
    readStorage(STORAGE_KEYS.pourDate, '2026-12-15')
  );
  const [curingDays, setCuringDays] = useState<Record<number, boolean>>(() =>
    readStorage(STORAGE_KEYS.curing, {})
  );
  const [wiringChecked, setWiringChecked] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_KEYS.wiringChecks, {})
  );
  const [wiringNotes, setWiringNotes] = useState<string>(() =>
    readStorage(STORAGE_KEYS.wiringNotes, '')
  );
  const [interiorNotes, setInteriorNotes] = useState<string>(() =>
    readStorage(STORAGE_KEYS.interiorNotes, '')
  );
  const [oldTankPlan, setOldTankPlan] = useState<OldTankPlan>(() =>
    readStorage<OldTankPlan>(STORAGE_KEYS.oldTankPlan, 'garden')
  );
  const [sealingChecked, setSealingChecked] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_KEYS.sealingChecks, {})
  );

  // Warm local Three.js vendor script during idle time so 3D views open immediately
  useEffect(() => {
    const win = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (win.requestIdleCallback) {
      win.requestIdleCallback(() => prefetchThreeVendor());
    } else {
      const t = window.setTimeout(prefetchThreeVendor, 600);
      return () => window.clearTimeout(t);
    }
  }, []);

  // Persist to localStorage
  useEffect(() => writeStorage(STORAGE_KEYS.lang, lang), [lang]);
  useEffect(() => writeStorage(STORAGE_KEYS.checks, checkedIds), [checkedIds]);
  useEffect(() => writeStorage(STORAGE_KEYS.pourDate, pourDate), [pourDate]);
  useEffect(() => writeStorage(STORAGE_KEYS.curing, curingDays), [curingDays]);
  useEffect(() => writeStorage(STORAGE_KEYS.wiringChecks, wiringChecked), [wiringChecked]);
  useEffect(() => writeStorage(STORAGE_KEYS.wiringNotes, wiringNotes), [wiringNotes]);
  useEffect(() => writeStorage(STORAGE_KEYS.interiorNotes, interiorNotes), [interiorNotes]);
  useEffect(() => writeStorage(STORAGE_KEYS.oldTankPlan, oldTankPlan), [oldTankPlan]);
  useEffect(() => writeStorage(STORAGE_KEYS.sealingChecks, sealingChecked), [sealingChecked]);

  // Browser hash sync
  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '') as PovId;
      if (VALID_POVS.includes(next)) {
        setActivePov(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Esc closes quick reference drawer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickRefOpen) setQuickRefOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickRefOpen]);

  // Ensure current POV stays marked visited
  useEffect(() => {
    setVisitedPovs((prev) => {
      if (prev.has(activePov)) return prev;
      const next = new Set(prev);
      next.add(activePov);
      return next;
    });
  }, [activePov]);

  const handleSelectPov = useCallback(
    (pov: PovId, moduleId?: EmbeddedModuleId, tourId?: string) => {
      setActivePov(pov);
      if (pov === 'construction' && moduleId) {
        setConstructionModule(moduleId);
      }
      if (pov === 'wiring' && moduleId) {
        setWiringModule(moduleId);
      }
      if (pov === 'water' && moduleId) {
        setWaterModule(moduleId);
      }
      if (tourId) {
        setActiveTourId(tourId);
      }
      try {
        if (window.location.hash !== `#${pov}`) {
          window.history.pushState(null, '', `#${pov}`);
        }
      } catch {
        // ignore history error in sandboxed frames
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const checklistDoneCount = useMemo(
    () => Math.min(CHECKLIST_TOTAL, Object.values(checkedIds).filter(Boolean).length),
    [checkedIds]
  );
  const wiringDoneCount = useMemo(
    () => Math.min(WIRING_ZONE_TOTAL, Object.values(wiringChecked).filter(Boolean).length),
    [wiringChecked]
  );

  const pageFallback = (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12">
      <div className="h-[520px] rounded-xl border border-[#E2E6EC] bg-white/80 animate-pulse" />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#141619]">
      <TopNav
        activePov={activePov}
        onSelectPov={(pov) => handleSelectPov(pov)}
        lang={lang}
        onChangeLang={setLang}
        onOpenQuickRef={() => setQuickRefOpen(true)}
      />

      <main className="flex-1">
        {visitedPovs.has('home') && (
          <div className={activePov === 'home' ? 'block' : 'hidden'}>
            <Suspense fallback={activePov === 'home' ? pageFallback : null}>
              <HomeLandingPage
                lang={lang}
                onSelectPov={handleSelectPov}
                checklistDoneCount={checklistDoneCount}
                checklistTotal={CHECKLIST_TOTAL}
                wiringDoneCount={wiringDoneCount}
                wiringTotal={WIRING_ZONE_TOTAL}
              />
            </Suspense>
          </div>
        )}

        {visitedPovs.has('construction') && (
          <div className={activePov === 'construction' ? 'block' : 'hidden'}>
            <Suspense fallback={activePov === 'construction' ? pageFallback : null}>
              <ConstructionPage
                lang={lang}
                activeModule={constructionModule}
                onSelectModule={setConstructionModule}
                activeTourId={activeTourId}
                onChangeTour={setActiveTourId}
                checkedIds={checkedIds}
                onToggleCheck={(id) => setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }))}
                onResetChecks={() => setCheckedIds({})}
                pourDate={pourDate}
                onChangePourDate={setPourDate}
                curingDays={curingDays}
                onToggleCuringDay={(day) =>
                  setCuringDays((prev) => ({ ...prev, [day]: !prev[day] }))
                }
                onResetCuring={() => setCuringDays({})}
                isPageActive={activePov === 'construction'}
              />
            </Suspense>
          </div>
        )}

        {visitedPovs.has('wiring') && (
          <div className={activePov === 'wiring' ? 'block' : 'hidden'}>
            <Suspense fallback={activePov === 'wiring' ? pageFallback : null}>
              <WiringPage
                lang={lang}
                activeModule={wiringModule}
                onSelectModule={setWiringModule}
                wiringChecked={wiringChecked}
                onToggleWiringZone={(id) =>
                  setWiringChecked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
                wiringNotes={wiringNotes}
                onChangeWiringNotes={setWiringNotes}
                isPageActive={activePov === 'wiring'}
              />
            </Suspense>
          </div>
        )}

        {visitedPovs.has('interior') && (
          <div className={activePov === 'interior' ? 'block' : 'hidden'}>
            <Suspense fallback={activePov === 'interior' ? pageFallback : null}>
              <InteriorPage
                lang={lang}
                interiorNotes={interiorNotes}
                onChangeInteriorNotes={setInteriorNotes}
                isPageActive={activePov === 'interior'}
              />
            </Suspense>
          </div>
        )}

        {visitedPovs.has('garden') && (
          <div className={activePov === 'garden' ? 'block' : 'hidden'}>
            <Suspense fallback={activePov === 'garden' ? pageFallback : null}>
              <GardenPage
                lang={lang}
                onSelectPov={(pov) => handleSelectPov(pov)}
                isPageActive={activePov === 'garden'}
              />
            </Suspense>
          </div>
        )}

        {visitedPovs.has('water') && (
          <div className={activePov === 'water' ? 'block' : 'hidden'}>
            <Suspense fallback={activePov === 'water' ? pageFallback : null}>
              <WaterPage
                lang={lang}
                activeModule={waterModule}
                onSelectModule={setWaterModule}
                oldTankPlan={oldTankPlan}
                onChangeOldTankPlan={setOldTankPlan}
                sealingChecked={sealingChecked}
                onToggleSealingStep={(id) =>
                  setSealingChecked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
                isPageActive={activePov === 'water'}
              />
            </Suspense>
          </div>
        )}
      </main>

      {/* Clean Architectural Web Page Footer with POV Quick Navigation */}
      <footer className="mt-12 border-t border-[#E2E6EC] bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-[#6B7280]">
          <div>
            <span className="font-semibold text-[#141619]">{PROJECT_INFO.name[lang]}</span>
            <span className="mx-2">·</span>
            <span>{PROJECT_INFO.revision[lang]}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {POV_LIST.map((pov) => (
              <button
                key={pov.id}
                type="button"
                onClick={() => handleSelectPov(pov.id)}
                className={`hover:text-[#1D4ED8] transition-colors cursor-pointer ${
                  activePov === pov.id ? 'font-semibold text-[#1D4ED8]' : ''
                }`}
              >
                {pov.step} {pov.navLabel[lang]}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {quickRefOpen && (
        <Suspense fallback={null}>
          <QuickReferenceDrawer
            open={quickRefOpen}
            onClose={() => setQuickRefOpen(false)}
            lang={lang}
          />
        </Suspense>
      )}
    </div>
  );
}
