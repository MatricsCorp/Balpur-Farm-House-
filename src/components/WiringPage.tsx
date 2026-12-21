import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, ShieldCheck, Zap } from 'lucide-react';
import { EmbeddedModuleId, Lang } from '../data/projectData';
import {
  ELECTRICAL_CIRCUITS,
  ELECTRICAL_STAGES,
  WIRING_ZONES,
  WiringZone,
} from '../data/povData';
import { EmbeddedStage } from './EmbeddedStage';

const WIRING_MODULES: EmbeddedModuleId[] = ['wiring-walk', 'elec-3d', 'elec-plans', 'inside-3d'];

interface WiringPageProps {
  lang: Lang;
  activeModule: EmbeddedModuleId;
  onSelectModule: (id: EmbeddedModuleId) => void;
  wiringChecked: Record<string, boolean>;
  onToggleWiringZone: (id: string) => void;
  wiringNotes: string;
  onChangeWiringNotes: (notes: string) => void;
  isPageActive?: boolean;
}

export function WiringPage({
  lang,
  activeModule,
  onSelectModule,
  wiringChecked,
  onToggleWiringZone,
  wiringNotes,
  onChangeWiringNotes,
  isPageActive = true,
}: WiringPageProps) {
  const [timingFilter, setTimingFilter] = useState<'all' | WiringZone['timing']>('all');
  const [boardFilter, setBoardFilter] = useState<'all' | 'ELDB' | 'MDB' | 'Boundary'>('all');

  const safeModule: EmbeddedModuleId = WIRING_MODULES.includes(activeModule)
    ? activeModule
    : 'wiring-walk';

  const doneCount = useMemo(
    () => WIRING_ZONES.filter((z) => wiringChecked[z.id]).length,
    [wiringChecked]
  );

  const filteredZones = useMemo(() => {
    if (timingFilter === 'all') return WIRING_ZONES;
    return WIRING_ZONES.filter((z) => z.timing === timingFilter);
  }, [timingFilter]);

  const filteredCircuits = useMemo(() => {
    if (boardFilter === 'all') return ELECTRICAL_CIRCUITS;
    return ELECTRICAL_CIRCUITS.filter((c) => c.board === boardFilter);
  }, [boardFilter]);

  return (
    <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-7 sm:space-y-10">
      {/* POV Editorial Header */}
      <header className="space-y-1.5 sm:space-y-2 border-b border-[#E2E6EC] pb-4 sm:pb-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px] sm:text-[12.5px] font-medium text-[#6B7280]">
          <span className="font-mono font-semibold text-[#1D4ED8]">02</span>
          <span>·</span>
          <span>
            {lang === 'en'
              ? 'Audited Electrical Design Basis · E-01 to E-05'
              : 'ऑडिटेड इलेक्ट्रिकल डिज़ाइन · E-01 से E-05'}
          </span>
          <span>·</span>
          <span>
            {lang === 'en'
              ? `${doneCount}/${WIRING_ZONES.length} zones finalized`
              : `${doneCount}/${WIRING_ZONES.length} ज़ोन तय`}
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-[34px] font-semibold tracking-tight text-[#141619]">
          {lang === 'en' ? 'Electrical & Concealed Wiring Plan' : 'बिजली व कंसील्ड वायरिंग योजना'}
        </h1>
        <p className="max-w-3xl text-[13.5px] sm:text-[14.5px] text-[#4B5563] leading-relaxed">
          {lang === 'en'
            ? 'Walk through every room at 5′4″ eye height with see-through X-Ray walls to inspect conduits, switchboards, and C01–C20 circuits — synced with Boundary Meter → Store S0 MDB/ELDB (3 kVA), 1.5 HP Borewell, 1.5T Bedroom AC @ +8′9″, cast-in S2 kitchen profile lighting (no kitchen fan), E17 jali switches, V7 pump, and Fired Brick bath pavilion.'
            : '5′4″ ऊँचाई से हर कमरे में घूमकर पारदर्शी X-Ray दीवारों के आर-पार पाइप, स्विचबोर्ड और C01–C20 सर्किट देखें — बाउंड्री मीटर → स्टोर S0 MDB/ELDB (3 kVA), 1.5 HP बोरवेल, +8′9″ पर 1.5T AC, S2 किचन प्रोफ़ाइल लाइट (बिना पंखा), E17 जाली स्विचबोर्ड, V7 पंप और पक्की ईंट बाथरूम से सिंक।'}
        </p>
      </header>

      {/* Primary Interactive Electrical 3D & Printable E-01–E-05 Stage */}
      <section className="space-y-3">
        <EmbeddedStage
          moduleIds={WIRING_MODULES}
          activeModuleId={safeModule}
          onSelectModule={onSelectModule}
          lang={lang}
          heightClass="h-[62dvh] min-h-[380px] sm:h-[72vh] sm:min-h-[540px] max-h-[820px]"
          isPageActive={isPageActive}
        />
      </section>

      {/* Audited Supply & Protection Snapshot Strip */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px rounded-xl border border-[#E2E6EC] bg-[#E2E6EC] overflow-hidden">
        {[
          {
            label: { en: 'CSPDCL Supply', hi: 'बिजली सप्लाई' },
            value: '5 kW (1-Ph Cap)',
            sub: { en: '~9.6 kW load → 3-Ph >5 kW', hi: '~9.6 kW लोड → 3-फेज ज़रूरी' },
          },
          {
            label: { en: 'Boundary Incomer', hi: 'बाउंड्री इनकमर' },
            value: '2C / 4C × 16 mm²',
            sub: { en: '2C (1-Ph ≤5kW) · 4C (3-Ph)', hi: '2C (1-फेज) · 4C (3-फेज)' },
          },
          {
            label: { en: 'Store S0 DB Hub', hi: 'स्टोर S0 DB हब' },
            value: '36M + 12W',
            sub: { en: 'MDB + ELDB + 3 kVA', hi: '3′ सामने खाली रखें' },
          },
          {
            label: { en: 'Borewell (C15)', hi: 'बोरवेल (C15)' },
            value: '1.5 HP · 4 mm²',
            sub: { en: '20A Type-C + DOL', hi: 'E0 पर सूखा स्टार्टर' },
          },
          {
            label: { en: 'Bed AC (C14 · S30)', hi: 'बेडरूम AC (C14 · S30)' },
            value: '1.5T @ +8′9″',
            sub: { en: 'South wall · Below B6', hi: 'दक्षिणी दीवार · B6 के नीचे' },
          },
          {
            label: { en: 'Future Solar', hi: 'भविष्य सोलर' },
            value: '2–3 kW Pipe',
            sub: { en: '32–40 mm down S0', hi: '+20′ छत से स्टोर तक' },
          },
        ].map((item) => (
          <div key={item.label.en} className="bg-white p-3.5 sm:p-4">
            <div className="text-[11.5px] font-medium text-[#6B7280]">{item.label[lang]}</div>
            <div className="mt-1 font-mono text-[14px] sm:text-[15px] font-semibold tabular-nums text-[#141619]">
              {item.value}
            </div>
            <div className="mt-0.5 text-[11px] sm:text-[11.5px] text-[#4B5563]">{item.sub[lang]}</div>
          </div>
        ))}
      </section>

      {/* 6-Stage Construction Sequence ("WHEN to Install") */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#141619]">
            {lang === 'en'
              ? '6-Stage Electrical Installation Sequence (When to Put What)'
              : '6-चरण इलेक्ट्रिकल कार्य क्रम (कब क्या लगाएं)'}
          </h2>
          <p className="text-[13.5px] text-[#4B5563]">
            {lang === 'en'
              ? 'Matches the colour-coded Stage 1–6 buttons inside the 3D Electrical Guide and Sheet E-03A.'
              : '3D इलेक्ट्रिकल गाइड और शीट E-03A के रंग-कोडित स्टेज 1–6 के अनुरूप।'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ELECTRICAL_STAGES.map((st) => (
            <div
              key={st.stage}
              className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: st.color }}
                  />
                  <span className="font-mono text-[12px] font-semibold text-[#141619]">
                    {lang === 'en' ? `Stage ${st.stage}` : `चरण ${st.stage}`}
                  </span>
                </div>
                <span className="text-[11.5px] font-medium text-[#6B7280]">{st.timing[lang]}</span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#141619]">{st.title[lang]}</h3>
              <p className="text-[13px] text-[#4B5563] leading-relaxed">{st.summary[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Non-Negotiable Structural & Audit Rules */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#141619]">
            <Zap className="h-4 w-4 text-[#D68910]" />
            {lang === 'en' ? 'Kitchen & Bedroom Audit Fixes' : 'किचन व बेडरूम ऑडिट सुधार'}
          </div>
          <p className="text-[13px] text-[#4B5563] leading-relaxed">
            {lang === 'en'
              ? 'No fan in the flat +7′0″ Kitchen — cast the 6′5″ × 12′7″ / 4′1″ × 9′6″ recessed profile-light grooves + 6 COB spots directly into S2 shuttering (24V driver high on E12). Sleeve the 1.5T Bedroom AC through E25 brick at +8′9″ (below B6 at +10′0″).'
              : '+7′0″ किचन में कोई पंखा नहीं — S2 शटरिंग में सीधे प्रोफ़ाइल लाइट खांचे (6′5″ × 12′7″ व 4′1″ × 9′6″) और 6 COB स्पॉट डालें (24V ड्राइवर E12 पर)। 1.5T AC स्लीव E25 ईंट में +8′9″ पर निकालें (B6 +10′0″ के नीचे)।'}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#141619]">
            <AlertTriangle className="h-4 w-4 text-[#C0392B]" />
            {lang === 'en' ? 'No-Go Beams, Corners & E17 Jali' : 'नो-गो बीम, कोने व E17 जाली'}
          </div>
          <p className="text-[13px] text-[#4B5563] leading-relaxed">
            {lang === 'en'
              ? 'Never cut B1–B6, upstands B3/B4/T1, C1 column, 3×3′ SUG-C/SUG-C2 corners, E12 shelf openings, or outside cantilevers. Mount ST-SW1 & PS-SW1 on solid S0/S15 walls clear of E17 jali.'
              : 'B1–B6, B3/B4/T1, C1 कॉलम, 3×3′ कोने, E12 अलमारी और बाहरी कैंटीलीवर न काटें। ST-SW1 व PS-SW1 को E17 जाली से बचाकर S0/S15 पर लगाएं।'}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#141619]">
            <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
            {lang === 'en' ? 'RCBO, Earth Pits & CSPDCL Check' : 'RCBO, अर्थिंग व CSPDCL जांच'}
          </div>
          <p className="text-[13px] text-[#4B5563] leading-relaxed">
            {lang === 'en'
              ? '30 mA RCBO on all wet/outdoor/motor circuits + IS 3043 bonded earth pits (boundary & house). CSPDCL domestic 1-phase cap is 5 kW (CSERC 2026–27): settle 3-phase (400V, 4-core cable) or ≤5 kW sanctioned load before trenching ~9.6 kW connected load.'
              : 'सभी मोटर व बाहरी सर्किट पर 30 mA RCBO और IS 3043 अर्थ पिट। CSPDCL में 1-फेज घरेलू सीमा 5 kW है (CSERC 2026–27): ~9.6 kW कुल लोड के लिए ट्रेंचिंग से पहले 3-फेज (4-कोर केबल) या ≤5 kW लोड तय करें।'}
          </p>
        </div>
      </section>

      {/* Unified 20-Circuit Schedule (C01–C20) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Unified 20-Circuit Schedule (C01–C20 · Sheet E-04)'
                : 'संपूर्ण 20-सर्किट सारणी (C01–C20 · शीट E-04)'}
            </h2>
            <p className="text-[13.5px] text-[#4B5563]">
              {lang === 'en'
                ? 'C01–C08 run on the 3 kVA Inverter-backed ELDB; C09–C19 run on the 36M MDB; C20 taps at the Boundary Meter Box.'
                : 'C01–C08 (3 kVA इन्वर्टर ELDB), C09–C19 (36M MDB), और C20 (बाउंड्री मीटर बॉक्स रिज़र्व)।'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap shrink-0 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {(
              [
                ['all', lang === 'en' ? 'All (20)' : 'सभी (20)'],
                ['ELDB', lang === 'en' ? 'ELDB · Inverter (8)' : 'ELDB · इन्वर्टर (8)'],
                ['MDB', lang === 'en' ? 'MDB · Heavy/Site (11)' : 'MDB · हैवी/साइट (11)'],
                ['Boundary', lang === 'en' ? 'Boundary (1)' : 'बाउंड्री (1)'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setBoardFilter(key)}
                className={`h-9 sm:h-8.5 rounded-md border px-3 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  boardFilter === key
                    ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                    : 'border-[#E2E6EC] bg-white text-[#4B5563] hover:text-[#141619]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead className="bg-[#FAFBFD] border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
                <tr>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'Ckt' : 'सर्किट'}</th>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'Load Description' : 'उपकरण / विवरण'}</th>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'Board' : 'बोर्ड'}</th>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'FRLSH Cable' : 'केबल'}</th>
                  <th className="py-2.5 px-4">{lang === 'en' ? 'Protection' : 'सुरक्षा (RCBO)'}</th>
                  <th className="py-2.5 px-4 text-right">{lang === 'en' ? 'Inverter' : 'इन्वर्टर'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEFF4]">
                {filteredCircuits.map((c) => (
                  <tr key={c.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-2.5 px-4 font-mono font-semibold text-[#141619] whitespace-nowrap">
                      {c.id}
                    </td>
                    <td className="py-2.5 px-4 text-[#1F2937]">{c.desc[lang]}</td>
                    <td className="py-2.5 px-4 font-mono text-[12px] font-semibold whitespace-nowrap">
                      <span
                        className={
                          c.board === 'ELDB'
                            ? 'text-[#1D4ED8]'
                            : c.board === 'Boundary'
                            ? 'text-[#16A34A]'
                            : 'text-[#B45309]'
                        }
                      >
                        {c.board}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[12px] tabular-nums text-[#374151] whitespace-nowrap">
                      {c.cable}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[12px] text-[#374151] whitespace-nowrap">
                      {c.protection}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[12px] whitespace-nowrap">
                      <span
                        className={
                          c.inverter === 'Yes'
                            ? 'font-semibold text-[#16A34A]'
                            : c.inverter === 'Optional'
                            ? 'text-[#D68910]'
                            : 'text-[#9CA3AF]'
                        }
                      >
                        {c.inverter}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[#ECEFF4] bg-[#FAFBFD] px-4 py-2.5 text-[12px] text-[#6B7280]">
            {lang === 'en'
              ? '*C16 (PS-P1): Confirm actual 0.5 HP Old-Tank Garden Pump motor nameplate before fixing final breaker rating.'
              : '*C16 (PS-P1): फाइनल ब्रेकर लगाने से पहले 0.5 HP पुरानी टंकी मोटर की नेमप्लेट जांच लें।'}
          </div>
        </div>
      </section>

      {/* Interactive Room-by-Room Electrical & Conduit Planner */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#141619]">
              {lang === 'en' ? 'Room-by-Room Conduit & Sign-Off Checklist' : 'कमरे के अनुसार पाइप व जांच सूची'}
            </h2>
            <p className="text-[13.5px] text-[#4B5563]">
              {lang === 'en'
                ? 'Check off each zone as you confirm switchboard locations, ceiling drops, and load circuits with your electrician.'
                : 'इलेक्ट्रीशियन के साथ हर कमरे के पॉइंट, स्लैब ड्रॉप और सर्किट फाइनल करते जाएं।'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap shrink-0 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {(
              [
                ['all', lang === 'en' ? 'All Zones (8)' : 'सभी ज़ोन (8)'],
                ['pre-slab', lang === 'en' ? 'Pre-Slab First' : 'ढलाई से पहले'],
                ['wall-chase', lang === 'en' ? 'Wall Chasing' : 'दीवार कटिंग'],
                ['outdoor', lang === 'en' ? 'Outdoor & Pumps' : 'बाहरी व पंप'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTimingFilter(key)}
                className={`h-9 sm:h-8.5 rounded-md border px-3 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  timingFilter === key
                    ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                    : 'border-[#E2E6EC] bg-white text-[#4B5563] hover:text-[#141619]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white divide-y divide-[#ECEFF4] overflow-hidden">
          {filteredZones.map((zone) => {
            const done = !!wiringChecked[zone.id];
            return (
              <div
                key={zone.id}
                className={`p-4 sm:p-5 transition-colors ${done ? 'bg-[#FAFDFB]' : 'hover:bg-[#FAFBFD]'}`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleWiringZone(zone.id)}
                    aria-pressed={done}
                    className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                      done
                        ? 'border-[#16A34A] bg-[#16A34A] text-white'
                        : 'border-[#CBD5E1] bg-white hover:border-[#1D4ED8]'
                    }`}
                  >
                    {done && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                  </button>

                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleWiringZone(zone.id)}
                        className={`text-left text-[15px] font-semibold cursor-pointer ${
                          done ? 'line-through text-[#6B7280]' : 'text-[#141619]'
                        }`}
                      >
                        {zone.zone[lang]}
                      </button>
                      <div className="flex items-center gap-2 font-mono text-[11.5px] text-[#6B7280]">
                        <span>{lang === 'en' ? 'Ceiling' : 'छत'}: {zone.ceiling}</span>
                        <span>·</span>
                        <span className="text-[#1D4ED8] font-medium">
                          {zone.timing === 'pre-slab'
                            ? lang === 'en'
                              ? 'Pre-Slab Conduit'
                              : 'स्लैब से पहले'
                            : zone.timing === 'wall-chase'
                              ? lang === 'en'
                                ? 'Wall Chase'
                                : 'दीवार कटिंग'
                              : lang === 'en'
                                ? 'Outdoor Trench'
                                : 'बाहरी केबल'}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-[13px] leading-relaxed">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                          {lang === 'en' ? 'Conduit & Drop Routing' : 'पाइप व ड्रॉप रूट'}
                        </div>
                        <p className="mt-0.5 text-[#374151]">{zone.preSlabConduit[lang]}</p>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                          {lang === 'en' ? 'Circuits & Points' : 'सर्किट व स्विच पॉइंट'}
                        </div>
                        <p className="mt-0.5 text-[#374151]">{zone.circuitsAndPoints[lang]}</p>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9A3412]">
                          {lang === 'en' ? 'Site Caution' : 'सावधानी'}
                        </div>
                        <p className="mt-0.5 text-[#4B5563]">{zone.caution[lang]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Electrician Scratchpad saved in localStorage */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor="wiring-notes" className="font-display text-[16px] font-semibold text-[#141619]">
            {lang === 'en' ? 'Electrician Notes, CSPDCL Sanction & Meter Pillar' : 'इलेक्ट्रीशियन नोट्स, CSPDCL लोड व मीटर पिलर'}
          </label>
          <span className="text-[12px] text-[#6B7280]">
            {lang === 'en' ? 'Auto-saved on this device' : 'स्वतः सुरक्षित'}
          </span>
        </div>
        <textarea
          id="wiring-notes"
          rows={4}
          value={wiringNotes}
          onChange={(e) => onChangeWiringNotes(e.target.value)}
          placeholder={
            lang === 'en'
              ? 'Record exact CSPDCL boundary meter pillar spot, 1-phase (≤5 kW) or 3-phase (>5 kW) sanction, 0.5 HP passage pump nameplate, and LiFePO4 battery specs...'
              : 'बाउंड्री मीटर पिलर की जगह, CSPDCL 1-फेज (≤5 kW) या 3-फेज (>5 kW) स्वीकृति, 0.5 HP पंप नेमप्लेट और LiFePO4 बैटरी के नोट्स लिखें...'
          }
          className="w-full rounded-lg border border-[#D1D5DB] bg-[#FAFBFD] p-3 text-[13.5px] text-[#141619] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
        />
      </section>
    </div>
  );
}
