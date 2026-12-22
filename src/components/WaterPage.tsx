import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Droplets, Gauge, Search, Wrench } from 'lucide-react';
import { EmbeddedModuleId, Lang } from '../data/projectData';
import { EmbeddedStage } from './EmbeddedStage';
import { WaterPipeRoutingMap } from './WaterPipeRoutingMap';
import {
  FILTER_LAYERS,
  OLD_TANK_SEALING_STEPS,
  OldTankPlan,
  PIPE_SCHEDULE,
  PipeScheduleItem,
  WATER_GOVERNANCE,
  WATER_MONTHS,
  WATER_VALVES,
} from '../data/povData';

const WATER_MODULES: EmbeddedModuleId[] = ['water-walk', 'garden-3d', 'house-3d'];

interface WaterPageProps {
  lang: Lang;
  activeModule: EmbeddedModuleId;
  onSelectModule: (id: EmbeddedModuleId) => void;
  oldTankPlan: OldTankPlan;
  onChangeOldTankPlan: (plan: OldTankPlan) => void;
  sealingChecked: Record<string, boolean>;
  onToggleSealingStep: (id: string) => void;
  isPageActive?: boolean;
}

const FLOW_LABELS: Record<string, { color: string; en: string; hi: string }> = {
  'roof-fill': { color: '#0284C7', en: 'Roof filling tanks', hi: 'छत से टैंक भराव' },
  'round-house': { color: '#0D9488', en: 'Round tank → House', hi: 'गोल टंकी → घर' },
  'old-drip': { color: '#16A34A', en: 'Old tank → Drip', hi: 'पुरानी टंकी → ड्रिप' },
  'old-house': { color: '#6366F1', en: 'Old tank → House', hi: 'पुरानी टंकी → घर' },
  'borewell-house': { color: '#64748B', en: 'Borewell → House', hi: 'बोरवेल → घर' },
  drip: { color: '#15803D', en: 'Drip active', hi: 'ड्रिप चालू' },
  recharge: { color: '#2563EB', en: 'Recharging borewell', hi: 'बोरवेल रिचार्ज' },
};

