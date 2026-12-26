import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Ban,
  Calculator,
  Calendar,
  Check,
  CheckSquare,
  Droplets,
  Layers,
  RotateCcw,
  Ruler,
} from 'lucide-react';
import {
  CONCRETE_MIX_GUIDE,
  COVER_SPECS,
  DESHUTTERING_MILESTONES,
  ELEVATION_ZONES,
  EmbeddedModuleId,
  Lang,
  PRE_POUR_CHECKLIST,
  REBAR_SPECS,
  XRAY_TOURS,
} from '../data/projectData';
import { EmbeddedStage } from './EmbeddedStage';
import { TmtTyingGuidePanel } from './TmtTyingGuidePanel';
import { SlabPipeCastingPlan } from './SlabPipeCastingPlan';
import { AsBuiltPlus8Panel } from './AsBuiltPlus8Panel';
import {
  AsBuiltOverrides,
  computeAsBuiltTotals,
  DEFAULT_AS_BUILT_OVERRIDES,
} from '../data/asBuiltPlus8Data';

type ToolTab = 'asbuilt' | 'pipes' | 'guide' | 'checklist' | 'curing' | 'reference';
type ChecklistFilter = 'all' | 'remaining' | 'done';

const ASBUILT_STORAGE_KEY = 'balpur-hub-asbuilt-plus8-v1';

const CONSTRUCTION_MODULES: EmbeddedModuleId[] = [
  'plus8-3d',
  'rebar-xray',
  'house-3d',
  's3-drawing',
  'guide-6',
  'guide-13',
];

interface ConstructionPageProps {
  lang: Lang;
  activeModule: EmbeddedModuleId;
  onSelectModule: (id: EmbeddedModuleId) => void;
  activeTourId: string;
  onChangeTour: (tourId: string) => void;
  checkedIds: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
  onResetChecks: () => void;
  pourDate: string;
  onChangePourDate: (date: string) => void;
  curingDays: Record<number, boolean>;
  onToggleCuringDay: (day: number) => void;
  onResetCuring: () => void;
  isPageActive?: boolean;
}

