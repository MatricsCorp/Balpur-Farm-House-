import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Box,
  Calculator,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Ruler,
} from 'lucide-react';
import {
  AS_BUILT_BEAMS,
  AsBuiltOverrides,
  computeAsBuiltTotals,
  DEFAULT_AS_BUILT_OVERRIDES,
  OPEN_QUESTIONS_26DEC,
} from '../data/asBuiltPlus8Data';
import { EmbeddedModuleId, Lang } from '../data/projectData';

interface AsBuiltPlus8PanelProps {
  lang: Lang;
  overrides: AsBuiltOverrides;
  onChangeOverrides: (next: AsBuiltOverrides) => void;
  onOpen3D: (modId: EmbeddedModuleId) => void;
}

const SLAB_INFO: Record<string, { title: { en: string; hi: string }; detail: { en: string; hi: string } }> = {
  S1a: {
    title: { en: 'S1a · Porch North (+8′0″)', hi: 'S1a · बरामदा उत्तर (+8′0″)' },
    detail: {
      en: '249.3 sq ft · Slanted north edge along B2-N (18′6″ meas. / 18′7″ model) to S15 line (B2-M 18′0″ meas.).',
      hi: '249.3 sq ft · तिरछी उत्तरी रेखा B2-N (18′6″ माप) से S15 रेखा (B2-M 18′0″) तक।',
    },
  },
  S1b: {
    title: { en: 'S1b · Porch South + 3′ Strip (+8′0″)', hi: 'S1b · बरामदा दक्षिण + 3′ पट्टी (+8′0″)' },
    detail: {
      en: '312.8 sq ft incl. 3′ southern strip (≈51 sq ft). ≈511 sq ft total porch up to B2-S; ≈562 sq ft incl. strip.',
      hi: '312.8 sq ft (3′ दक्षिणी पट्टी ≈51 सहित)। B2-S तक बरामदा ≈511 sq ft, पट्टी सहित ≈562 sq ft।',
    },
  },
  Hall: {
    title: { en: 'Entrance Hall (Open to +20′)', hi: 'प्रवेश हॉल (+20′ तक खुला)' },
    detail: {
      en: '12′6″ wide · ≈12′0″ to 13′9″ deep (slanted north line). No slab at +8 ft.',
      hi: '12′6″ चौड़ा · ≈12′0″ से 13′9″ गहरा (तिरछी उत्तरी रेखा)। +8 ft पर स्लैब नहीं।',
    },
  },
  S4: {
    title: { en: 'XXXX Strip / S4 (+8′0″ · Open Question)', hi: 'XXXX पट्टी / S4 (+8′0″ · पुष्टि बाकी)' },
    detail: {
      en: '37.5 sq ft (3′ strip north of B3). Counted as beam strip (0 carpet). Toggle below if walkable slab (+≈32 sq ft).',
      hi: '37.5 sq ft (B3 के उत्तर में 3′ पट्टी)। अभी बीम मानकर 0 कारपेट; स्लैब हो तो नीचे टॉगल बदलें (+≈32 sq ft)।',
    },
  },
  S2: {
    title: { en: 'S2 · Kitchen Loft (+7′5″)', hi: 'S2 · किचन मचान (+7′5″)' },
    detail: {
      en: '9′ × 15′ = 135.0 sq ft top area · less T1 + B3 + B5-S (12.1) = 122.9 sq ft carpet.',
      hi: '9′ × 15′ = 135.0 sq ft कुल · T1 + B3 + B5-S (12.1) घटाकर 122.9 sq ft कारपेट।',
    },
  },
  S3: {
    title: { en: 'S3 · Single Slab Over Store + Bath (+7′5″)', hi: 'S3 · स्टोर + बाथ एकल स्लैब (+7′5″)' },
    detail: {
      en: '13′0″ wide · Store 10′11″ deep · NOT split into S3b/S3c. East side 18′6″ model vs 19′3″ meas. (9″ gap).',
      hi: '13′0″ चौड़ा · स्टोर 10′11″ गहरा · अब S3b/S3c में बंटा नहीं। पूर्व 18′6″ मॉडल बनाम 19′3″ माप (9″ अंतर)।',
    },
  },
  Stair: {
    title: { en: 'Kitchen Stair (3′6″ × ≈12′7″)', hi: 'किचन सीढ़ी (3′6″ × ≈12′7″)' },
    detail: {
      en: '13 risers of ≈7½″ rising southward to +8′0″ landing. 44.1 sq ft top less T1 + B3 (5.9) = 38.2 carpet.',
      hi: '13 स्टेप (≈7½″) दक्षिण की ओर +8′0″ लैंडिंग तक। 44.1 कुल में से T1 + B3 (5.9) घटाकर 38.2 कारपेट।',
    },
  },
  Landing: {
    title: { en: 'Stair Landing (+8′0″)', hi: 'सीढ़ी लैंडिंग (+8′0″)' },
    detail: {
      en: 'Level with walkway & porch 3′ strip. 8.4 sq ft less T1 (0.9) = 7.5 sq ft carpet.',
      hi: 'वॉकवे और बरामदा 3′ पट्टी के बराबर +8′0″ पर। 8.4 में से T1 (0.9) घटाकर 7.5 कारपेट।',
    },
  },
  Walkway: {
    title: { en: 'Walkway Piece South of Kitchen (+8′0″)', hi: 'किचन के दक्षिण वॉकवे (+8′0″)' },
    detail: {
      en: 'Level with porch 3′ strip, carried by B5-S (9″×16″). Size 6′6″ × 3′ is tentative — editable below.',
      hi: 'बरामदा 3′ पट्टी के बराबर +8′0″ पर, B5-S (9″×16″) पर टिका। माप 6′6″ × 3′ अनुमानित है।',
    },
  },
};

