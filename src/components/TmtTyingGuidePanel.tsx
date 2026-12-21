import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Printer,
  ShieldAlert,
  X,
} from 'lucide-react';
import { EmbeddedModuleId, Lang } from '../data/projectData';
import {
  BEAM_TYING_SPECS,
  CANTILEVER_SPECS,
  JOINT_ORDER_SPECS,
  MISTRI_DO_DONTS,
  SLAB_TYING_SPECS,
  TYING_SEQUENCE,
} from '../data/tmtTyingGuide';

type GuideFilter = 'all' | 'beams' | 'slabs' | 'joints';

interface TmtTyingGuidePanelProps {
  lang: Lang;
  onJumpToStage: (modId: EmbeddedModuleId, tourId?: string) => void;
}

const BAR_COLORS = [
  { dia: '8 mm', hex: '#2E86AB', lap: '400 mm (16″)', role: { en: 'Rings (135° hook 80 mm), slab cross, chairs', hi: 'रिंग (135° हुक 80 mm), आड़ी सरिया, चेयर' } },
  { dia: '10 mm', hex: '#2E7D5B', lap: '500 mm (20″)', role: { en: 'Slab main (cranked), cantilevers, B5 9×9″, stair', hi: 'स्लैब मेन (क्रैंक), कैंटीलीवर, B5 9×9″, सीढ़ी' } },
  { dia: '12 mm', hex: '#D68910', lap: '600 mm (24″)', role: { en: 'B1 main, beam top, B5P bottom, B6 (Lot 2)', hi: 'B1 मेन, बीम टॉप, B5P नीचे, B6 (लॉट 2)' } },
  { dia: '16 mm', hex: '#C0392B', lap: '800 mm (32″)', role: { en: 'B2/B3/B4/T1 bottom, P2 extra top', hi: 'B2/B3/B4/T1 नीचे, P2 एक्स्ट्रा टॉप' } },
];