function addDays(isoDate: string, days: number): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return '—';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function ConstructionPage({
  lang,
  activeModule,
  onSelectModule,
  activeTourId,
  onChangeTour,
  checkedIds,
  onToggleCheck,
  onResetChecks,
  pourDate,
  onChangePourDate,
  curingDays,
  onToggleCuringDay,
  onResetCuring,
  isPageActive = true,
}: ConstructionPageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [selectedElevationId, setSelectedElevationId] = useState('porch-level');
  const [activeTab, setActiveTab] = useState<ToolTab>('asbuilt');
  const [filter, setFilter] = useState<ChecklistFilter>('all');
  const [confirmResetChecks, setConfirmResetChecks] = useState(false);
  const [confirmResetCuring, setConfirmResetCuring] = useState(false);
  const [asBuiltOverrides, setAsBuiltOverrides] = useState<AsBuiltOverrides>(() => {
    try {
      const raw = window.localStorage.getItem(ASBUILT_STORAGE_KEY);
      if (!raw) return DEFAULT_AS_BUILT_OVERRIDES;
      return { ...DEFAULT_AS_BUILT_OVERRIDES, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_AS_BUILT_OVERRIDES;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(ASBUILT_STORAGE_KEY, JSON.stringify(asBuiltOverrides));
    } catch {
      // ignore storage errors
    }
  }, [asBuiltOverrides]);

  const asBuiltTotals = useMemo(
    () => computeAsBuiltTotals(asBuiltOverrides),
    [asBuiltOverrides]
  );

  const plus8Message = useMemo(
    () => ({
      type: 'balpur-plus8-depths' as const,
      depths: asBuiltOverrides.beamDepthsIn,
      summary: `Carpet ≈ ${Math.round(asBuiltTotals.totalCarpet)} sq ft · Shuttering ≈ ${Math.round(asBuiltTotals.totalShutter).toLocaleString('en-IN')} sq ft @ ₹${asBuiltOverrides.ratePerSqFt} = ₹${asBuiltTotals.totalBill.toLocaleString('en-IN')}`,
    }),
    [asBuiltOverrides.beamDepthsIn, asBuiltOverrides.ratePerSqFt, asBuiltTotals]
  );

  const safeModule: EmbeddedModuleId = CONSTRUCTION_MODULES.includes(activeModule)
    ? activeModule
    : 'plus8-3d';

  const activeZone =
    ELEVATION_ZONES.find((z) => z.id === selectedElevationId) ?? ELEVATION_ZONES[2];
  const featuredTours = XRAY_TOURS.filter((t) => t.featured);
  const totalSteelKg = REBAR_SPECS.reduce((acc, s) => acc + s.kg, 0);

  const doneCount = useMemo(
    () => PRE_POUR_CHECKLIST.filter((item) => checkedIds[item.id]).length,
    [checkedIds]
  );
  const totalCount = PRE_POUR_CHECKLIST.length;
  const pct = Math.round((doneCount / totalCount) * 100);

  const filteredItems = useMemo(() => {
    if (filter === 'remaining') return PRE_POUR_CHECKLIST.filter((i) => !checkedIds[i.id]);
    if (filter === 'done') return PRE_POUR_CHECKLIST.filter((i) => checkedIds[i.id]);
    return PRE_POUR_CHECKLIST;
  }, [filter, checkedIds]);

  const curingCompletedCount = useMemo(
    () => Array.from({ length: 21 }, (_, idx) => idx + 1).filter((d) => curingDays[d]).length,
    [curingDays]
  );

  const jumpToStage = (modId: EmbeddedModuleId, tourId?: string) => {
    onSelectModule(modId);
    if (tourId) onChangeTour(tourId);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-7 sm:space-y-10">
      {/* POV Editorial Header */}
      <header className="space-y-1.5 sm:space-y-2 border-b border-[#E2E6EC] pb-4 sm:pb-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px] sm:text-[12.5px] font-medium text-[#6B7280]">
          <span className="font-mono font-semibold text-[#1D4ED8]">01</span>
          <span>·</span>
          <span>
            {lang === 'en'
              ? 'Contractor, Mistri & Structural Engineer Perspective'
              : 'ठेकेदार, मिस्त्री और स्ट्रक्चरल इंजीनियर दृष्टिकोण'}
          </span>
          <span>·</span>
          <span>{lang === 'en' ? 'Rev. 26 Dec 2026 (+8 ft Site Measured)' : 'संशोधन 26 दिसंबर 2026 (+8 ft असली माप)'}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-[34px] font-semibold tracking-tight text-[#141619]">
          {lang === 'en' ? 'Construction & Structural RCC' : 'निर्माण व आरसीसी संरचना'}
        </h1>
        <p className="max-w-3xl text-[13.5px] sm:text-[14.5px] text-[#4B5563] leading-relaxed">
          {lang === 'en'
            ? `Inspect the new slanted-north +8 ft As-Built 3D model (25–26 Dec), live carpet area (~973 sq ft) & shuttering bill (₹43/sq ft ≈ ₹68,500), Fe500 rebar X-ray, printable Hindi guides, and ${totalCount}-point checklist.`
            : `नया तिरछी-उत्तरी-लाइन +8 ft असली 3D मॉडल (25–26 दिसं.), लाइव कारपेट एरिया (~973 sq ft) व शटरिंग बिल (₹43/sq ft ≈ ₹68,500), सरिया X-ray, हिंदी गाइड और ${totalCount}-पॉइंट जांच देखें।`}
        </p>
      </header>

      {/* Open As-Built Verification Notice (26–27 Dec 2026) */}
      <section className="rounded-xl border border-[#F59E0B]/45 bg-[#FFFBEB] p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-[#B45309] shrink-0 mt-0.5" />
        <div className="space-y-1 text-[13px] leading-relaxed text-[#78350F]">
          <div className="font-semibold text-[#92400E]">
            {lang === 'en'
              ? '26 Dec As-Built Status — Provisional Shuttering Bill Pending 27 Dec Beam Depths'
              : '26 दिसंबर स्थिति — 27 दिसंबर की असली बीम ऊँचाइयों के बाद अंतिम शटरिंग बिल'}
          </div>
          <p>
            {lang === 'en'
              ? 'Confirmed: all beams 9″ wide; B5-KB = 9½″ as cast; B5-S = 16″ (porch depth, aligned w/ B2-S); B5-SB cast earlier (excluded); S3 is ONE single slab; walkway & landing flush at +8′0″; rate ₹43/sq ft. Still open: 27 Dec beam depths, XXXX strip (S4) beam vs slab, wall under B4, RCC stair inclusion, and 9″ B5-E gap (19′3″ vs 18′6″).'
              : 'पुष्ट: सभी बीम 9″ चौड़े; B5-KB = 9½″; B5-S = 16″ (बरामदे बराबर, B2-S सीध में); B5-SB पहले ढला (बाहर); S3 एकल स्लैब; वॉकवे व लैंडिंग +8′0″; दर ₹43/sq ft। बाकी: 27 दिसं. बीम ऊँचाइयाँ, XXXX पट्टी (S4), B4 के नीचे दीवार, RCC सीढ़ी और B5-E का 9″ अंतर।'}
          </p>
        </div>
      </section>

      {/* 4-column Structural Material Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-xl border border-[#E2E6EC] bg-[#E2E6EC] overflow-hidden">
        <div className="bg-white p-4 sm:p-5">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Total Fe500 TMT Steel' : 'कुल Fe500 TMT सरिया'}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold tabular-nums text-[#141619]">
              1,970 kg
            </span>
            <span className="font-mono text-[12px] text-[#6B7280]">292 × 12m</span>
          </div>
          <div className="mt-3 flex h-2 w-full overflow-hidden rounded-sm bg-[#F3F4F6]">
            {REBAR_SPECS.map((bar) => (
              <div
                key={bar.dia}
                style={{ width: `${(bar.kg / totalSteelKg) * 100}%`, backgroundColor: bar.color }}
                title={`${bar.dia}: ${bar.kg} kg`}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] tabular-nums text-[#6B7280]">
            <span>8mm: 710</span>
            <span>10mm: 810</span>
            <span>12mm: 240</span>
            <span>16mm: 210</span>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Cement Estimate' : 'अनुमानित सीमेंट'}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold tabular-nums text-[#141619]">192</span>
            <span className="text-[13px] text-[#6B7280]">{lang === 'en' ? 'bags (50 kg)' : 'बोरी'}</span>
          </div>
          <p className="mt-3 text-[12.5px] text-[#4B5563] tabular-nums">
            {lang === 'en'
              ? 'Lot 1: 155 bags · Lot 2 (+11′ roof): 37 bags'
              : 'लॉट 1: 155 बोरी · लॉट 2 (+11′ छत): 37 बोरी'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Sand, Aggregate & Rings' : 'रेत, गिट्टी व बीम रिंग'}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold tabular-nums text-[#141619]">
              8.5 / 17.2
            </span>
            <span className="font-mono text-[12px] text-[#6B7280]">m³</span>
          </div>
          <p className="mt-3 text-[12.5px] text-[#4B5563] tabular-nums">
            {lang === 'en'
              ? '648 closed 135° stirrups · 101 rebar chairs'
              : '648 बंद 135° रिंग · 101 सरिया चेयर'}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Pre-Pour Checklist' : 'प्री-पोर जांच प्रगति'}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold tabular-nums text-[#141619]">
              {doneCount}/{totalCount}
            </span>
            <span className="font-mono text-[12px] tabular-nums text-[#16A34A]">{pct}%</span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-sm bg-[#F3F4F6]">
            <div
              className="h-full bg-[#16A34A] transition-[width] duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-2 text-[12px] text-[#4B5563]">
            {lang === 'en' ? 'Saved locally on this device' : 'डिवाइस पर स्वतः सुरक्षित'}
          </p>
        </div>
      </section>

      {/* Interactive Embedded Stage (5 construction views) */}
      <section ref={stageRef} className="scroll-mt-20">
        <EmbeddedStage
          moduleIds={CONSTRUCTION_MODULES}
          activeModuleId={safeModule}
          onSelectModule={onSelectModule}
          lang={lang}
          activeTourId={activeTourId}
          onChangeTour={onChangeTour}
          isPageActive={isPageActive}
          plus8Message={plus8Message}
        />
      </section>

      {/* Interactive Elevation Map + Critical Joint Shortcuts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-xl border border-[#E2E6EC] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-[17px] font-semibold text-[#141619]">
                {lang === 'en' ? 'Interactive Slab & Elevation Map' : 'इंटरैक्टिव तल और ऊँचाई नक्शा'}
              </h2>
              <span className="font-mono text-[11.5px] text-[#6B7280]">
                {lang === 'en' ? 'Click any level to inspect' : 'किसी भी तल पर क्लिक करें'}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7">
                <svg
                  viewBox="0 0 360 220"
                  className="w-full h-auto rounded-lg border border-[#ECEFF4] bg-[#FAFBFD]"
                  role="img"
                  aria-label="Balpur House elevation schematic"
                >
                  <line x1="12" y1="194" x2="348" y2="194" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
                  <g onClick={() => setSelectedElevationId('upper-roof')} className="cursor-pointer">
                    <rect x="126" y="20" width="138" height="16" rx="2" fill={selectedElevationId === 'upper-roof' ? '#DBEAFE' : '#F1F5F9'} stroke={selectedElevationId === 'upper-roof' ? '#1D4ED8' : '#94A3B8'} strokeWidth={selectedElevationId === 'upper-roof' ? '2' : '1'} strokeDasharray="4 2" />
                    <text x="195" y="31" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#334155">+20′0″ Upper Roof</text>
                  </g>
                  <g onClick={() => setSelectedElevationId('bedroom-roof')} className="cursor-pointer">
                    <rect x="232" y="76" width="102" height="22" rx="2" fill={selectedElevationId === 'bedroom-roof' ? '#DBEAFE' : '#FEF3C7'} stroke={selectedElevationId === 'bedroom-roof' ? '#1D4ED8' : '#D68910'} strokeWidth={selectedElevationId === 'bedroom-roof' ? '2' : '1.2'} />
                    <text x="283" y="90" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="#1E293B">+11′0″ S5 / B6</text>
                  </g>
                  <g onClick={() => setSelectedElevationId('porch-level')} className="cursor-pointer">
                    <rect x="24" y="108" width="114" height="18" rx="2" fill={selectedElevationId === 'porch-level' ? '#DBEAFE' : '#DCFCE7'} stroke={selectedElevationId === 'porch-level' ? '#1D4ED8' : '#2E7D5B'} strokeWidth={selectedElevationId === 'porch-level' ? '2' : '1.2'} />
                    <text x="81" y="120" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="#1E293B">+8′0″ S1 / Walk / Lnd</text>
                    <rect x="146" y="106" width="38" height="14" rx="2" fill={selectedElevationId === 'porch-level' ? '#DBEAFE' : '#FEE2E2'} stroke={selectedElevationId === 'porch-level' ? '#1D4ED8' : '#C0392B'} strokeWidth={selectedElevationId === 'porch-level' ? '2' : '1.2'} />
                    <text x="165" y="116" textAnchor="middle" fontSize="7.6" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="#1E293B">B5-S/T1</text>
                  </g>
                  <g onClick={() => setSelectedElevationId('mezz-level')} className="cursor-pointer">
                    <rect x="142" y="124" width="102" height="18" rx="2" fill={selectedElevationId === 'mezz-level' ? '#DBEAFE' : '#E0F2FE'} stroke={selectedElevationId === 'mezz-level' ? '#1D4ED8' : '#2E86AB'} strokeWidth={selectedElevationId === 'mezz-level' ? '2' : '1.2'} />
                    <text x="193" y="136" textAnchor="middle" fontSize="8.7" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="#1E293B">+7′5″ S2 / S3 (1)</text>
                  </g>
                  <g onClick={() => setSelectedElevationId('band-soffit')} className="cursor-pointer">
                    <rect x="138" y="146" width="196" height="15" rx="2" fill={selectedElevationId === 'band-soffit' ? '#DBEAFE' : '#F3F4F6'} stroke={selectedElevationId === 'band-soffit' ? '#1D4ED8' : '#64748B'} strokeWidth={selectedElevationId === 'band-soffit' ? '2' : '1'} />
                    <text x="236" y="156.5" textAnchor="middle" fontSize="8.4" fontFamily="JetBrains Mono, monospace" fill="#334155">+6′8″ B5 (KB 9½″ · S 16″)</text>
                  </g>
                  <g onClick={() => setSelectedElevationId('plinth-level')} className="cursor-pointer">
                    <rect x="24" y="186" width="114" height="18" rx="2" fill={selectedElevationId === 'plinth-level' ? '#DBEAFE' : '#F1F5F9'} stroke={selectedElevationId === 'plinth-level' ? '#1D4ED8' : '#64748B'} strokeWidth={selectedElevationId === 'plinth-level' ? '2' : '1'} />
                    <text x="81" y="198" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#334155">−2′0″ Porch / Yard</text>
                    <rect x="142" y="174" width="192" height="20" rx="2" fill={selectedElevationId === 'plinth-level' ? '#DBEAFE' : '#F1F5F9'} stroke={selectedElevationId === 'plinth-level' ? '#1D4ED8' : '#64748B'} strokeWidth={selectedElevationId === 'plinth-level' ? '2' : '1'} />
                    <text x="238" y="187" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#334155">+0′0″ House Plinth (25 × 30 ft)</text>
                  </g>
                  <line x1="34" y1="126" x2="34" y2="186" stroke="#94A3B8" strokeWidth="2.5" />
                  <line x1="138" y1="36" x2="138" y2="174" stroke="#64748B" strokeWidth="2.5" />
                  <line x1="238" y1="98" x2="238" y2="174" stroke="#64748B" strokeWidth="2.5" />
                  <line x1="328" y1="98" x2="328" y2="174" stroke="#64748B" strokeWidth="2.5" />
                </svg>
              </div>
              <div className="sm:col-span-5 space-y-1">
                {ELEVATION_ZONES.map((zone) => (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedElevationId(zone.id)}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[12.5px] transition-colors cursor-pointer ${
                      selectedElevationId === zone.id
                        ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                        : 'text-[#4B5563] hover:bg-[#F3F4F6]'
                    }`}
                  >
                    <span className="font-mono text-[11.5px] tabular-nums shrink-0 mr-2">{zone.level}</span>
                    <span className="truncate">{zone.label[lang]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#ECEFF4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[12px] font-semibold text-[#1D4ED8]">{activeZone.level}</span>
                <span className="text-[13.5px] font-semibold text-[#141619] truncate">{activeZone.label[lang]}</span>
              </div>
              <p className="mt-0.5 text-[12.5px] text-[#4B5563]">{activeZone.detail[lang]}</p>
            </div>
            <button
              type="button"
              onClick={() => jumpToStage(activeZone.targetModule, activeZone.targetTour)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-[12.5px] font-medium text-[#141619] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'en' ? 'Load in Viewer' : 'व्यूअर में खोलें'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-[#E2E6EC] bg-white p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-[17px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Critical 3D Joint Shortcuts' : 'मुख्य 3D जोड़ शॉर्टकट'}
            </h2>
            <button
              type="button"
              onClick={() => jumpToStage('rebar-xray', 'whole')}
              className="text-[12.5px] font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              {lang === 'en' ? 'Whole cage' : 'पूरा ढांचा'}
            </button>
          </div>
          <p className="mt-1 text-[12.5px] text-[#6B7280]">
            {lang === 'en'
              ? 'Jump straight to any beam crossing or stair bend in the X-ray viewer above.'
              : 'ऊपर X-ray व्यूअर में सीधे किसी भी बीम जोड़ या सीढ़ी मोड़ पर जाएं।'}
          </p>
          <div className="mt-3 divide-y divide-[#F0F2F5] border-t border-b border-[#F0F2F5]">
            {featuredTours.map((tour) => (
              <button
                key={tour.id}
                type="button"
                onClick={() => jumpToStage('rebar-xray', tour.id)}
                className="group flex w-full items-center justify-between gap-3 py-2.5 px-1.5 -mx-1.5 rounded text-left hover:bg-[#FAFBFD] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[#141619] group-hover:text-[#1D4ED8]">
                    {tour.label[lang]}
                  </div>
                  <div className="text-[12px] text-[#6B7280] truncate">{tour.summary[lang]}</div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF] group-hover:text-[#1D4ED8]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Site Execution Workbench: Checklist, Curing & Steel/Mix Reference */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E6EC] pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#141619]">
              {lang === 'en' ? 'Site Execution & Concreting Toolkit' : 'साइट कार्य व ढलाई टूलकिट'}
            </h2>
            <p className="text-[13.5px] text-[#4B5563]">
              {lang === 'en'
                ? `Slab-casting pipe & no-go beam drawing, bar-bender tying guide, ${totalCount}-point check, curing tracker, and mix recipes.`
                : `स्लैब पाइप व नो-गो बीम नक्शा, सरिया बंधाई गाइड, ${totalCount}-पॉइंट जांच, तराई कैलेंडर और बक्सा माप मसाला तालिका।`}
            </p>
          </div>
          <div
            role="tablist"
            className="inline-flex max-w-full overflow-x-auto rounded-lg border border-[#E2E6EC] bg-white p-1 shrink-0 self-start sm:self-auto [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'asbuilt'}
              onClick={() => setActiveTab('asbuilt')}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'asbuilt' ? 'bg-[#1D4ED8] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              {lang === 'en' ? '+8 ft As-Built & Bill' : '+8 ft माप व बिल'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pipes'}
              onClick={() => setActiveTab('pipes')}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'pipes' ? 'bg-[#1D4ED8] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <Ban className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Pipes & No-Go Beams' : 'पाइप व No-Go बीम'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'guide'}
              onClick={() => setActiveTab('guide')}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'guide' ? 'bg-[#1D4ED8] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Tying Guide' : 'सरिया बंधाई गाइड'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'checklist'}
              onClick={() => setActiveTab('checklist')}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'checklist' ? 'bg-[#1D4ED8] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <CheckSquare className="h-3.5 w-3.5" />
              {lang === 'en' ? `${totalCount}-Point Check` : `${totalCount}-पॉइंट जांच`}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'curing'}
              onClick={() => setActiveTab('curing')}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'curing' ? 'bg-[#1D4ED8] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <Droplets className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Curing & Props' : 'तराई व शटरिंग'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reference'}
              onClick={() => setActiveTab('reference')}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'reference' ? 'bg-[#1D4ED8] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Steel & Mix' : 'सरिया व मसाला'}
            </button>
          </div>
        </div>

        {/* As-Built +8 ft Site Measurements, Carpet & Shuttering Bill Tab */}
        {activeTab === 'asbuilt' && (
          <AsBuiltPlus8Panel
            lang={lang}
            overrides={asBuiltOverrides}
            onChangeOverrides={setAsBuiltOverrides}
            onOpen3D={(modId) => jumpToStage(modId)}
          />
        )}

        {/* Slab-Casting Pipe & No-Go Beams Plan Tab */}
        {activeTab === 'pipes' && (
          <SlabPipeCastingPlan lang={lang} onJumpToStage={jumpToStage} />
        )}

        {/* TMT Tying Guide Tab */}
        {activeTab === 'guide' && (
          <TmtTyingGuidePanel lang={lang} onJumpToStage={jumpToStage} />
        )}

        {/* Checklist Tab */}
        {activeTab === 'checklist' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#E2E6EC] bg-white p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'remaining', 'done'] as ChecklistFilter[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`h-8.5 rounded-md border px-3 text-[12.5px] font-medium transition-colors cursor-pointer ${
                      filter === f
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#E2E6EC] bg-white text-[#4B5563] hover:text-[#141619]'
                    }`}
                  >
                    {f === 'all' && (lang === 'en' ? `All (${totalCount})` : `सभी (${totalCount})`)}
                    {f === 'remaining' &&
                      (lang === 'en'
                        ? `Remaining (${totalCount - doneCount})`
                        : `बाकी (${totalCount - doneCount})`)}
                    {f === 'done' && (lang === 'en' ? `Done (${doneCount})` : `पूर्ण (${doneCount})`)}
                  </button>
                ))}
              </div>

              {doneCount > 0 && !confirmResetChecks && (
                <button
                  type="button"
                  onClick={() => setConfirmResetChecks(true)}
                  className="inline-flex h-8.5 items-center gap-1 rounded-md border border-[#E2E6EC] px-2.5 text-[12.5px] font-medium text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {lang === 'en' ? 'Reset' : 'रीसेट'}
                </button>
              )}

              {confirmResetChecks && (
                <div className="inline-flex items-center gap-2 rounded-md border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1 text-[12.5px]">
                  <span className="text-[#991B1B] font-medium">
                    {lang === 'en' ? 'Clear all checks?' : 'सब हटाएं?'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetChecks();
                      setConfirmResetChecks(false);
                    }}
                    className="font-semibold text-[#DC2626] hover:underline cursor-pointer"
                  >
                    {lang === 'en' ? 'Yes' : 'हाँ'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetChecks(false)}
                    className="text-[#4B5563] hover:underline cursor-pointer"
                  >
                    {lang === 'en' ? 'No' : 'नहीं'}
                  </button>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#E2E6EC] bg-white divide-y divide-[#ECEFF4] overflow-hidden">
              {filteredItems.map((item) => {
                const checked = !!checkedIds[item.id];
                const num = PRE_POUR_CHECKLIST.findIndex((x) => x.id === item.id) + 1;
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3.5 p-4 sm:px-5 transition-colors ${
                      checked ? 'bg-[#FAFDFB]' : 'hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleCheck(item.id)}
                      aria-pressed={checked}
                      className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                        checked
                          ? 'border-[#16A34A] bg-[#16A34A] text-white'
                          : 'border-[#CBD5E1] bg-white hover:border-[#1D4ED8]'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11.5px] text-[#6B7280]">
                        <span className="font-mono font-semibold text-[#4B5563]">
                          #{String(num).padStart(2, '0')}
                        </span>
                        <span>·</span>
                        <span>{item.category[lang]}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCheck(item.id)}
                        className={`mt-0.5 text-left text-[14px] font-semibold leading-snug cursor-pointer ${
                          checked ? 'line-through text-[#6B7280]' : 'text-[#141619]'
                        }`}
                      >
                        {item.title[lang]}
                      </button>
                      <p className="mt-1 text-[13px] text-[#4B5563] leading-relaxed">{item.detail[lang]}</p>
                    </div>

                    {item.linkModule && (
                      <button
                        type="button"
                        onClick={() => jumpToStage(item.linkModule!, item.linkTour)}
                        className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E6EC] bg-white px-2.5 text-[12px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {lang === 'en' ? 'Inspect' : 'देखें'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Curing Tab */}
        {activeTab === 'curing' && (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-[16px] font-semibold text-[#141619]">
                  {lang === 'en'
                    ? 'December / PPC Curing & Prop Removal Dates'
                    : 'दिसंबर / PPC तराई व शटरिंग खोलने की तारीखें'}
                </h3>
                <p className="text-[13px] text-[#4B5563]">
                  {lang === 'en'
                    ? 'Pick the Lot 1 concrete pour date to compute exact calendar milestones.'
                    : 'लॉट 1 ढलाई की तारीख चुनें और सभी शटरिंग खोलने के दिन देखें।'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="c-pour-date" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#374151]">
                  <Calendar className="h-4 w-4 text-[#1D4ED8]" />
                  {lang === 'en' ? 'Pour Date:' : 'ढलाई तारीख:'}
                </label>
                <input
                  id="c-pour-date"
                  type="date"
                  value={pourDate}
                  onChange={(e) => onChangePourDate(e.target.value)}
                  className="h-9 rounded-lg border border-[#D1D5DB] bg-white px-3 font-mono text-[13px] text-[#141619]"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E6EC] bg-white divide-y divide-[#ECEFF4] overflow-hidden">
              {DESHUTTERING_MILESTONES.map((m) => (
                <div key={m.day} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3.5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className={`font-mono text-[12.5px] font-semibold ${m.critical ? 'text-[#C0392B]' : 'text-[#1D4ED8]'}`}>
                        {lang === 'en' ? `Day ${m.day}` : `दिन ${m.day}`}
                      </span>
                      <span className="text-[14px] font-semibold text-[#141619]">{m.title[lang]}</span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-[#4B5563]">{m.detail[lang]}</p>
                  </div>
                  <div className="font-mono text-[13px] font-medium tabular-nums text-[#141619] shrink-0">
                    {addDays(pourDate, m.day)}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-[14.5px] font-semibold text-[#141619]">
                    {lang === 'en' ? '21-Day Ponding Curing Log' : '21-दिवसीय पानी तराई लॉग'}
                  </h3>
                  <p className="text-[12.5px] text-[#6B7280]">
                    {lang === 'en'
                      ? `${curingCompletedCount} of 21 days completed`
                      : `${curingCompletedCount} / 21 दिन पूर्ण`}
                  </p>
                </div>
                {curingCompletedCount > 0 && !confirmResetCuring && (
                  <button
                    type="button"
                    onClick={() => setConfirmResetCuring(true)}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E6EC] px-2.5 text-[12px] font-medium text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {lang === 'en' ? 'Reset' : 'रीसेट'}
                  </button>
                )}
                {confirmResetCuring && (
                  <div className="inline-flex items-center gap-2 rounded-md border border-[#FCA5A5] bg-[#FEF2F2] px-2.5 py-1 text-[12px]">
                    <button
                      type="button"
                      onClick={() => {
                        onResetCuring();
                        setConfirmResetCuring(false);
                      }}
                      className="font-semibold text-[#DC2626] hover:underline cursor-pointer"
                    >
                      {lang === 'en' ? 'Confirm clear' : 'हटाएं'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetCuring(false)}
                      className="text-[#4B5563] hover:underline cursor-pointer"
                    >
                      {lang === 'en' ? 'Cancel' : 'रद्द'}
                    </button>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                {Array.from({ length: 21 }, (_, idx) => {
                  const day = idx + 1;
                  const done = !!curingDays[day];
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => onToggleCuringDay(day)}
                      className={`flex flex-col items-start rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                        done
                          ? 'border-[#16A34A] bg-[#F0FDF4] text-[#14532D]'
                          : 'border-[#E2E6EC] bg-white hover:border-[#1D4ED8]/50 text-[#374151]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono text-[12px] font-semibold">
                          {lang === 'en' ? `D${day}` : `दि ${day}`}
                        </span>
                        {done && <Check className="h-3.5 w-3.5 text-[#16A34A]" />}
                      </div>
                      <span className="mt-1 font-mono text-[10.5px] text-[#6B7280]">
                        {addDays(pourDate, day).slice(0, 6)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Steel & Mix Reference Tab */}
        {activeTab === 'reference' && (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
              <div className="border-b border-[#E2E6EC] px-5 py-3.5 bg-[#FAFBFD] flex justify-between">
                <h3 className="text-[14px] font-semibold text-[#141619]">
                  {lang === 'en' ? 'Fe500 TMT Steel Order & 50d Laps' : 'Fe500 सरिया ऑर्डर व 50d लैप'}
                </h3>
                <span className="font-mono text-[12px] text-[#4B5563]">1,970 kg · 292 bars</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
                    <tr>
                      <th className="py-2.5 px-5">{lang === 'en' ? 'Diameter' : 'व्यास'}</th>
                      <th className="py-2.5 px-4 text-right">{lang === 'en' ? 'Weight' : 'वजन'}</th>
                      <th className="py-2.5 px-4 text-right">{lang === 'en' ? '12m Bars' : '12m छड़'}</th>
                      <th className="py-2.5 px-4 text-right">{lang === 'en' ? '50d Lap' : '50d लैप'}</th>
                      <th className="py-2.5 px-5">{lang === 'en' ? 'Primary Usage' : 'मुख्य उपयोग'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEFF4]">
                    {REBAR_SPECS.map((bar) => (
                      <tr key={bar.dia}>
                        <td className="py-3 px-5 font-mono font-semibold text-[#141619] whitespace-nowrap">
                          <span className="inline-flex items-center gap-2">
                            <span className="h-3 w-3 rounded-[2px]" style={{ backgroundColor: bar.color }} />
                            {bar.dia}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">{bar.kg} kg</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">{bar.bars12m}</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-medium">{bar.lapMm} mm ({bar.lapIn})</td>
                        <td className="py-3 px-5 text-[#4B5563]">{bar.uses[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
                <div className="border-b border-[#E2E6EC] px-5 py-3.5 bg-[#FAFBFD]">
                  <h3 className="text-[14px] font-semibold text-[#141619]">
                    {lang === 'en' ? 'Batching Box Mixes (1′×1′×15″ = 35 L)' : 'बक्सा माप मसाला (35 लीटर)'}
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
                      <tr>
                        <th className="py-2.5 px-5">{lang === 'en' ? 'Grade' : 'ग्रेड'}</th>
                        <th className="py-2.5 px-3">{lang === 'en' ? 'Ratio' : 'अनुपात'}</th>
                        <th className="py-2.5 px-3">{lang === 'en' ? 'Sand' : 'रेत'}</th>
                        <th className="py-2.5 px-3">{lang === 'en' ? 'Agg' : 'गिट्टी'}</th>
                        <th className="py-2.5 px-3">{lang === 'en' ? 'Water' : 'पानी'}</th>
                        <th className="py-2.5 px-5">{lang === 'en' ? 'Where' : 'उपयोग'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEFF4]">
                      {CONCRETE_MIX_GUIDE.map((m) => (
                        <tr key={m.grade}>
                          <td className="py-3 px-5 font-mono font-semibold">{m.grade}</td>
                          <td className="py-3 px-3 font-mono text-[#1D4ED8] whitespace-nowrap">{m.ratio}</td>
                          <td className="py-3 px-3 font-mono text-[12.5px] whitespace-nowrap">{m.sand[lang]}</td>
                          <td className="py-3 px-3 font-mono text-[12.5px] whitespace-nowrap">{m.agg[lang]}</td>
                          <td className="py-3 px-3 font-mono whitespace-nowrap">{m.water}</td>
                          <td className="py-3 px-5 text-[#4B5563]">{m.where[lang]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="lg:col-span-4 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
                <div className="border-b border-[#E2E6EC] px-5 py-3.5 bg-[#FAFBFD]">
                  <h3 className="text-[14px] font-semibold text-[#141619]">
                    {lang === 'en' ? 'Cover Blocks' : 'कवर ब्लॉक'}
                  </h3>
                </div>
                <div className="divide-y divide-[#ECEFF4]">
                  {COVER_SPECS.map((c) => (
                    <div key={c.member.en} className="flex justify-between px-5 py-3 text-[13px]">
                      <span className="text-[#374151]">{c.member[lang]}</span>
                      <span className="font-mono font-semibold">{c.cover} ({c.inch})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