export function WaterPage({
  lang,
  activeModule,
  onSelectModule,
  oldTankPlan,
  onChangeOldTankPlan,
  sealingChecked,
  onToggleSealingStep,
  isPageActive = true,
}: WaterPageProps) {
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(3); // April default (peak decision month)
  const [pipeCategory, setPipeCategory] = useState<'all' | PipeScheduleItem['category']>('all');
  const [pipeQuery, setPipeQuery] = useState('');
  const stageRef = useRef<HTMLElement | null>(null);

  const safeModule: EmbeddedModuleId = WATER_MODULES.includes(activeModule)
    ? activeModule
    : 'water-walk';

  const jumpTo3D = () => {
    onSelectModule('water-walk');
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeMonth = WATER_MONTHS[selectedMonthIdx] ?? WATER_MONTHS[0];
  const roundPct =
    oldTankPlan === 'garden' ? activeMonth.roundGardenPlan : activeMonth.roundHousePlan;
  const oldPct =
    oldTankPlan === 'garden' ? activeMonth.oldGardenPlan : activeMonth.oldHousePlan;
  const activeFlows =
    oldTankPlan === 'garden' ? activeMonth.flowsGarden : activeMonth.flowsHouse;
  const activeNote =
    oldTankPlan === 'garden' ? activeMonth.noteGarden : activeMonth.noteHouse;

  const filteredPipes = useMemo(() => {
    const q = pipeQuery.trim().toLowerCase();
    return PIPE_SCHEDULE.filter((row) => {
      if (pipeCategory !== 'all' && row.category !== pipeCategory) return false;
      if (!q) return true;
      return (
        row.item.toLowerCase().includes(q) ||
        row.size.toLowerCase().includes(q) ||
        row.note.toLowerCase().includes(q)
      );
    });
  }, [pipeCategory, pipeQuery]);

  const totalOrderMeters = useMemo(
    () => filteredPipes.reduce((sum, r) => sum + r.orderM, 0),
    [filteredPipes]
  );

  const sealingDoneCount = OLD_TANK_SEALING_STEPS.filter((s) => sealingChecked[s.id]).length;

  return (
    <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-7 sm:space-y-10">
      {/* POV Editorial Header */}
      <header className="space-y-1.5 sm:space-y-2 border-b border-[#E2E6EC] pb-4 sm:pb-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px] sm:text-[12.5px] font-medium text-[#6B7280]">
          <span className="font-mono font-semibold text-[#0284C7]">05</span>
          <span>·</span>
          <span>
            {lang === 'en'
              ? 'Plumbing, Rainwater Harvesting & Annual Water Security'
              : 'प्लंबिंग, वर्षा जल संचयन और वार्षिक जल सुरक्षा दृष्टिकोण'}
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-[34px] font-semibold tracking-tight text-[#141619]">
          {lang === 'en'
            ? 'One Roof, One Tank, Three People Through Summer'
            : 'एक छत, एक टंकी — पूरे गर्मियों की जल सुरक्षा योजना'}
        </h1>
        <p className="max-w-3xl text-[13.5px] sm:text-[14.5px] text-[#4B5563] leading-relaxed">
          {lang === 'en'
            ? 'Complete rainwater harvesting, 5-layer brick filtration, borewell recharge, 109-dripper gravity irrigation, kitchen greywater recycling, old-tank strategy, 29-item pipe schedule, and valves V1–V8.'
            : '1,454 वर्ग फीट छत से वर्षा जल संचयन, 5-परत ईंट फ़िल्टर रिंग, बोरवेल रिचार्ज, 109 ड्रिपर सिंचाई, किचन ग्रेवॉटर ट्रेंच, 29 पाइप की सूची और V1–V8 वाल्व नियंत्रण।'}
        </p>
      </header>

      {/* Primary Interactive 3D Water, Plumbing, Pumps & Rainwater Harvesting Stage */}
      <section ref={stageRef} className="space-y-3 scroll-mt-20">
        <EmbeddedStage
          moduleIds={WATER_MODULES}
          activeModuleId={safeModule}
          onSelectModule={onSelectModule}
          lang={lang}
          heightClass="h-[62dvh] min-h-[380px] sm:h-[72vh] sm:min-h-[540px] max-h-[820px]"
          isPageActive={isPageActive}
        />
      </section>

      {/* 6-Column Quantitative Water Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px rounded-xl border border-[#E2E6EC] bg-[#E2E6EC] overflow-hidden">
        {[
          { k: { en: 'Roof Catchment', hi: 'छत क्षेत्रफल' }, v: '1,454 sq ft', sub: { en: 'incl. 4′ overhang', hi: '4′ छज्जे सहित' } },
          { k: { en: 'Annual Rain', hi: 'वार्षिक बारिश' }, v: '115–138 m³', sub: { en: '1,000–1,200 mm', hi: '0.85 रनऑफ' } },
          { k: { en: 'Round Tank (14′ Ø)', hi: 'गोल टंकी (14′)' }, v: '20,000 L', sub: { en: '6.6 ft deep', hi: '6.6 फीट गहरी' } },
          { k: { en: 'Old Passage Tank', hi: 'पुराना टैंक' }, v: '+10,000 L', sub: { en: '6 × 8 × 8 ft sealed', hi: 'सील करने के बाद' } },
          {
            k: { en: 'Summer Supply', hi: 'गर्मी भंडार' },
            v: oldTankPlan === 'house' ? '200 days' : '130 days',
            sub: { en: '3 people @ 50 L/d', hi: '3 लोग @ 50 L/दिन' },
          },
          { k: { en: 'Motor Pumps', hi: 'मोटर पंप' }, v: '1 + 2 Addl.', sub: { en: 'Borewell + 2 RWH pumps', hi: 'बोरवेल + 2 रेनवॉटर' } },
        ].map((stat) => (
          <div key={stat.k.en} className="bg-white p-3.5 sm:p-4">
            <div className="text-[11.5px] font-medium text-[#6B7280]">{stat.k[lang]}</div>
            <div className="mt-1 font-mono text-base sm:text-xl font-semibold tabular-nums text-[#141619]">
              {stat.v}
            </div>
            <div className="mt-0.5 text-[11px] sm:text-[11.5px] text-[#6B7280]">{stat.sub[lang]}</div>
          </div>
        ))}
      </section>

      {/* Interactive True-to-Scale 2D Plumbing & Trench Depth Blueprint */}
      <WaterPipeRoutingMap lang={lang} onJumpTo3D={jumpTo3D} />

      {/* Motor Pump & Electrical Tie-In Requirements (1 Existing + 2 Additional) */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ECEFF4] pb-4">
          <div className="flex items-center gap-2.5">
            <Gauge className="h-5 w-5 text-[#0D9488] shrink-0" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#141619]">
                {lang === 'en'
                  ? 'Motor Pump Requirements (1 Existing + 2 Additional Pumps)'
                  : 'मोटर पंप आवश्यकता (1 मौजूदा + 2 अतिरिक्त पंप)'}
              </h2>
              <p className="text-[13px] text-[#4B5563]">
                {lang === 'en'
                  ? 'Two additional 0.5–1.0 HP surface/sump pumps are needed alongside the borewell to lift harvested rainwater from underground tanks to the +20′ NE corner roof tank (with the +11′ bedroom roof kept open).'
                  : 'ज़मीन के नीचे की टंकियों से वर्षा जल को +20′ NE कोने की छत टंकी तक पहुँचाने के लिए बोरवेल के अलावा 2 अतिरिक्त पंप आवश्यक हैं (+11′ बेडरूम छत खुली रखी गई है)।'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[
            {
              badge: { en: 'EXISTING PUMP · #1', hi: 'मौजूदा पंप · #1' },
              badgeCls: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
              title: { en: '1.5 HP Borewell Submersible', hi: '1.5 HP बोरवेल सबमर्सिबल' },
              spec: '450 ft NW Porch Borewell · C15 (20A Type-C + DOL on E0)',
              lines: {
                en: '25 mm (1″) rising main (96 ft) trenches along the Porch north curb, climbs exterior NW wall W0, and runs along the +20′ North parapet edge to +20′ NE OHT over Store walls (Valve V2, Jul–Jan). A separate 25 mm perimeter drip branch via Valve V3 feeds the V6 Drip Head Unit directly (Oct–Mar — zero tank above Bedroom). Receives 90 mm overflow recharge along the Porch west soil perimeter via Valve V5.',
                hi: '25 mm राइज़र (96 ft) बरामदे के उत्तर किनारे से NW दीवार W0 पर चढ़कर +20′ NE कोने (स्टोर के ऊपर) टंकी (V2) भरता है। एक अलग V3 ब्रांच सीधे V6 ड्रिप हेड यूनिट को सप्लाई देती है (बेडरूम छत पर कोई टंकी नहीं)। मानसून ओवरफ्लो V5 द्वारा रिचार्ज होता है।',
              },
            },
            {
              badge: { en: 'ADDITIONAL PUMP #1 · REQUIRED', hi: 'अतिरिक्त पंप #1 · आवश्यक' },
              badgeCls: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]',
              title: { en: '0.5–1.0 HP Round-Tank Sump Pump', hi: '0.5–1.0 HP गोल टंकी सम्प पंप' },
              spec: '20,000 L Pad (SW Garden) · C19 (IP55 + Brass NRV + Float)',
              lines: {
                en: 'Required to lift filtered rainwater Feb–Jun. 32 mm suction drops clear of the 5′ filter ring; 25 mm discharge runs below Bedroom window WB sill and climbs straight up the solid E25 corner pier (58 ft, direct to +20′ NE OHT over Store via Valve V1 + V4 crossover).',
                hi: 'फर–जून में गोल टंकी का पानी ऊपर चढ़ाने हेतु आवश्यक। 32 mm सक्शन 5′ फ़िल्टर रिंग से बाहर रहता है और 25 mm पाइप बेडरूम खिड़की WB के नीचे से होकर ठोस E25 कोने पर सीधा +20′ NE टंकी (58 ft, V1) तक चढ़ता है।',
              },
            },
            {
              badge: { en: 'ADDITIONAL PUMP #2 · REQUIRED', hi: 'अतिरिक्त पंप #2 · आवश्यक' },
              badgeCls: 'bg-[#FDF2F8] text-[#BE185D] border-[#FBCFE8]',
              title: { en: '0.5 HP Old-Tank Monoblock Pump', hi: '0.5 HP पुराना टैंक मोनोब्लॉक पंप' },
              spec: '10,000 L Passage SE Corner · C16 (PS-P1 · 16A RCBO)',
              lines: {
                en: 'Required to extract sealed passage tank water. Self-priming monoblock pulls via 32 mm suction (12 ft), exits south of Passage door DP jamb to eye-height 3-Way Valve V7 on E25 (+2′), and feeds V6 Drip Head directly along the East plinth edge (+8 weeks garden drip Apr–Jun).',
                hi: 'पैसेज के नीचे पुराने टैंक से पानी निकालने हेतु आवश्यक। 32 mm सक्शन द्वारा पैसेज दरवाज़े DP के दक्षिण से E25 पर (+2′ ऊँचाई) 3-वे वाल्व V7 तक जाता है और सीधे V6 ड्रिप हेड यूनिट को सप्लाई करता है (+8 सप्ताह बैकअप)।',
              },
            },
          ].map((p) => (
            <div key={p.title.en} className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFD] p-4 space-y-2">
              <span className={`inline-block rounded border px-2 py-0.5 font-mono text-[10.5px] font-semibold ${p.badgeCls}`}>
                {p.badge[lang]}
              </span>
              <div className="text-[15px] font-semibold text-[#141619]">{p.title[lang]}</div>
              <div className="font-mono text-[11.5px] text-[#4B5563]">{p.spec}</div>
              <p className="text-[12.5px] text-[#374151] leading-relaxed">{p.lines[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 12-Month Dual-Tank Simulator */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white p-5 sm:p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#ECEFF4] pb-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Year-Round Tank Level & Seasonal Flow Simulator'
                : 'वार्षिक टैंक स्तर और प्रवाह सिम्युलेटर'}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#4B5563]">
              {lang === 'en'
                ? 'Switch the 3-way valve V7 strategy below and click any month to see tank levels and active flows.'
                : 'नीचे 3-वे वाल्व V7 की योजना बदलें और किसी भी महीने पर क्लिक करके टंकी का स्तर देखें।'}
            </p>
          </div>

          {/* Old-tank plan switcher */}
          <div
            role="group"
            aria-label="Old tank usage plan"
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto rounded-lg border border-[#E2E6EC] bg-[#F8FAFC] p-1 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeOldTankPlan('garden')}
              className={`min-h-[36px] rounded-md px-2.5 sm:px-3.5 text-[11.5px] sm:text-[13px] font-medium transition-colors text-center cursor-pointer ${
                oldTankPlan === 'garden'
                  ? 'bg-[#141619] text-white'
                  : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              {lang === 'en' ? 'Garden Store · V7' : 'बगीचा भंडार · V7'}
            </button>
            <button
              type="button"
              onClick={() => onChangeOldTankPlan('house')}
              className={`min-h-[36px] rounded-md px-2.5 sm:px-3.5 text-[11.5px] sm:text-[13px] font-medium transition-colors text-center cursor-pointer ${
                oldTankPlan === 'house'
                  ? 'bg-[#141619] text-white'
                  : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              {lang === 'en' ? 'Compare: House' : 'तुलना: घर भंडार'}
            </button>
          </div>
        </div>

        {/* 12-Month Interactive Dual-Bar Chart */}
        <div className="space-y-4">
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 items-end h-[180px] pt-4">
            {WATER_MONTHS.map((m, idx) => {
              const rPct = oldTankPlan === 'garden' ? m.roundGardenPlan : m.roundHousePlan;
              const oPct = oldTankPlan === 'garden' ? m.oldGardenPlan : m.oldHousePlan;
              const selected = idx === selectedMonthIdx;
              return (
                <button
                  key={m.month}
                  type="button"
                  onClick={() => setSelectedMonthIdx(idx)}
                  className={`group flex flex-col items-center justify-end h-full rounded-lg p-1.5 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#EFF6FF] ring-1 ring-[#1D4ED8]'
                      : 'hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-end justify-center gap-1 w-full flex-1 pb-1.5">
                    {/* Wide bar: Round 20,000 L tank */}
                    <div className="w-4 sm:w-5 h-full bg-[#ECEFF4] rounded-t-sm flex items-end overflow-hidden">
                      <div
                        className="w-full bg-[#0284C7] transition-all duration-200 rounded-t-sm"
                        style={{ height: `${rPct}%` }}
                      />
                    </div>
                    {/* Narrow bar: Old 10,000 L tank */}
                    <div className="w-2 sm:w-2.5 h-full bg-[#ECEFF4] rounded-t-sm flex items-end overflow-hidden">
                      <div
                        className={`w-full transition-all duration-200 rounded-t-sm ${
                          oldTankPlan === 'garden' ? 'bg-[#16A34A]' : 'bg-[#6366F1]'
                        }`}
                        style={{ height: `${oPct}%` }}
                      />
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      selected ? 'text-[#1D4ED8]' : 'text-[#4B5563]'
                    }`}
                  >
                    {lang === 'en' ? m.month : m.monthHi}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Month Slider + Live Readout */}
          <div className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-display text-[17px] font-semibold text-[#141619]">
                  {lang === 'en' ? `Mid-${activeMonth.month}` : `${activeMonth.monthHi} मध्य`}
                </span>
                <span className="font-mono text-[12.5px] sm:text-[13px] tabular-nums text-[#0284C7] font-semibold">
                  {lang === 'en' ? 'Round Tank' : 'गोल टंकी'}: {Math.round(roundPct * 200).toLocaleString()} L ({roundPct}%)
                </span>
                <span
                  className={`font-mono text-[12.5px] sm:text-[13px] tabular-nums font-semibold ${
                    oldTankPlan === 'garden' ? 'text-[#16A34A]' : 'text-[#6366F1]'
                  }`}
                >
                  {lang === 'en' ? 'Old Tank' : 'पुराना टैंक'}: {Math.round(oldPct * 100).toLocaleString()} L ({oldPct}%)
                </span>
              </div>

              <div className="flex items-center gap-2 sm:w-56">
                <span className="text-[11.5px] text-[#6B7280] whitespace-nowrap">
                  {lang === 'en' ? 'Slide month' : 'माह चुनें'}
                </span>
                <input
                  type="range"
                  min={0}
                  max={11}
                  value={selectedMonthIdx}
                  onChange={(e) => setSelectedMonthIdx(Number(e.target.value))}
                  aria-label="Select month"
                  className="w-full accent-[#1D4ED8]"
                />
              </div>
            </div>

            <p className="text-[13.5px] text-[#374151] leading-relaxed">{activeNote[lang]}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[12px] text-[#4B5563]">
              <span className="font-semibold text-[#141619]">
                {lang === 'en' ? 'Active Flows:' : 'सक्रिय प्रवाह:'}
              </span>
              {activeFlows.map((flowKey) => {
                const fl = FLOW_LABELS[flowKey];
                if (!fl) return null;
                return (
                  <span key={flowKey} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-xs shrink-0"
                      style={{ backgroundColor: fl.color }}
                    />
                    <span>{fl[lang]}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Where a Year of Rain Goes (4-Stage Pipeline) */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#141619]">
          {lang === 'en' ? 'Where a Year of Rain Goes' : 'साल भर की बारिश का हिसाब'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              step: '01',
              val: '115–138 m³',
              title: { en: 'Falls on Roofs (1,454 sq ft)', hi: 'छत पर वर्षा जल (1,454 वर्ग फीट)' },
              sub: { en: 'Mid-June to September (0.85 runoff factor)', hi: 'मध्य जून से सितंबर तक' },
            },
            {
              step: '02',
              val: '≈ 10 m³',
              title: { en: 'First-Flush Drum Rejects', hi: 'फर्स्ट-फ्लश ड्रम द्वारा निष्कासन' },
              sub: { en: '~50 rains × 200 L float-ball drum (~1.5 mm wash)', hi: '50 बारिश × 200 L शुरुआती धूल धुलाई' },
            },
            {
              step: '03',
              val: '20 m³ (+10 m³)',
              title: { en: 'Filtered & Stored Reserve', hi: 'फ़िल्टर होकर सुरक्षित भंडार' },
              sub: { en: '20,000 L round tank + 10,000 L sealed old tank', hi: '20,000 L गोल + 10,000 L पुरानी टंकी' },
            },
            {
              step: '04',
              val: '85–110 m³',
              title: { en: 'Overflow to Borewell Recharge', hi: 'बोरवेल रिचार्ज (ओवरफ्लो)' },
              sub: { en: '90 mm PVC overflow via Valve V5 under porch', hi: 'बरामदे के नीचे V5 द्वारा भूजल रिचार्ज' },
            },
          ].map((stage, i) => (
            <div key={stage.step} className="rounded-xl border border-[#E2E6EC] bg-white p-4 relative">
              <div className="flex items-center justify-between text-[11.5px] font-mono text-[#6B7280]">
                <span>STAGE {stage.step}</span>
                {i < 3 && <ArrowRight className="h-3.5 w-3.5 text-[#9CA3AF] hidden lg:block" />}
              </div>
              <div className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#0284C7]">
                {stage.val}
              </div>
              <div className="mt-1 text-[14px] font-semibold text-[#141619]">{stage.title[lang]}</div>
              <p className="mt-1 text-[12.5px] text-[#4B5563]">{stage.sub[lang]}</p>
            </div>
          ))}
        </div>

        {/* 3 Domestic Loops */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4">
            <div className="text-[13.5px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Kitchen & Outdoor Bathroom' : 'किचन व बाहरी बाथरूम'}
            </div>
            <p className="mt-1 text-[13px] text-[#4B5563] leading-relaxed">
              {lang === 'en'
                ? 'Always fed by gravity from the +20′ overhead tank. Rainwater pump fills it Feb–Jun; borewell fills it Jul–Jan. Drinking water passes through kitchen UV + candle filter.'
                : 'हमेशा +20′ ऊपरी टंकी से ग्रैविटी सप्लाई। फर–जून रेनवॉटर पंप और जुला–जन बोरवेल भरता है। पीने के लिए किचन में UV + कैंडल फ़िल्टर।'}
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4">
            <div className="text-[13.5px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Garden Drip via V6 Head (Clear Roof)' : 'V6 हेड द्वारा बगीचा ड्रिप (छत मुक्त)'}
            </div>
            <p className="mt-1 text-[13px] text-[#4B5563] leading-relaxed">
              {lang === 'en'
                ? 'Bedroom +11′ roof stays completely tank-free. Borewell (Oct–Mar via V3) and Old Tank Pump #3 (Apr–Jun via V7) feed the V6 disc-filter + PRV head unit directly. Round-tank rainwater stays strictly for the house.'
                : 'बेडरूम +11′ छत पूरी तरह खुली रखी गई है। बोरवेल (V3) और पुराना टैंक पंप #3 (अप्रै–जून V7) सीधे V6 फ़िल्टर + PRV हेड यूनिट को सप्लाई देते हैं।'}
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4">
            <div className="text-[13.5px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Kitchen Greywater Mulch Trench' : 'किचन ग्रेवॉटर मल्च ट्रेंच'}
            </div>
            <p className="mt-1 text-[13px] text-[#4B5563] leading-relaxed">
              {lang === 'en'
                ? '30–45 L/day passes through a grease trap and 50 mm buried PVC into a 12″×14″ wood-chip trench feeding chilli, brinjal, and curry leaf year-round.'
                : 'रोज़ 30–45 L किचन पानी ग्रीस-ट्रैप से होकर 12″×14″ वुड-चिप ट्रेंच द्वारा मिर्च, बैंगन व करी पत्ते की सिंचाई करता है।'}
            </p>
          </div>
        </div>
      </section>

      {/* 5-Layer Brick Filter Ring Cross-Section + Maintenance */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-xl border border-[#E2E6EC] bg-white p-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#141619]">
              {lang === 'en'
                ? '5 ft Brick Filter Ring (Inside Round Tank)'
                : '5 फीट ईंट फ़िल्टर रिंग (गोल टंकी के अंदर)'}
            </h2>
            <p className="mt-1 text-[12.5px] text-[#6B7280]">
              {lang === 'en'
                ? 'Nylon mesh separates every layer. Keep the 63 mm perforated outlet open (no valve) so water stands level on both sides of the brick ring.'
                : 'हर परत के बीच नायलॉन जाली। 63 mm आउटलेट बिना वाल्व के हमेशा खुला रखें ताकि रिंग के दोनों तरफ पानी का दबाव बराबर रहे।'}
            </p>

            {/* Clean Architectural SVG Cross-Section */}
            <svg
              viewBox="0 0 320 235"
              className="mt-4 w-full h-auto rounded-lg border border-[#ECEFF4] bg-[#FAFBFD]"
              role="img"
              aria-label="5-layer brick filter ring cross section"
            >
              {/* Water ponding zone */}
              <rect x="28" y="18" width="264" height="30" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1" />
              <text x="160" y="36" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0369A1">
                Rain water ponds here + Splash Stone
              </text>
              {/* Layer 1: Coarse gravel 7.5 cm */}
              <rect x="28" y="48" width="264" height="22" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
              <text x="160" y="62" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E293B">
                Coarse Gravel · 7.5 cm
              </text>
              {/* Layer 2: Fine washed sand 30 cm */}
              <rect x="28" y="70" width="264" height="52" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
              <text x="160" y="99" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#713F12">
                Fine Washed Sand · 30 cm (Main Filter)
              </text>
              {/* Layer 3: Charcoal 15 cm */}
              <rect x="28" y="122" width="264" height="32" fill="#334155" stroke="#0F172A" strokeWidth="1" />
              <text x="160" y="141" textAnchor="middle" fontSize="10" fontWeight="600" fill="#F8FAFC">
                Charcoal · 15 cm (Odor &amp; Color)
              </text>
              {/* Layer 4: Pea gravel 10 cm */}
              <rect x="28" y="154" width="264" height="24" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
              <text x="160" y="169" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F172A">
                Pea Gravel · 10 cm
              </text>
              {/* Layer 5: 40 mm gravel + perforated outlet 20 cm */}
              <rect x="28" y="178" width="264" height="40" fill="#64748B" stroke="#334155" strokeWidth="1" />
              <text x="145" y="201" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">
                40 mm Gravel + 63 mm Outlet · 20 cm
              </text>
              {/* Brick walls */}
              <rect x="16" y="18" width="12" height="200" fill="#A9553A" />
              <rect x="292" y="18" width="12" height="200" fill="#A9553A" />
              {/* Outlet turning UP into tank */}
              <path d="M235 204 H312 V170" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
          <div className="border-b border-[#E2E6EC] px-5 py-4 bg-[#FAFBFD]">
            <h2 className="font-display text-[17px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Filter Media Layers & Care Schedule' : 'फ़िल्टर परतें और रखरखाव नियम'}
            </h2>
          </div>
          <div className="divide-y divide-[#ECEFF4]">
            {FILTER_LAYERS.map((layer) => (
              <div key={layer.stage.en} className="px-5 py-3 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-xs shrink-0"
                      style={{ backgroundColor: layer.color }}
                    />
                    <span className="text-[13.5px] font-semibold text-[#141619]">
                      {layer.stage[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] text-[#4B5563]">{layer.detail[lang]}</p>
                </div>
                <span className="font-mono text-[12.5px] font-semibold tabular-nums text-[#141619] shrink-0">
                  {layer.thickness}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Old Tank Strategy Comparison + Interactive 5-Step Sealing Checklist */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-4">
          <div>
            <h2 className="font-display text-[18px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Old Tank Under Passage (6 × 8 × 8 ft · ~10,000 L)'
                : 'पैसेज के नीचे पुराना टैंक (6 × 8 × 8 फीट · ~10,000 L)'}
            </h2>
            <p className="mt-1 text-[13px] text-[#4B5563]">
              {lang === 'en'
                ? 'Both plans share the same pipes & 0.5 HP pump — 3-way Valve V7 lets you switch any year.'
                : 'दोनों योजनाओं में एक ही पाइप व 0.5 HP पंप है — 3-वे वाल्व V7 से आप किसी भी वर्ष बदल सकते हैं।'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className={`rounded-lg border p-4 transition-colors ${
                oldTankPlan === 'garden'
                  ? 'border-[#16A34A] bg-[#F0FDF4]/60'
                  : 'border-[#E2E6EC] bg-[#FAFBFD]'
              }`}
            >
              <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#16A34A]">
                {lang === 'en' ? 'Locked via V7 · ₹20k–30k' : 'V7 द्वारा तय · ₹20k–30k'}
              </div>
              <div className="mt-1 text-[14.5px] font-semibold text-[#141619]">
                {lang === 'en' ? 'Garden Summer Store' : 'बगीचे का ग्रीष्म भंडार'}
              </div>
              <ul className="mt-2 space-y-1.5 text-[12.5px] text-[#374151] list-disc pl-4">
                <li>{lang === 'en' ? 'Apr–Jun feeds V6 drip head directly (~175 L/day · +8 weeks).' : 'अप्रैल–जून सीधे V6 ड्रिप हेड को 175 L/दिन (+8 सप्ताह)।'}</li>
                <li>{lang === 'en' ? 'Round tank keeps all 20,000 L purely for house.' : 'गोल टंकी का पूरा 20,000 L घर के लिए सुरक्षित।'}</li>
                <li>{lang === 'en' ? 'Standard basement crystalline seal is sufficient.' : 'सामान्य बेसमेंट क्रिस्टलाइन वॉटरप्रूफिंग पर्याप्त है।'}</li>
              </ul>
            </div>

            <div
              className={`rounded-lg border p-4 transition-colors ${
                oldTankPlan === 'house'
                  ? 'border-[#6366F1] bg-[#EEF2FF]/60'
                  : 'border-[#E2E6EC] bg-[#FAFBFD]'
              }`}
            >
              <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#6B7280]">
                {lang === 'en' ? 'Not Selected (Reference)' : 'चयनित नहीं (केवल संदर्भ)'}
              </div>
              <div className="mt-1 text-[14.5px] font-semibold text-[#141619]">
                {lang === 'en' ? 'Second Store for House' : 'घर के लिए दूसरा भंडार'}
              </div>
              <ul className="mt-2 space-y-1.5 text-[12.5px] text-[#374151] list-disc pl-4">
                <li>{lang === 'en' ? 'Would require post-pump cartridge filter & potable seal.' : 'इसके लिए कार्ट्रिज फ़िल्टर व फूड-ग्रेड सील ज़रूरी होती।'}</li>
                <li>{lang === 'en' ? 'V7 3-way valve still leaves the house branch available later.' : '3-वे वाल्व V7 होने से भविष्य में बदलाव का विकल्प बना रहता है।'}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 5-Step Waterproofing Checklist */}
        <div className="lg:col-span-6 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden flex flex-col">
          <div className="border-b border-[#E2E6EC] px-5 py-4 bg-[#FAFBFD] flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-[17px] font-semibold text-[#141619]">
                {lang === 'en' ? 'Seal Old Tank First (5 Steps · ₹12k–18k)' : 'पुराना टैंक सील करने के 5 चरण (₹12k–18k)'}
              </h2>
              <p className="text-[12px] text-[#6B7280]">
                {lang === 'en' ? 'Required for either plan · Saved locally' : 'दोनों योजनाओं के लिए आवश्यक · स्वतः सुरक्षित'}
              </p>
            </div>
            <span className="font-mono text-[12.5px] font-semibold text-[#16A34A]">
              {sealingDoneCount}/5
            </span>
          </div>
          <div className="divide-y divide-[#ECEFF4] flex-1">
            {OLD_TANK_SEALING_STEPS.map((step, i) => {
              const checked = !!sealingChecked[step.id];
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onToggleSealingStep(step.id)}
                  className={`flex w-full items-start gap-3 px-5 py-3 text-left transition-colors cursor-pointer ${
                    checked ? 'bg-[#FAFDFB]' : 'hover:bg-[#FAFBFD]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? 'border-[#16A34A] bg-[#16A34A] text-white'
                        : 'border-[#CBD5E1] bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[2.5]" />}
                  </span>
                  <span className={`text-[13px] leading-snug ${checked ? 'line-through text-[#6B7280]' : 'text-[#374151]'}`}>
                    <strong className="font-mono text-[#141619] mr-1.5">{i + 1}.</strong>
                    {step.text[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8-Valve Operational Control Table (V1–V8) */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
        <div className="border-b border-[#E2E6EC] px-5 py-4 bg-[#FAFBFD] flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-[18px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Valve Operating Guide (V1 – V8)' : 'वाल्व संचालन निर्देशिका (V1 – V8)'}
            </h2>
            <p className="text-[12.5px] text-[#6B7280]">
              {lang === 'en'
                ? 'Eight clearly labeled handwheels run the entire seasonal rainwater, borewell, drip, and old-tank system.'
                : 'ये आठ वाल्व पूरे साल के वर्षा जल, बोरवेल, ड्रिप और पुराने टैंक सिस्टम को नियंत्रित करते हैं।'}
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
              <tr>
                <th className="py-2.5 px-5">{lang === 'en' ? 'Valve' : 'वाल्व'}</th>
                <th className="py-2.5 px-4">{lang === 'en' ? 'Location' : 'स्थान'}</th>
                <th className="py-2.5 px-4">{lang === 'en' ? 'When Open / Operating Rule' : 'कब खोलें / नियम'}</th>
                <th className="py-2.5 px-5 text-right">{lang === 'en' ? 'Schedule' : 'समय'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF4]">
              {WATER_VALVES.map((v) => (
                <tr key={v.id} className="hover:bg-[#FAFBFD]">
                  <td className="py-3 px-5 font-mono font-semibold text-[#C0392B] whitespace-nowrap">
                    {v.id}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#141619]">{v.where[lang]}</td>
                  <td className="py-3 px-4 text-[#4B5563]">{v.whenOpen[lang]}</td>
                  <td className="py-3 px-5 text-right font-mono text-[12px] text-[#1D4ED8] whitespace-nowrap">
                    {v.seasonTag}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Searchable 29-Item Pipe & Channel Order Schedule */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
        <div className="border-b border-[#E2E6EC] px-5 py-4 bg-[#FAFBFD] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[18px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Pipe & Channel Material Schedule (29 Items · +10% Waste Included)'
                : 'पाइप और नाली सामग्री ऑर्डर सूची (29 आइटम · +10% अतिरिक्त सहित)'}
            </h2>
            <p className="text-[12.5px] text-[#6B7280]">
              {lang === 'en'
                ? `Showing ${filteredPipes.length} items · Total order length: ${totalOrderMeters} m`
                : `${filteredPipes.length} आइटम · कुल ऑर्डर लंबाई: ${totalOrderMeters} मीटर`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="relative w-full sm:w-52">
              <Search className="h-3.5 w-3.5 text-[#9CA3AF] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={pipeQuery}
                onChange={(e) => setPipeQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Search pipe or size…' : 'पाइप खोजें…'}
                className="h-9 sm:h-8.5 w-full rounded-md border border-[#D1D5DB] bg-white pl-8 pr-2.5 text-[12.5px] text-[#141619] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {(
                [
                  ['all', lang === 'en' ? 'All' : 'सभी'],
                  ['rain', lang === 'en' ? 'Rain & Recharge' : 'वर्षा व रिचार्ज'],
                  ['supply', lang === 'en' ? 'Supply & Pumps' : 'सप्लाई व पंप'],
                  ['drip', lang === 'en' ? 'Drip' : 'ड्रिप'],
                  ['waste', lang === 'en' ? 'Greywater' : 'ग्रेवॉटर'],
                ] as const
              ).map(([cat, label]) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPipeCategory(cat)}
                  className={`h-9 sm:h-8.5 rounded-md border px-2.5 text-[12px] font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    pipeCategory === cat
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'border-[#E2E6EC] bg-white text-[#4B5563] hover:text-[#141619]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
              <tr>
                <th className="py-2.5 px-5">{lang === 'en' ? 'Item' : 'विवरण'}</th>
                <th className="py-2.5 px-4">{lang === 'en' ? 'Size' : 'साइज़'}</th>
                <th className="py-2.5 px-4 text-right">{lang === 'en' ? 'Model (ft)' : 'माप (ft)'}</th>
                <th className="py-2.5 px-4 text-right">{lang === 'en' ? 'Order (m)' : 'ऑर्डर (m)'}</th>
                <th className="py-2.5 px-5">{lang === 'en' ? 'Note' : 'नोट'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF4]">
              {filteredPipes.map((p) => (
                <tr key={`${p.item}-${p.size}`} className="hover:bg-[#FAFBFD]">
                  <td className="py-2.5 px-5 font-medium text-[#141619]">{p.item}</td>
                  <td className="py-2.5 px-4 font-mono text-[12px] text-[#374151] whitespace-nowrap">{p.size}</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#4B5563]">{p.lengthFt}</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-[#141619]">{p.orderM}</td>
                  <td className="py-2.5 px-5 text-[#6B7280] text-[12.5px]">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Governance: Decided vs Assumed vs Engineer Sign-Off */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#141619]">
            <Droplets className="h-4 w-4 text-[#16A34A]" />
            {lang === 'en' ? 'Decided & Locked In' : 'तय किए गए निर्णय'}
          </div>
          <ul className="space-y-2 text-[12.5px] text-[#4B5563] list-disc pl-4 leading-relaxed">
            {WATER_GOVERNANCE.decided.map((item) => (
              <li key={item.en}>{item[lang]}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#141619]">
            <Wrench className="h-4 w-4 text-[#D68910]" />
            {lang === 'en' ? 'Still Assumed (Verify on Site)' : 'साइट पर माप जांच बाकी'}
          </div>
          <ul className="space-y-2 text-[12.5px] text-[#4B5563] list-disc pl-4 leading-relaxed">
            {WATER_GOVERNANCE.assumed.map((item) => (
              <li key={item.en}>{item[lang]}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#991B1B]">
            <Wrench className="h-4 w-4 text-[#C0392B]" />
            {lang === 'en' ? 'Needs Structural Engineer' : 'स्ट्रक्चरल इंजीनियर की पुष्टि आवश्यक'}
          </div>
          <ul className="space-y-2 text-[12.5px] text-[#4B5563] list-disc pl-4 leading-relaxed">
            {WATER_GOVERNANCE.engineer.map((item) => (
              <li key={item.en}>{item[lang]}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