export function TmtTyingGuidePanel({ lang, onJumpToStage }: TmtTyingGuidePanelProps) {
  const [filter, setFilter] = useState<GuideFilter>('all');

  const showBeams = filter === 'all' || filter === 'beams';
  const showSlabs = filter === 'all' || filter === 'slabs';
  const showJoints = filter === 'all' || filter === 'joints';

  return (
    <div className="space-y-5">
      {/* Bar Colour Key + Cover Strip + Print Action */}
      <div className="rounded-xl border border-[#E2E6EC] bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-[16px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Bar-Bender Quick Key (Matches 3D X-Ray Colours)'
                : 'मिस्त्री रंग कुंजी (3D X-ray से ठीक मेल खाने वाली)'}
            </h3>
            <p className="text-[12.5px] text-[#6B7280]">
              {lang === 'en'
                ? 'Same colour = same bar thickness. Laps are 50d — always stagger ≥ 2.5 ft from columns.'
                : 'एक रंग = एक सरिया साइज़। लैप 50d रखें और कॉलम से हमेशा ≥ 2.5 फीट दूर।'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToStage('guide-13')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-[12.5px] font-medium text-[#141619] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            {lang === 'en' ? 'Print 13-Sheet Hindi Guide' : '13-शीट हिंदी गाइड प्रिंट करें'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {BAR_COLORS.map((b) => (
            <div key={b.dia} className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] p-3 flex items-start gap-2.5">
              <span
                className="mt-0.5 h-3.5 w-3.5 rounded-[3px] shrink-0"
                style={{ backgroundColor: b.hex }}
              />
              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[13px] font-semibold text-[#141619]">{b.dia}</span>
                  <span className="font-mono text-[11px] tabular-nums text-[#6B7280]">50d: {b.lap}</span>
                </div>
                <p className="mt-0.5 text-[12px] text-[#4B5563] leading-snug">{b.role[lang]}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#ECEFF4] pt-3 text-[12.5px] text-[#374151]">
          <span className="font-semibold text-[#141619]">
            {lang === 'en' ? 'Cover blocks:' : 'कवर ब्लॉक:'}
          </span>
          <span className="font-mono tabular-nums">
            <strong className="text-[#141619]">20 mm (¾″)</strong>{' '}
            {lang === 'en' ? 'Slabs & stairs' : 'स्लैब व सीढ़ी'}
          </span>
          <span className="font-mono tabular-nums">
            <strong className="text-[#141619]">25 mm (1″)</strong>{' '}
            {lang === 'en' ? 'Interior beams B3–B6, T1' : 'अंदरूनी बीम B3–B6, T1'}
          </span>
          <span className="font-mono tabular-nums text-[#92400E]">
            <strong>40 mm (1½″)</strong>{' '}
            {lang === 'en' ? 'Exposed porch B1/B2 & columns' : 'बाहरी बरामदा B1/B2 व कॉलम'}
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {([
          { id: 'all', en: 'All Instructions', hi: 'सभी निर्देश' },
          { id: 'beams', en: 'Beams (8 + E17)', hi: 'बीम (8 + E17)' },
          { id: 'slabs', en: 'Slabs & Cranks', hi: 'स्लैब व क्रैंक' },
          { id: 'joints', en: 'Joints & Do / Don’t', hi: 'जोड़ व करें / न करें' },
        ] as const).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`h-8.5 rounded-md border px-3 text-[12.5px] font-medium transition-colors cursor-pointer ${
              filter === item.id
                ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                : 'border-[#E2E6EC] bg-white text-[#4B5563] hover:text-[#141619]'
            }`}
          >
            {item[lang]}
          </button>
        ))}
      </div>

      {/* 5-Step Bar-Bender Sequence */}
      {filter === 'all' && (
        <section className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
          <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-3.5">
            <h3 className="text-[14.5px] font-semibold text-[#141619]">
              {lang === 'en'
                ? '5-Step Tying Order on Site (Follow Top to Bottom)'
                : 'साइट पर सरिया बांधने का 5-चरण क्रम (ऊपर से नीचे चलें)'}
            </h3>
          </div>
          <div className="divide-y divide-[#ECEFF4]">
            {TYING_SEQUENCE.map((step) => (
              <div key={step.num} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <span className="font-mono text-[13px] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded px-2 py-0.5 shrink-0 tabular-nums">
                    {step.num}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div className="text-[14px] font-semibold text-[#141619]">{step.title[lang]}</div>
                    <p className="text-[13px] text-[#4B5563] leading-relaxed">{step.detail[lang]}</p>
                    {step.warning && (
                      <div className="mt-1.5 inline-flex items-start gap-1.5 rounded-md border border-[#F59E0B]/40 bg-[#FFFBEB] px-2.5 py-1.5 text-[12px] text-[#92400E]">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#B45309]" />
                        <span>{step.warning[lang]}</span>
                      </div>
                    )}
                  </div>
                </div>
                {step.linkModule && (
                  <button
                    type="button"
                    onClick={() => onJumpToStage(step.linkModule!, step.linkTour)}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E6EC] bg-white px-2.5 text-[12px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 self-start cursor-pointer"
                  >
                    {lang === 'en' ? 'See in 3D' : '3D में देखें'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Beams Section + Cross-Section SVG */}
      {showBeams && (
        <section className="space-y-4">
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5">
              <svg
                viewBox="0 0 360 175"
                className="w-full h-auto rounded-lg border border-[#ECEFF4] bg-[#FAFBFD]"
                role="img"
                aria-label="Beam cross section with 135 degree ring hook and concrete cover"
              >
                {/* Concrete beam outline */}
                <rect x="108" y="18" width="144" height="134" rx="3" fill="#EAE7E1" stroke="#6B7280" strokeWidth="1.5" />
                {/* Slab wings */}
                <rect x="28" y="18" width="80" height="28" fill="#F3EFE6" stroke="#9CA3AF" strokeWidth="1" />
                <rect x="252" y="18" width="80" height="28" fill="#F3EFE6" stroke="#9CA3AF" strokeWidth="1" />
                <text x="68" y="36" textAnchor="middle" fontSize="9.5" fill="#4B5563" fontFamily="JetBrains Mono, monospace">5″ Slab</text>
                <text x="292" y="36" textAnchor="middle" fontSize="9.5" fill="#4B5563" fontFamily="JetBrains Mono, monospace">5″ Slab</text>
                {/* Closed 8 mm ring */}
                <rect x="128" y="34" width="104" height="102" rx="4" fill="none" stroke="#2E86AB" strokeWidth="3" />
                {/* 135-degree hooks */}
                <line x1="128" y1="36" x2="147" y2="55" stroke="#2E86AB" strokeWidth="3" strokeLinecap="round" />
                <line x1="131" y1="34" x2="150" y2="52" stroke="#2E86AB" strokeWidth="3" strokeLinecap="round" />
                {/* Top bars (amber 12mm) */}
                <circle cx="137" cy="43" r="5" fill="#D68910" stroke="#fff" strokeWidth="1" />
                <circle cx="223" cy="43" r="5" fill="#D68910" stroke="#fff" strokeWidth="1" />
                {/* Bottom bars (red 16mm) */}
                <circle cx="137" cy="127" r="6" fill="#C0392B" stroke="#fff" strokeWidth="1" />
                <circle cx="180" cy="127" r="6" fill="#C0392B" stroke="#fff" strokeWidth="1" />
                <circle cx="223" cy="127" r="6" fill="#C0392B" stroke="#fff" strokeWidth="1" />
                {/* Cover callouts */}
                <line x1="108" y1="90" x2="128" y2="90" stroke="#B45309" strokeWidth="1.5" />
                <text x="102" y="88" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#92400E" fontFamily="JetBrains Mono, monospace">Cover</text>
                <text x="102" y="100" textAnchor="end" fontSize="8.5" fill="#92400E" fontFamily="JetBrains Mono, monospace">25 / 40 mm</text>
                <line x1="180" y1="136" x2="180" y2="152" stroke="#B45309" strokeWidth="1.5" />
                <text x="180" y="166" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400E" fontFamily="JetBrains Mono, monospace">Bottom cover block (NO brick/stone!)</text>
                {/* Hook label */}
                <line x1="150" y1="53" x2="262" y2="70" stroke="#2E86AB" strokeWidth="1" strokeDasharray="3 2" />
                <text x="266" y="69" fontSize="9.5" fontWeight="700" fill="#1E40AF">135° hook</text>
                <text x="266" y="81" fontSize="8.5" fill="#4B5563" fontFamily="JetBrains Mono, monospace">80 mm (3¼″)</text>
                {/* Alternate hook note */}
                <text x="266" y="114" fontSize="8.5" fill="#4B5563">Alternate hook</text>
                <text x="266" y="125" fontSize="8.5" fill="#4B5563">corner left/right</text>
              </svg>
            </div>
            <div className="lg:col-span-7 space-y-2">
              <h3 className="font-display text-[16px] font-semibold text-[#141619]">
                {lang === 'en'
                  ? 'Beam Tying Rules & Ring Cut Schedule (648 Closed Rings)'
                  : 'बीम बांधने के नियम व रिंग कटिंग माप (कुल 648 बंद रिंग)'}
              </h3>
              <p className="text-[13px] text-[#4B5563] leading-relaxed">
                {lang === 'en'
                  ? 'Bend one test ring of each size first (8 mm bar, 135° hook = 80 mm / 3¼″). Place the first ring 50 mm (2″) from the column or wall face. Keep 100 mm spacing for 2.5 ft from every support (4 ft on B2 porch beams), alternating the hook corner every ring.'
                  : 'पहले हर साइज़ का 1 नमूना रिंग बनाकर साँचे में चेक करें (8 mm, 135° हुक = 80 mm)। पहली रिंग कॉलम से 50 mm (2″) पर रखें। हर सिरे से 2.5 फीट तक 100 mm दूरी (B2 में 4 फीट) रखें और हर रिंग में हुक का कोना बदलें।'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-mono text-[11.5px] tabular-nums">
                <div className="rounded-md border border-[#F59E0B]/40 bg-[#FFFBEB] px-2.5 py-2">
                  <div className="font-semibold text-[#92400E]">B1 · B2 (9×16″)</div>
                  <div className="text-[#78350F]">6×11″ · 1.11 m</div>
                  <div className="text-[10.5px] text-[#92400E]">40 mm cover</div>
                </div>
                <div className="rounded-md border border-[#E2E6EC] bg-[#FAFBFD] px-2.5 py-2">
                  <div className="font-semibold text-[#141619]">B5 E0/S30 (9×16″)</div>
                  <div className="text-[#374151]">7×14″ · 1.23 m</div>
                  <div className="text-[10.5px] text-[#6B7280]">25 mm cover</div>
                </div>
                <div className="rounded-md border border-[#E2E6EC] bg-[#FAFBFD] px-2.5 py-2">
                  <div className="font-semibold text-[#141619]">B3/B4/T1/B6 (9×12″)</div>
                  <div className="text-[#374151]">7×10″ · 1.03 m</div>
                  <div className="text-[10.5px] text-[#6B7280]">25 mm cover</div>
                </div>
                <div className="rounded-md border border-[#E2E6EC] bg-[#FAFBFD] px-2.5 py-2">
                  <div className="font-semibold text-[#141619]">B5 Mezz (9×9″)</div>
                  <div className="text-[#374151]">7×7″ · 0.87 m</div>
                  <div className="text-[10.5px] text-[#6B7280]">25 mm cover</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12.5px] min-w-[820px]">
                <thead className="border-b border-[#E2E6EC] bg-[#FAFBFD] text-[11.5px] font-semibold text-[#6B7280]">
                  <tr>
                    <th className="py-2.5 px-4">{lang === 'en' ? 'Beam & Level' : 'बीम व लेवल'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Size / Cover' : 'साइज़ / कवर'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Bottom Bars' : 'निचला सरिया'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Top & Extra Bars' : 'ऊपरी व एक्स्ट्रा सरिया'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Ring (Cut / Qty)' : 'रिंग (कट / नग)'}</th>
                    <th className="py-2.5 px-4 text-right">{lang === 'en' ? '3D' : '3D'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF4]">
                  {BEAM_TYING_SPECS.map((beam) => (
                    <tr
                      key={beam.id}
                      className={beam.hold ? 'bg-[#FFFBEB]' : 'hover:bg-[#FAFBFD]'}
                    >
                      <td className="py-3 px-4 align-top max-w-[235px]">
                        <div className={`font-semibold ${beam.hold ? 'text-[#92400E]' : 'text-[#141619]'}`}>
                          {beam.name[lang]}
                        </div>
                        <div className="text-[11.5px] text-[#6B7280]">{beam.level[lang]}</div>
                        <div className={`mt-1 text-[11.5px] leading-snug ${beam.hold ? 'font-medium text-[#92400E]' : 'text-[#4B5563]'}`}>
                          {beam.keyNote[lang]}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap font-mono tabular-nums">
                        <div className="font-semibold text-[#141619]">{beam.size}</div>
                        <div
                          className={`mt-1 text-[11px] font-semibold ${
                            beam.coverColor === 'exposed' ? 'text-[#B45309]' : 'text-[#4B5563]'
                          }`}
                        >
                          {beam.cover}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top">
                        <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#141619] whitespace-nowrap">
                          <span
                            className="h-2.5 w-2.5 rounded-[2px] shrink-0"
                            style={{ backgroundColor: beam.bottom.color }}
                          />
                          {beam.bottom.text}
                        </div>
                        {beam.bottom.note && (
                          <div className="mt-0.5 text-[11.5px] text-[#6B7280]">{beam.bottom.note[lang]}</div>
                        )}
                      </td>
                      <td className="py-3 px-3 align-top max-w-[220px]">
                        <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#141619] whitespace-nowrap">
                          <span
                            className="h-2.5 w-2.5 rounded-[2px] shrink-0"
                            style={{ backgroundColor: beam.top.color }}
                          />
                          {beam.top.text}
                        </div>
                        {beam.top.note && (
                          <div className="mt-0.5 text-[11.5px] text-[#6B7280]">{beam.top.note[lang]}</div>
                        )}
                        {beam.extra && (
                          <div className="mt-1 text-[11.5px] text-[#374151] leading-snug">{beam.extra[lang]}</div>
                        )}
                      </td>
                      <td className="py-3 px-3 align-top font-mono tabular-nums">
                        <div className="font-semibold text-[#141619] whitespace-nowrap">
                          {beam.ring.size} · {beam.ring.cut}
                        </div>
                        <div className="text-[11px] text-[#2E86AB] font-semibold">{beam.ring.count}</div>
                        <div className="mt-0.5 font-sans text-[11.5px] text-[#6B7280] leading-snug">
                          {beam.ring.spacing[lang]}
                        </div>
                      </td>
                      <td className="py-3 px-4 align-top text-right whitespace-nowrap">
                        {beam.tourId ? (
                          <button
                            type="button"
                            onClick={() => onJumpToStage('rebar-xray', beam.tourId)}
                            className="inline-flex h-7.5 items-center gap-1 rounded border border-[#E2E6EC] bg-white px-2 text-[11.5px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                          >
                            {lang === 'en' ? 'View' : 'देखें'}
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B45309]">
                            <ShieldAlert className="h-3.5 w-3.5" />
                            HOLD
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Slabs, Layer Order SVG & Cantilevers */}
      {showSlabs && (
        <section className="space-y-4">
          {/* Layer Order + 45° Crank Cross-Section Diagram */}
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[16px] font-semibold text-[#141619]">
                {lang === 'en'
                  ? 'Slab Layer Order & Alternate 45° Crank (Cross-Section)'
                  : 'स्लैब परत क्रम व एक-छोड़-एक 45° क्रैंक (साइड से चित्र)'}
              </h3>
              <button
                type="button"
                onClick={() => onJumpToStage('rebar-xray', 'slab-mesh')}
                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1D4ED8] hover:underline cursor-pointer"
              >
                {lang === 'en' ? 'Inspect slab cranks in 3D' : '3D में क्रैंक स्लैब देखें'}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <svg
              viewBox="0 0 760 205"
              className="w-full h-auto rounded-lg border border-[#ECEFF4] bg-[#FAFBFD]"
              role="img"
              aria-label="Slab cross section showing bottom and top bar layer order and 45 degree crank"
            >
              {/* Slab concrete & beam supports */}
              <rect x="26" y="62" width="708" height="62" fill="#EFEAE0" stroke="#9CA3AF" strokeWidth="1.2" />
              <rect x="26" y="124" width="54" height="58" fill="#D4D1CA" stroke="#6B7280" strokeWidth="1.2" />
              <rect x="424" y="124" width="54" height="58" fill="#D4D1CA" stroke="#6B7280" strokeWidth="1.2" />
              <rect x="680" y="124" width="54" height="58" fill="#D4D1CA" stroke="#6B7280" strokeWidth="1.2" />
              <text x="53" y="157" textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151" fontFamily="JetBrains Mono, monospace">Outer</text>
              <text x="451" y="157" textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151" fontFamily="JetBrains Mono, monospace">Shared</text>
              <text x="707" y="157" textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151" fontFamily="JetBrains Mono, monospace">Next</text>

              {/* Straight bar left at bottom (alternate bar) */}
              <line x1="36" y1="114" x2="720" y2="114" stroke="#64748B" strokeWidth="2.2" strokeDasharray="6 4" />
              {/* 8 mm cross bar dots INSIDE top & bottom layers */}
              <circle cx="195" cy="105" r="4" fill="#2E86AB" />
              <circle cx="245" cy="105" r="4" fill="#2E86AB" />
              <circle cx="295" cy="105" r="4" fill="#2E86AB" />
              <circle cx="345" cy="105" r="4" fill="#2E86AB" />
              <circle cx="98" cy="81" r="4" fill="#2E86AB" />
              <circle cx="430" cy="81" r="4" fill="#2E86AB" />
              <circle cx="478" cy="81" r="4" fill="#2E86AB" />
              <circle cx="535" cy="81" r="4" fill="#2E86AB" />

              {/* Main 10 mm cranked bar (green) */}
              <polyline
                points="42,164 42,72 132,72 174,114 358,114 400,72 586,72"
                fill="none"
                stroke="#2E7D5B"
                strokeWidth="4.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Cover block at bottom */}
              <rect x="260" y="116" width="16" height="8" rx="1" fill="#92400E" />
              <text x="268" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E" fontFamily="JetBrains Mono, monospace">20 mm (¾″) Cover</text>

              {/* Layer order callouts */}
              <text x="53" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="#141619">Bend down</text>
              <text x="53" y="40" textAnchor="middle" fontSize="9" fill="#4B5563">into outer beam</text>
              <line x1="42" y1="45" x2="42" y2="62" stroke="#2E7D5B" strokeWidth="1.2" />

              <text x="153" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2E7D5B">45° crank down (~3″)</text>
              <text x="153" y="41" textAnchor="middle" fontSize="9" fill="#4B5563">Outer edge: span ÷ 7 (min 1′)</text>
              <line x1="153" y1="46" x2="153" y2="88" stroke="#2E7D5B" strokeWidth="1.2" strokeDasharray="3 2" />

              <text x="498" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="#C0392B">Crosses shared beam: 0.3 × span</text>
              <text x="498" y="41" textAnchor="middle" fontSize="9" fill="#4B5563">Crank point: span ÷ 4 from shared support</text>
              <line x1="451" y1="54" x2="586" y2="54" stroke="#C0392B" strokeWidth="1.6" />
              <line x1="586" y1="48" x2="586" y2="68" stroke="#C0392B" strokeWidth="1.2" />

              {/* Bottom & Top bar order legends embedded clearly */}
              <rect x="190" y="152" width="222" height="36" rx="5" fill="#FFFFFF" stroke="#D1D5DB" />
              <text x="200" y="167" fontSize="9.5" fontWeight="700" fill="#141619">BOTTOM: <tspan fill="#2E7D5B">10 mm lowest</tspan> · <tspan fill="#2E86AB">8 mm above</tspan></text>
              <text x="200" y="180" fontSize="9.5" fontWeight="700" fill="#141619">TOP: <tspan fill="#2E7D5B">10 mm highest</tspan> · <tspan fill="#2E86AB">8 mm below</tspan></text>

              <text x="595" y="167" fontSize="9.5" fill="#4B5563">- - - Alternate bar stays</text>
              <text x="595" y="180" fontSize="9.5" fill="#4B5563">STRAIGHT at bottom</text>

              {/* Chair icon */}
              <polyline points="502,114 510,80 538,80 546,114" fill="none" stroke="#1E40AF" strokeWidth="2" />
              <text x="524" y="140" textAnchor="middle" fontSize="9" fontWeight="600" fill="#1E40AF">8 mm Chair (1/m²)</text>
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[12.5px] text-[#374151]">
              <div className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] px-3.5 py-2.5">
                <strong className="text-[#141619]">
                  {lang === 'en' ? 'Bottom Layer:' : 'निचली परत (Bottom):'}
                </strong>{' '}
                {lang === 'en'
                  ? '10 mm main (Green) sits lowest on 20 mm cover blocks. 8 mm cross (Blue) sits directly above it.'
                  : '10 mm मेन (हरा) सबसे नीचे 20 mm कवर ब्लॉक पर रखें। 8 mm आड़ी (नीला) इसके ठीक ऊपर रखें।'}
              </div>
              <div className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] px-3.5 py-2.5">
                <strong className="text-[#141619]">
                  {lang === 'en' ? 'Top Layer (Over Beams):' : 'ऊपरी परत (बीम के ऊपर):'}
                </strong>{' '}
                {lang === 'en'
                  ? '10 mm main (Green) sits highest. 8 mm cross (Blue) stays just below it — held up by 8 mm steel chairs.'
                  : '10 mm मेन (हरा) सबसे ऊपर रखें। 8 mm आड़ी (नीला) उसके नीचे और दोनों 8 mm चेयर पर टिके रहें।'}
              </div>
            </div>
          </div>

          {/* Slab Schedule Table */}
          <div className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12.5px] min-w-[740px]">
                <thead className="border-b border-[#E2E6EC] bg-[#FAFBFD] text-[11.5px] font-semibold text-[#6B7280]">
                  <tr>
                    <th className="py-2.5 px-4">{lang === 'en' ? 'Slab Panel' : 'स्लैब हिस्सा'}</th>
                    <th className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2E7D5B]" />
                        {lang === 'en' ? '10 mm Main (Crank)' : '10 mm मेन (क्रैंक)'}
                      </span>
                    </th>
                    <th className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2E86AB]" />
                        {lang === 'en' ? '8 mm Cross (Crank)' : '8 mm क्रॉस (क्रैंक)'}
                      </span>
                    </th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Shared Support / Note' : 'साझा पार / ध्यान दें'}</th>
                    <th className="py-2.5 px-4 text-right">3D</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF4]">
                  {SLAB_TYING_SPECS.map((s) => (
                    <tr key={s.id} className={s.rotated ? 'bg-[#FFFBEB]' : 'hover:bg-[#FAFBFD]'}>
                      <td className="py-3 px-4 align-top">
                        <div className={`font-semibold ${s.rotated ? 'text-[#92400E]' : 'text-[#141619]'}`}>
                          {s.name[lang]}
                        </div>
                        <div className="font-mono text-[11px] text-[#6B7280]">{s.level}</div>
                      </td>
                      <td className="py-3 px-3 align-top">
                        <div className={`font-semibold ${s.rotated ? 'text-[#92400E]' : 'text-[#141619]'}`}>
                          {s.main10.dir[lang]}
                        </div>
                        <div className="text-[12px] text-[#4B5563] mt-0.5">{s.main10.crank[lang]}</div>
                      </td>
                      <td className="py-3 px-3 align-top">
                        <div className="font-medium text-[#141619]">{s.cross8.dir[lang]}</div>
                        <div className="text-[12px] text-[#4B5563] mt-0.5">{s.cross8.crank[lang]}</div>
                      </td>
                      <td className="py-3 px-3 align-top max-w-[240px]">
                        <div className="text-[12px] text-[#374151]">{s.main10.extend[lang]}</div>
                        {s.special && (
                          <div className="mt-1 text-[11.5px] font-medium text-[#92400E] leading-snug">
                            {s.special[lang]}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onJumpToStage('rebar-xray', s.tourId)}
                          className="inline-flex h-7.5 items-center gap-1 rounded border border-[#E2E6EC] bg-white px-2 text-[11.5px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                        >
                          {lang === 'en' ? 'View' : 'देखें'}
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cantilevers Strip */}
          <div className="rounded-xl border border-[#FCA5A5]/70 bg-[#FEF2F2]/55 p-4 sm:p-5 space-y-3">
            <div>
              <h3 className="text-[14.5px] font-semibold text-[#991B1B]">
                {lang === 'en'
                  ? 'Cantilevers — NO Crank! Keep 10 mm Main Bars Strictly ON TOP'
                  : 'कैंटीलीवर — क्रैंक नहीं! 10 mm मुख्य सरिया हमेशा ऊपर (TOP) रखें'}
              </h3>
              <p className="text-[12.5px] text-[#7F1D1D]">
                {lang === 'en'
                  ? 'Rest on 8 mm steel chairs, hook down at the outer edge, and keep props for the FULL 28 DAYS.'
                  : '8 mm चेयर पर टिकाएं, बाहरी किनारे पर नीचे हुक मोड़ें, और बल्लियां पूरे 28 दिन लगी रहने दें।'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CANTILEVER_SPECS.map((c) => (
                <div key={c.id} className="rounded-lg border border-[#E2E6EC] bg-white p-3.5 flex flex-col justify-between gap-2.5">
                  <div className="space-y-1">
                    <div className="font-semibold text-[13.5px] text-[#141619]">{c.name[lang]}</div>
                    <div className="font-mono text-[12px] font-semibold text-[#2E7D5B]">{c.bars[lang]}</div>
                    <div className="text-[12px] text-[#4B5563]">
                      <strong>{lang === 'en' ? 'Back anchor:' : 'पीछे अंदर:'}</strong> {c.backLength[lang]}
                    </div>
                    <p className="text-[12px] text-[#374151] leading-snug">{c.note[lang]}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToStage('rebar-xray', c.tourId)}
                    className="inline-flex h-7.5 w-fit items-center gap-1 rounded border border-[#E2E6EC] px-2.5 text-[11.5px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                  >
                    {lang === 'en' ? 'See in 3D' : '3D में देखें'}
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Critical Joint Layer Orders + Mistri Do/Don't */}
      {showJoints && (
        <section className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {JOINT_ORDER_SPECS.map((j) => (
              <div
                key={j.id}
                className={`rounded-xl border bg-white p-4 sm:p-5 flex flex-col justify-between gap-3 ${
                  j.critical ? 'border-[#F59E0B]/60' : 'border-[#E2E6EC]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[14.5px] font-semibold text-[#141619]">{j.title[lang]}</h3>
                      <p className={`text-[12px] ${j.critical ? 'font-medium text-[#B45309]' : 'text-[#6B7280]'}`}>
                        {j.location[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToStage('rebar-xray', j.tourId)}
                      className="inline-flex h-7.5 items-center gap-1 rounded border border-[#E2E6EC] bg-white px-2 text-[11.5px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] shrink-0 cursor-pointer"
                    >
                      {lang === 'en' ? '3D' : '3D'}
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#ECEFF4] rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] overflow-hidden">
                    {j.layers.map((layer, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 px-3 py-2 text-[12.5px]">
                        <span
                          className="mt-1.5 h-2.5 w-2.5 rounded-[2px] shrink-0"
                          style={{ backgroundColor: layer.color }}
                        />
                        <span className="font-mono text-[11.5px] font-semibold text-[#4B5563] w-[92px] shrink-0">
                          {layer.label[lang]}
                        </span>
                        <span className="text-[#141619]">{layer.text[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[12px] text-[#374151] leading-snug border-t border-[#ECEFF4] pt-2.5">
                  <strong className="text-[#141619]">{lang === 'en' ? 'Check:' : 'ज़रूर देखें:'}</strong>{' '}
                  {j.mustCheck[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Mistri Do / Don't Comparison */}
          <div className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
            <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-3.5">
              <h3 className="text-[14.5px] font-semibold text-[#141619]">
                {lang === 'en'
                  ? 'Site Inspection: Always Do vs Never Do'
                  : 'साइट जांच: क्या ज़रूर करें बनाम क्या बिल्कुल न करें'}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px] min-w-[600px]">
                <thead className="border-b border-[#E2E6EC] text-[12px] font-semibold">
                  <tr>
                    <th className="py-2.5 px-5 text-[#15803D] bg-[#F0FDF4]/70 w-1/2">
                      {lang === 'en' ? '✓ DO (Correct Practice)' : '✓ ज़रूर करें (सही तरीका)'}
                    </th>
                    <th className="py-2.5 px-5 text-[#B91C1C] bg-[#FEF2F2]/70 w-1/2">
                      {lang === 'en' ? '✗ DON’T (Common Site Mistake)' : '✗ बिल्कुल न करें (आम गलती)'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF4]">
                  {MISTRI_DO_DONTS.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-5 align-top text-[#14532D] bg-[#F0FDF4]/25">
                        <div className="flex items-start gap-2">
                          <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#16A34A]" />
                          <span>{row.do[lang]}</span>
                        </div>
                      </td>
                      <td className="py-3 px-5 align-top text-[#7F1D1D] bg-[#FEF2F2]/25">
                        <div className="flex items-start gap-2">
                          <X className="h-4 w-4 shrink-0 mt-0.5 text-[#DC2626]" />
                          <span>{row.dont[lang]}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