export function AsBuiltPlus8Panel({
  lang,
  overrides,
  onChangeOverrides,
  onOpen3D,
}: AsBuiltPlus8PanelProps) {
  const [selectedZone, setSelectedZone] = useState<string>('S1b');
  const totals = useMemo(() => computeAsBuiltTotals(overrides), [overrides]);

  const setDepth = (id: string, raw: string) => {
    const val = raw === '' ? 0 : Math.max(0, Math.min(48, Number(raw)));
    onChangeOverrides({
      ...overrides,
      beamDepthsIn: { ...overrides.beamDepthsIn, [id]: Number.isNaN(val) ? 0 : val },
    });
  };

  // SVG projection for true-to-scale slanted-north top view
  // X: [-21 .. 29], Z: [-6.5 .. 36]
  const S = 14.5;
  const OX = 328;
  const OY = 92;
  const px = (x: number) => OX + x * S;
  const pz = (z: number) => OY + z * S;

  const SLOPE = -2.5 / 18.42;
  const zNorth = (x: number) => SLOPE * x;
  const xP3 = -18.42;
  const zP3 = 2.5;
  const xP1 = -17.08;
  const zP1 = 30.0;
  const xPillarAt = (z: number) => xP3 + ((z - zP3) / (zP1 - zP3)) * (xP1 - xP3);
  const xP2 = xPillarAt(15.0);
  const xSouthEdge = xPillarAt(33.0);

  const pts = (arr: Array<[number, number]>) => arr.map(([x, z]) => `${px(x).toFixed(1)},${pz(z).toFixed(1)}`).join(' ');
  const info = SLAB_INFO[selectedZone] ?? SLAB_INFO.S1b;

  const isModified =
    JSON.stringify(overrides) !== JSON.stringify(DEFAULT_AS_BUILT_OVERRIDES);

  return (
    <div className="space-y-6">
      {/* Header Banner + 3D Check Model CTA */}
      <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-mono font-semibold text-[#1D4ED8]">
            <span>25–26 DEC 2026</span>
            <span>·</span>
            <span>{lang === 'en' ? 'REAL SITE MEASUREMENTS (+8 FT LEVEL)' : 'असली साइट माप (+8 फीट स्लैब तल)'}</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#141619]">
            {lang === 'en'
              ? 'As-Built +8 ft Slab Plan, Carpet Area & Contractor Shuttering Bill'
              : 'असली +8 ft स्लैब नक्शा, कारपेट एरिया और शटरिंग बिल (₹43/sq ft)'}
          </h3>
          <p className="text-[13px] text-[#374151] max-w-3xl leading-relaxed">
            {lang === 'en'
              ? 'Reflects the straight slanted north line (P3 → B5-N), straight pillar line P3–P2–P1, S3 as one single slab, B5-KB as-cast 9½″, B5-S at 16″ (porch-beam depth), walkway & landing at +8′0″, and B5-SB excluded (cast earlier). Edit beam depths below once 27 Dec heights arrive — totals & 3D update live.'
              : 'इसमें सीधी तिरछी उत्तरी लाइन (P3 → B5-N), सीधी खंभा लाइन P3–P2–P1, एकल S3 स्लैब, B5-KB ढलाई ऊँचाई 9½″, B5-S (16″), +8′0″ वॉकवे व लैंडिंग और B5-SB (पहले ढला, बाहर) शामिल हैं। 27 दिसं. की असली बीम ऊँचाइयाँ नीचे भरते ही बिल व 3D अपने आप अपडेट हो जाएंगे।'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpen3D('plus8-3d')}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 text-[13px] font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Box className="h-4 w-4" />
          {lang === 'en' ? 'Open +8 As-Built 3D' : '+8 असली 3D मॉडल खोलें'}
        </button>
      </div>

      {/* Live 4-Card KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-xl border border-[#E2E6EC] bg-[#E2E6EC] overflow-hidden">
        <div className="bg-white p-4">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Carpet Area (+8 ft)' : 'कारपेट एरिया (+8 ft)'}
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#141619]">
            ≈ {Math.round(totals.totalCarpet).toLocaleString('en-IN')} <span className="text-sm font-normal text-[#6B7280]">sq ft</span>
          </div>
          <div className="mt-1 text-[12px] text-[#4B5563] tabular-nums">
            {lang === 'en'
              ? `Porch ${totals.porchCarpet} · House ${totals.houseCarpet}`
              : `बरामदा ${totals.porchCarpet} · घर ${totals.houseCarpet}`}
          </div>
        </div>
        <div className="bg-white p-4">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Shuttering Area' : 'कुल शटरिंग एरिया'}
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#141619]">
            ≈ {Math.round(totals.totalShutter).toLocaleString('en-IN')} <span className="text-sm font-normal text-[#6B7280]">sq ft</span>
          </div>
          <div className="mt-1 text-[12px] text-[#4B5563] tabular-nums">
            {lang === 'en'
              ? `Slabs ${Math.round(totals.slabShutterTotal)} · Beams ${Math.round(totals.proppedBeamsShutter + totals.wallBeamsShutter)}`
              : `स्लैब ${Math.round(totals.slabShutterTotal)} · बीम ${Math.round(totals.proppedBeamsShutter + totals.wallBeamsShutter)}`}
          </div>
        </div>
        <div className="bg-white p-4">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Provisional Bill' : 'अनुमानित बिल'}
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0F766E]">
            ₹{totals.totalBill.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 text-[12px] text-[#4B5563] tabular-nums">
            @ ₹{overrides.ratePerSqFt}/sq ft · {lang === 'en' ? 'pending 27 Dec depths' : '27 दिसं. ऊँचाई बाकी'}
          </div>
        </div>
        <div className="bg-white p-4">
          <div className="text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Confirmed Beams' : 'पुष्ट बीम माप'}
          </div>
          <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#1D4ED8] leading-tight">
            B5-KB 9½″ · B5-S 16″
          </div>
          <div className="mt-1 text-[12px] text-[#4B5563]">
            {lang === 'en' ? 'All 9″ wide · B5-SB cast earlier' : 'सभी 9″ चौड़े · B5-SB पहले ढला'}
          </div>
        </div>
      </div>

      {/* True-to-Scale Slanted-North 2D Top-View Blueprint + Inspector */}
      <div className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
        <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#141619]">
            <Ruler className="h-4 w-4 text-[#1D4ED8]" />
            <span>
              {lang === 'en'
                ? 'True-to-Scale Top View (+8 ft Slanted-North Layout · Click Any Zone)'
                : 'सही माप टॉप व्यू (+8 ft तिरछी उत्तरी रेखा · किसी भी हिस्से पर क्लिक करें)'}
            </span>
          </div>
          <span className="font-mono text-[11.5px] text-[#6B7280]">N ↑ · P3–P2–P1 Straight Line · Beams 9″ Wide</span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <div className="overflow-x-auto rounded-lg border border-[#ECEFF4] bg-[#F8FAFC] p-2">
            <svg viewBox="0 0 770 645" className="w-full h-auto max-w-[760px] mx-auto block" role="img" aria-label="As-built +8 ft top view with slanted north wall">
              <defs>
                <pattern id="stair-hatch" width="8" height="8" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="8" y2="0" stroke="#475569" strokeWidth="1" />
                </pattern>
                <pattern id="xxxx-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#C0392B" strokeWidth="1.4" strokeOpacity="0.45" />
                </pattern>
                <marker id="arr" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 8 4 L 0 7 z" fill="#1D4ED8" />
                </marker>
                <marker id="arrW" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 8 4 L 0 7 z" fill="#B45309" />
                </marker>
              </defs>

              {/* S1a Porch North */}
              <polygon
                points={pts([[xP3, zP3], [0, zNorth(0)], [0, 15], [xP2, 15]])}
                fill={selectedZone === 'S1a' ? '#A7F3D0' : '#D1FAE5'}
                stroke="#047857"
                strokeWidth={selectedZone === 'S1a' ? 2.4 : 1.3}
                className="cursor-pointer"
                onClick={() => setSelectedZone('S1a')}
              />
              {/* S1b Porch South + 3' strip */}
              <polygon
                points={pts([[xP2, 15], [0, 15], [0, 33], [xSouthEdge, 33]])}
                fill={selectedZone === 'S1b' ? '#A7F3D0' : '#D1FAE5'}
                stroke="#047857"
                strokeWidth={selectedZone === 'S1b' ? 2.4 : 1.3}
                className="cursor-pointer"
                onClick={() => setSelectedZone('S1b')}
              />
              {/* Dashed 3' extension divider */}
              <line x1={px(xP1)} y1={pz(30)} x2={px(0)} y2={pz(30)} stroke="#047857" strokeWidth="2.5" />

              {/* Hall (open to +20') */}
              <polygon
                points={pts([[0, zNorth(0)], [12.5, zNorth(12.5)], [12.5, 12], [0, 12]])}
                fill={selectedZone === 'Hall' ? '#FDE68A' : '#F3F4F6'}
                stroke="#64748B"
                strokeWidth={selectedZone === 'Hall' ? 2.2 : 1.2}
                strokeDasharray="5 3"
                className="cursor-pointer"
                onClick={() => setSelectedZone('Hall')}
              />

              {/* XXXX Strip (S4) */}
              <rect
                x={px(0)}
                y={pz(12)}
                width={12.5 * S}
                height={3 * S}
                fill={overrides.s4IsWalkableSlab ? '#DBEAFE' : 'url(#xxxx-hatch)'}
                stroke="#B91C1C"
                strokeWidth={selectedZone === 'S4' ? 2.4 : 1.3}
                className="cursor-pointer"
                onClick={() => setSelectedZone('S4')}
              />

              {/* S3 Single Slab */}
              <polygon
                points={pts([[12.5, zNorth(12.5)], [25.5, zNorth(25.5)], [25.5, 15], [12.5, 15]])}
                fill={selectedZone === 'S3' ? '#FDE68A' : '#FEF3C7'}
                stroke="#B45309"
                strokeWidth={selectedZone === 'S3' ? 2.4 : 1.3}
                className="cursor-pointer"
                onClick={() => setSelectedZone('S3')}
              />

              {/* S2 Kitchen Loft */}
              <rect
                x={px(3.5)}
                y={pz(15)}
                width={9 * S}
                height={15 * S}
                fill={selectedZone === 'S2' ? '#BAE6FD' : '#E0F2FE'}
                stroke="#0369A1"
                strokeWidth={selectedZone === 'S2' ? 2.4 : 1.3}
                className="cursor-pointer"
                onClick={() => setSelectedZone('S2')}
              />

              {/* Stair */}
              <rect
                x={px(0)}
                y={pz(15)}
                width={3.5 * S}
                height={12.58 * S}
                fill={selectedZone === 'Stair' ? '#CBD5E1' : 'url(#stair-hatch)'}
                stroke="#334155"
                strokeWidth={selectedZone === 'Stair' ? 2.2 : 1.2}
                className="cursor-pointer"
                onClick={() => setSelectedZone('Stair')}
              />

              {/* Stair Landing (+8'0") */}
              <rect
                x={px(0)}
                y={pz(27.58)}
                width={3.5 * S}
                height={2.42 * S}
                fill={selectedZone === 'Landing' ? '#6EE7B7' : '#A7F3D0'}
                stroke="#047857"
                strokeWidth={selectedZone === 'Landing' ? 2.2 : 1.2}
                className="cursor-pointer"
                onClick={() => setSelectedZone('Landing')}
              />

              {/* Walkway (+8'0") */}
              <rect
                x={px(0)}
                y={pz(30)}
                width={overrides.walkwayLenFt * S}
                height={overrides.walkwayWidthFt * S}
                fill={selectedZone === 'Walkway' ? '#6EE7B7' : '#A7F3D0'}
                stroke="#047857"
                strokeWidth={selectedZone === 'Walkway' ? 2.2 : 1.2}
                className="cursor-pointer"
                onClick={() => setSelectedZone('Walkway')}
              />

              {/* SE Bedroom area (+11'0" Lot 2 ref) */}
              <rect x={px(12.5)} y={pz(15)} width={13 * S} height={15 * S} fill="#F8FAFC" stroke="#CBD5E1" strokeDasharray="4 3" />
              <text x={px(19)} y={pz(22.2)} textAnchor="middle" fontSize="10" fontWeight="600" fill="#94A3B8">Bedroom (+11′ S5)</text>
              <text x={px(19)} y={pz(23.5)} textAnchor="middle" fontSize="8.5" fill="#94A3B8">(Not in +8 pour)</text>

              {/* Main Beam Lines */}
              <line x1={px(xP3)} y1={pz(zP3)} x2={px(xP1)} y2={pz(zP1)} stroke="#065F46" strokeWidth="5" />
              <line x1={px(0)} y1={pz(15)} x2={px(12.5)} y2={pz(15)} stroke="#B91C1C" strokeWidth="4.5" />
              <line x1={px(12.5)} y1={pz(zNorth(12.5))} x2={px(12.5)} y2={pz(15)} stroke="#B91C1C" strokeWidth="4.5" />
              <line x1={px(3.5)} y1={pz(15)} x2={px(3.5)} y2={pz(30)} stroke="#B91C1C" strokeWidth="4.5" />
              <line x1={px(0)} y1={pz(30)} x2={px(12.5)} y2={pz(30)} stroke="#1D4ED8" strokeWidth="4.5" />
              <line x1={px(12.5)} y1={pz(15)} x2={px(12.5)} y2={pz(30)} stroke="#1D4ED8" strokeWidth="4.2" />
              <line x1={px(12.5)} y1={pz(15)} x2={px(25.5)} y2={pz(15)} stroke="#9CA3AF" strokeWidth="4.2" strokeDasharray="6 3" />
              <line x1={px(0)} y1={pz(zNorth(0))} x2={px(25.5)} y2={pz(zNorth(25.5))} stroke="#475569" strokeWidth="4" />

              {/* Pillars P1-P3 & Column C1 */}
              {[
                { x: xP3, z: zP3, l: 'P3' },
                { x: xP2, z: 15, l: 'P2' },
                { x: xP1, z: zP1, l: 'P1' },
                { x: 12.5, z: 15, l: 'C1' },
              ].map((p) => (
                <g key={p.l}>
                  <rect x={px(p.x) - 7} y={pz(p.z) - 7} width="14" height="14" rx="2" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x={px(p.x)} y={pz(p.z) + 3} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF">{p.l}</text>
                </g>
              ))}

              {/* Zone Labels */}
              <g fontSize="10" fontWeight="700" fill="#0F172A" pointerEvents="none">
                <text x={px(-9)} y={pz(8.2)} textAnchor="middle">S1a Porch</text>
                <text x={px(-9)} y={pz(9.6)} textAnchor="middle" fontSize="8.5" fill="#065F46">249.3 sq ft · +8′0″</text>
                <text x={px(-8.7)} y={pz(22)} textAnchor="middle">S1b Porch</text>
                <text x={px(-8.7)} y={pz(23.4)} textAnchor="middle" fontSize="8.5" fill="#065F46">312.8 sq ft (incl. 3′)</text>
                <text x={px(-8.5)} y={pz(31.8)} textAnchor="middle" fontSize="8" fill="#065F46">3′ south strip (≈51)</text>
                <text x={px(6.2)} y={pz(5.5)} textAnchor="middle" fill="#475569">HALL</text>
                <text x={px(6.2)} y={pz(6.9)} textAnchor="middle" fontSize="8" fill="#64748B">Open to +20′ · 12′6″ wide</text>
                <text x={px(6.2)} y={pz(13.8)} textAnchor="middle" fontSize="8.5" fill="#991B1B">XXXX Strip (S4 · 37.5)</text>
                <text x={px(8)} y={pz(21.8)} textAnchor="middle" fill="#0369A1">S2 Loft</text>
                <text x={px(8)} y={pz(23.2)} textAnchor="middle" fontSize="8.5" fill="#0369A1">9′×15′ = 135 (+7′5″)</text>
                <text x={px(19)} y={pz(6.2)} textAnchor="middle" fill="#92400E">S3 Single Slab</text>
                <text x={px(19)} y={pz(7.6)} textAnchor="middle" fontSize="8.5" fill="#92400E">229.1 sq ft · +7′5″</text>
                <text x={px(19)} y={pz(9.0)} textAnchor="middle" fontSize="7.5" fill="#B45309">Store 10′11″ · No S3b/S3c split</text>
                <text x={px(1.75)} y={pz(21)} textAnchor="middle" fontSize="8" fill="#1E293B" transform={`rotate(-90 ${px(1.75)} ${pz(21)})`}>STAIR 3′6″ × 12′7″</text>
                <text x={px(1.75)} y={pz(29.1)} textAnchor="middle" fontSize="7" fill="#065F46">LND +8′0″</text>
                <text x={px(overrides.walkwayLenFt / 2)} y={pz(31.8)} textAnchor="middle" fontSize="7.5" fill="#065F46">Walkway +8′0″</text>
              </g>

              {/* Beam Name Chips */}
              <g fontSize="7.3" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                <text x={px(-18.7)} y={pz(19.5)} textAnchor="end" fill="#065F46">B1 27′6″</text>
                <text x={px(-9)} y={pz(0.4)} textAnchor="middle" fill="#065F46">B2-N 18′6″</text>
                <text x={px(-9)} y={pz(14.3)} textAnchor="middle" fill="#065F46">B2-M 18′0″</text>
                <text x={px(-9)} y={pz(29.3)} textAnchor="middle" fill="#065F46">B2-S 17′0″</text>
                <text x={px(6.2)} y={pz(16.1)} textAnchor="middle" fill="#B91C1C">B3 12′6″</text>
                <text x={px(11.6)} y={pz(6.5)} textAnchor="end" fill="#B91C1C">B4 ≈16′9″</text>
                <text x={px(4.2)} y={pz(24)} textAnchor="start" fill="#B91C1C">T1 15′0″</text>
                <text x={px(6.2)} y={pz(30.9)} textAnchor="middle" fill="#1D4ED8">B5-S · 16″ (porch depth)</text>
                <text x={px(13.2)} y={pz(26.5)} textAnchor="start" fill="#1D4ED8">B5-KB · 9½″</text>
                <text x={px(19)} y={pz(16.1)} textAnchor="middle" fill="#6B7280">B5-SB (cast earlier)</text>
                <text x={px(12.5)} y={pz(-2.6)} textAnchor="middle" fill="#334155">B5-N ≈25′9″ (straight slant)</text>
              </g>

              {/* Dimension Lines with Arrows */}
              <g stroke="#1D4ED8" strokeWidth="1" fill="none" markerStart="url(#arr)" markerEnd="url(#arr)">
                <line x1={px(-19.8)} y1={pz(zP3)} x2={px(-19.8)} y2={pz(33)} />
                <line x1={px(1.2)} y1={pz(0)} x2={px(1.2)} y2={pz(33)} strokeDasharray="3 2" />
                <line x1={px(12.5)} y1={pz(1.4)} x2={px(25.5)} y2={pz(1.4)} />
              </g>
              <line x1={px(26.8)} y1={pz(zNorth(25.5))} x2={px(26.8)} y2={pz(15)} stroke="#B45309" strokeWidth="1.2" markerStart="url(#arrW)" markerEnd="url(#arrW)" />

              <text x={px(-20.2)} y={pz(17.5)} textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#1D4ED8" transform={`rotate(-90 ${px(-20.2)} ${pz(17.5)})`}>
                West edge 30′6″ (straight line)
              </text>
              <text x={px(1.9)} y={pz(2.8)} textAnchor="start" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#1D4ED8">
                East 33′0″
              </text>
              <text x={px(19)} y={pz(0.9)} textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#1D4ED8">
                13′0″
              </text>
              <text x={px(27.8)} y={pz(6.5)} textAnchor="middle" fontSize="7.8" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#B45309" transform={`rotate(90 ${px(27.8)} ${pz(6.5)})`}>
                B5-E: 18′6″ model / 19′3″ meas. (9″ gap)
              </text>
              <text x={px(0)} y={pz(35.3)} textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#475569">
                Porch middle ≈ 32′0″ · South slab edge ≈ 16′11″ · Straight line P3–P2–P1–south edge
              </text>
            </svg>
          </div>

          <div className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <div>
              <span className="font-semibold text-[#141619]">{info.title[lang]}: </span>
              <span className="text-[#4B5563]">{info.detail[lang]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Bill Controls & Editable 27 Dec Beam Depths */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
          <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-display text-[16px] font-semibold text-[#141619]">
                {lang === 'en'
                  ? 'As-Cast Beam Heights (All 9″ Wide · Ready for 27 Dec)'
                  : 'बीम की असली ढलाई ऊँचाई (सभी 9″ चौड़े · 27 दिसं. अपडेट हेतु)'}
              </h4>
              <p className="text-[12px] text-[#6B7280]">
                {lang === 'en'
                  ? 'Enter measured heights in inches — shuttering sq ft, bill & 3D update instantly.'
                  : 'इंच में असली ऊँचाई भरें — शटरिंग वर्ग फीट, बिल व 3D तुरंत अपडेट होंगे।'}
              </p>
            </div>
            {isModified && (
              <button
                type="button"
                onClick={() => onChangeOverrides(DEFAULT_AS_BUILT_OVERRIDES)}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E6EC] bg-white px-2.5 text-[12px] font-medium text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {lang === 'en' ? 'Reset' : 'रीसेट'}
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead className="border-b border-[#E2E6EC] text-[11px] font-semibold text-[#6B7280]">
                <tr>
                  <th className="py-2 px-4">{lang === 'en' ? 'Beam' : 'बीम'}</th>
                  <th className="py-2 px-2">{lang === 'en' ? 'Length' : 'लंबाई'}</th>
                  <th className="py-2 px-2">{lang === 'en' ? 'Count' : 'गिनती'}</th>
                  <th className="py-2 px-2">{lang === 'en' ? 'Depth (in)' : 'गहराई (इंच)'}</th>
                  <th className="py-2 px-4 text-right">{lang === 'en' ? 'Shuttering' : 'शटरिंग'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEFF4]">
                {totals.beamBreakdown.map(({ beam, depthIn, effectiveSupport, totalSqFt }) => (
                  <tr key={beam.id} className={effectiveSupport === 'cast-earlier' ? 'bg-[#F9FAFB] text-[#9CA3AF]' : 'hover:bg-[#FAFBFD]'}>
                    <td className="py-2 px-4">
                      <div className="flex items-center gap-1.5 font-semibold text-[#141619]">
                        <span className={effectiveSupport === 'cast-earlier' ? 'line-through text-[#6B7280]' : ''}>{beam.label}</span>
                        {beam.depthConfirmed && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A] shrink-0" />
                        )}
                      </div>
                      <div className="text-[11px] text-[#6B7280] leading-tight">{beam.note[lang]}</div>
                    </td>
                    <td className="py-2 px-2 font-mono text-[11.5px] whitespace-nowrap">{beam.lengthLabel}</td>
                    <td className="py-2 px-2 font-mono text-[11.5px] whitespace-nowrap">
                      {effectiveSupport === 'props' ? '×3' : effectiveSupport === 'wall' ? '×2' : 'Excl.'}
                    </td>
                    <td className="py-2 px-2">
                      {effectiveSupport === 'cast-earlier' ? (
                        <span className="font-mono text-[11px]">—</span>
                      ) : (
                        <input
                          type="number"
                          step="0.5"
                          min="0"
                          max="48"
                          value={depthIn}
                          onChange={(e) => setDepth(beam.id, e.target.value)}
                          aria-label={`${beam.id} depth in inches`}
                          className="h-8 w-16 rounded border border-[#D1D5DB] bg-white px-2 font-mono text-[12.5px] text-[#141619] focus:border-[#1D4ED8] focus:outline-none"
                        />
                      )}
                    </td>
                    <td className="py-2 px-4 text-right font-mono font-semibold tabular-nums whitespace-nowrap">
                      {effectiveSupport === 'cast-earlier' ? '0.0' : `${totalSqFt.toFixed(1)} sf`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Contractor Rule Toggles + Rate */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#141619]">
              <Calculator className="h-4 w-4 text-[#0F766E]" />
              <span>{lang === 'en' ? 'Bill Rate & Open Assumptions' : 'दर व शटरिंग विकल्प'}</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <label className="space-y-1 text-[11.5px] text-[#4B5563]">
                <span className="font-medium">{lang === 'en' ? 'Rate (₹/sf)' : 'दर (₹/sf)'}</span>
                <input
                  type="number"
                  min="1"
                  value={overrides.ratePerSqFt}
                  onChange={(e) => onChangeOverrides({ ...overrides, ratePerSqFt: Number(e.target.value) || 0 })}
                  className="h-9 w-full rounded-md border border-[#D1D5DB] px-2.5 font-mono text-[13px] text-[#141619]"
                />
              </label>
              <label className="space-y-1 text-[11.5px] text-[#4B5563]">
                <span className="font-medium">{lang === 'en' ? 'Walkway L (ft)' : 'वॉकवे L (ft)'}</span>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={overrides.walkwayLenFt}
                  onChange={(e) => onChangeOverrides({ ...overrides, walkwayLenFt: Number(e.target.value) || 0 })}
                  className="h-9 w-full rounded-md border border-[#D1D5DB] px-2.5 font-mono text-[13px] text-[#141619]"
                />
              </label>
              <label className="space-y-1 text-[11.5px] text-[#4B5563]">
                <span className="font-medium">{lang === 'en' ? 'Walkway W (ft)' : 'वॉकवे W (ft)'}</span>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={overrides.walkwayWidthFt}
                  onChange={(e) => onChangeOverrides({ ...overrides, walkwayWidthFt: Number(e.target.value) || 0 })}
                  className="h-9 w-full rounded-md border border-[#D1D5DB] px-2.5 font-mono text-[13px] text-[#141619]"
                />
              </label>
            </div>

            <div className="divide-y divide-[#ECEFF4] text-[12.5px]">
              {[
                {
                  key: 's4IsWalkableSlab' as const,
                  checked: overrides.s4IsWalkableSlab,
                  title: { en: 'Count XXXX strip (S4) as walkable slab', hi: 'XXXX पट्टी (S4) को चलने योग्य स्लैब मानें' },
                  sub: { en: 'Adds ≈ +32 sq ft carpet', hi: 'कारपेट में ≈ +32 sq ft जुड़ेंगे' },
                },
                {
                  key: 'b4HasWallUnder' as const,
                  checked: overrides.b4HasWallUnder,
                  title: { en: 'Wall exists under B4 (store/bath west)', hi: 'B4 (स्टोर/बाथ पश्चिम) के नीचे दीवार है' },
                  sub: { en: 'Drops B4 from ×3 to ×2 (≈ −13 sf ≈ −₹560)', hi: 'B4 शटरिंग ×3 से ×2 (≈ −13 sf ≈ −₹560)' },
                },
                {
                  key: 'proppedBottomFullDepth' as const,
                  checked: overrides.proppedBottomFullDepth,
                  title: { en: 'Contractor counts propped bottom at full depth', hi: 'बॉटम भी पूरी गहराई पर गिनें' },
                  sub: { en: 'Default uses 9″ width; full depth ≈ 1,652 sf', hi: 'डिफ़ॉल्ट 9″ चौड़ाई; पूरी गहराई ≈ 1,652 sf' },
                },
                {
                  key: 'includeRccStair' as const,
                  checked: overrides.includeRccStair,
                  title: { en: 'Add RCC kitchen stair to this bill', hi: 'RCC किचन सीढ़ी इस बिल में जोड़ें' },
                  sub: { en: 'Waist + risers ≈ +74 sq ft (+₹3,200)', hi: 'वेस्ट + राइज़र ≈ +74 sq ft (+₹3,200)' },
                },
                {
                  key: 'useS3MeasuredEast' as const,
                  checked: overrides.useS3MeasuredEast,
                  title: { en: 'Use S3 east side 19′3″ (instead of 18′6″ slant)', hi: 'S3 पूर्वी किनारा 19′3″ मानें (18′6″ की जगह)' },
                  sub: { en: 'Adds ≈ +5 sq ft to S3 area', hi: 'S3 एरिया में ≈ +5 sq ft जुड़ेंगे' },
                },
              ].map((t) => (
                <label key={t.key} className="flex items-start gap-3 py-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={t.checked}
                    onChange={(e) => onChangeOverrides({ ...overrides, [t.key]: e.target.checked })}
                    className="mt-0.5 h-4 w-4 accent-[#1D4ED8] rounded"
                  />
                  <span>
                    <span className="font-medium text-[#141619] block leading-snug">{t.title[lang]}</span>
                    <span className="text-[11.5px] text-[#6B7280]">{t.sub[lang]}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Open Questions Card */}
          <div className="rounded-xl border border-[#F59E0B]/40 bg-[#FFFBEB] p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#92400E]">
              <HelpCircle className="h-4 w-4 text-[#B45309]" />
              <span>{lang === 'en' ? 'Open Questions (26–27 Dec)' : 'खुले प्रश्न (26–27 दिसं.)'}</span>
            </div>
            <ul className="space-y-2 text-[12px] text-[#78350F] leading-snug">
              {OPEN_QUESTIONS_26DEC.map((q) => (
                <li key={q.id} className="flex items-start gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#D97706]" />
                  <span>{q.text[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Carpet Area + Shuttering Summary Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
          <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-3 flex justify-between items-center">
            <h4 className="text-[14px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Carpet Area at +8 ft (Excl. Beam Tops)' : '+8 ft कारपेट एरिया (ऊपर दिखने वाले बीम घटाकर)'}
            </h4>
            <span className="font-mono text-[12px] font-semibold text-[#1D4ED8]">≈ {totals.totalCarpet.toFixed(1)} sq ft</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead className="border-b border-[#E2E6EC] text-[11px] font-semibold text-[#6B7280]">
                <tr>
                  <th className="py-2 px-4">{lang === 'en' ? 'Slab' : 'स्लैब'}</th>
                  <th className="py-2 px-3 text-right">{lang === 'en' ? 'Top Area' : 'टॉप एरिया'}</th>
                  <th className="py-2 px-3">{lang === 'en' ? 'Less Beam Tops' : 'बीम कटौती'}</th>
                  <th className="py-2 px-4 text-right">{lang === 'en' ? 'Carpet' : 'कारपेट'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEFF4]">
                {totals.carpetRows.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 px-4 font-medium text-[#141619]">{r.name[lang]}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">{r.topArea.toFixed(1)}</td>
                    <td className="py-2.5 px-3 text-[#6B7280]">
                      {r.lessBeam > 0 ? `${r.lessNote[lang]} (−${r.lessBeam.toFixed(1)})` : '—'}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono font-semibold tabular-nums">{r.carpet.toFixed(1)}</td>
                  </tr>
                ))}
                <tr className="bg-[#FAFBFD] font-semibold">
                  <td className="py-2.5 px-4">{lang === 'en' ? 'Total Carpet (+8 ft)' : 'कुल कारपेट (+8 ft)'}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">—</td>
                  <td className="py-2.5 px-3 text-[#4B5563] text-[12px]">
                    {lang === 'en' ? `House (no porch) ≈ ${totals.houseCarpet}` : `घर (बिना बरामदा) ≈ ${totals.houseCarpet}`}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono text-[#1D4ED8] tabular-nums">≈ {totals.totalCarpet.toFixed(1)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
          <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-3 flex justify-between items-center">
            <h4 className="text-[14px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Shuttering Bill Summary' : 'शटरिंग बिल सार'}
            </h4>
            <span className="font-mono text-[12px] font-semibold text-[#0F766E]">₹{overrides.ratePerSqFt}/sq ft</span>
          </div>
          <div className="divide-y divide-[#ECEFF4] text-[13px]">
            <div className="flex justify-between px-5 py-3">
              <span className="text-[#374151]">{lang === 'en' ? 'Slabs (×1 plan outline)' : 'स्लैब (×1 प्लान माप)'}</span>
              <span className="font-mono font-semibold tabular-nums">{totals.slabShutterTotal.toFixed(1)} sf</span>
            </div>
            <div className="flex justify-between px-5 py-3">
              <span className="text-[#374151]">{lang === 'en' ? 'Beams on props (×3: 2 sides + bottom)' : 'बल्ली पर बीम (×3)'}</span>
              <span className="font-mono font-semibold tabular-nums">{totals.proppedBeamsShutter.toFixed(1)} sf</span>
            </div>
            <div className="flex justify-between px-5 py-3">
              <span className="text-[#374151]">{lang === 'en' ? 'Beams on walls (×2: 2 sides)' : 'दीवार पर बीम (×2)'}</span>
              <span className="font-mono font-semibold tabular-nums">{totals.wallBeamsShutter.toFixed(1)} sf</span>
            </div>
            {totals.stairShutter > 0 && (
              <div className="flex justify-between px-5 py-3">
                <span className="text-[#374151]">{lang === 'en' ? 'RCC Kitchen Stair' : 'RCC किचन सीढ़ी'}</span>
                <span className="font-mono font-semibold tabular-nums">{totals.stairShutter.toFixed(1)} sf</span>
              </div>
            )}
            <div className="flex justify-between px-5 py-3 bg-[#FAFBFD] font-semibold">
              <span>{lang === 'en' ? 'Total Shuttering Area' : 'कुल शटरिंग एरिया'}</span>
              <span className="font-mono text-[#141619] tabular-nums">≈ {totals.totalShutter.toFixed(1)} sf</span>
            </div>
            <div className="flex justify-between px-5 py-4 bg-[#F0FDFA]">
              <span className="font-semibold text-[#0F766E]">{lang === 'en' ? 'Provisional Bill' : 'अनुमानित बिल'}</span>
              <span className="font-mono text-lg font-bold text-[#0F766E] tabular-nums">
                ₹{totals.totalBill.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
          <div className="px-5 py-3 border-t border-[#ECEFF4] text-[11.5px] text-[#6B7280]">
            {lang === 'en'
              ? 'Pillars P1–P3 and column C1 not included. B5-SB excluded (already cast before this pour).'
              : 'पिलर P1–P3 व कॉलम C1 शामिल नहीं। B5-SB बाहर रखा गया (पहले ही ढल चुका)।'}
          </div>
        </div>
      </div>
    </div>
  );
}
