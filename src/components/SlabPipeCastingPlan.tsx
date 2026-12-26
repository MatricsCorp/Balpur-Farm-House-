import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Ban,
  CheckCircle2,
  Droplets,
  Info,
  Zap,
} from 'lucide-react';
import { EmbeddedModuleId, Lang } from '../data/projectData';

type PourView = 'pour1' | 'pour2';

interface NoGoItem {
  id: string;
  label: string;
  status: 'nogo' | 'hold' | 'caution';
  size: string;
  where: { en: string; hi: string };
  why: { en: string; hi: string };
  safeAlt: { en: string; hi: string };
  tourId?: string;
}

const NO_GO_BEAMS: NoGoItem[] = [
  {
    id: 'B1',
    label: 'B1 · Porch Front',
    status: 'nogo',
    size: '9×16″ · 40 mm cover',
    where: { en: 'X = −16, Z = 0–30 ft (+8′0″)', hi: 'X = −16, Z = 0–30 फीट (+8′0″)' },
    why: {
      en: 'Outer edge beam carrying P3–P2–P1. 40 mm exposed cover leaves zero room for chasing or sleeves.',
      hi: 'P3–P2–P1 पर बाहरी मुख्य बीम। 40 mm बाहरी कवर के कारण कटिंग या स्लीव की बिल्कुल जगह नहीं।',
    },
    safeAlt: {
      en: 'Clip pillar lights externally from S1 soffit down P1–P3 faces; drop porch rain at SW corner scupper (−1.1, 30.9).',
      hi: 'पिलर लाइट S1 के तले से बाहर क्लिप करें; बारिश का पानी SW कोने (−1.1, 30.9) से निकालें।',
    },
    tourId: 'p2-joint',
  },
  {
    id: 'B2',
    label: 'B2 × 3 · Porch Cross',
    status: 'nogo',
    size: '9×16″ · 40 mm cover',
    where: { en: 'Z = 0, 15, 30 ft (P1/P2/P3 → E0)', hi: 'Z = 0, 15, 30 फीट (खंभे से E0)' },
    why: {
      en: 'Heavy 4×16 mm bottom bars + 100 mm end rings for 4 ft. Passing conduits through B2 at Z=15 cuts critical shear steel.',
      hi: 'नीचे भारी 4×16 mm सरिये व 4 फीट तक 100 mm पर रिंग। Z=15 पर B2 के आर-पार पाइप डालना खतरनाक है।',
    },
    safeAlt: {
      en: 'Keep S1a & S1b conduit loops separate (PC-L1–L4 and PC-L5–L8). Bring home-runs separately back inside E0 wall.',
      hi: 'S1a (PC-L1–L4) व S1b (PC-L5–L8) के लूप अलग रखें और लाइन अलग-अलग E0 दीवार से अंदर लाएं।',
    },
    tourId: 'p2-joint',
  },
  {
    id: 'B3',
    label: 'B3 · Entrance Upstand',
    status: 'nogo',
    size: '9×12″ · +7′0″→+8′0″',
    where: { en: 'Z = 15, X = 0–12 ft (carries T1 + S4)', hi: 'Z = 15, X = 0–12 फीट (T1 + S4 का भार)' },
    why: {
      en: 'No wall below; supports BOTH T1 beam AND S4 cantilever gallery. Has 4 extra hanger rings beside T1.',
      hi: 'नीचे दीवार नहीं; यह T1 और S4 बालकनी दोनों उठाती है। T1 के पास 4 अतिरिक्त हैंगर रिंग हैं।',
    },
    safeAlt: {
      en: 'Feed S4 light (EN-L5) & S2 kitchen lighting strictly inside their own slabs — zero chasing across B3 upstand.',
      hi: 'S4 लाइट (EN-L5) व किचन S2 की लाइटें अपनी-अपनी स्लैब के अंदर रखें — B3 को न काटें।',
    },
    tourId: 't1-b3',
  },
  {
    id: 'B4',
    label: 'B4 · Mezz Edge Upstand',
    status: 'nogo',
    size: '9×12″ · +7′0″→+8′0″',
    where: { en: 'X = 12, Z = 0–15 ft (15′ open span)', hi: 'X = 12, Z = 0–15 फीट (15′ खुला स्पैन)' },
    why: {
      en: 'Long 15 ft unsupported upstand carrying S3a slab edge facing the 20 ft entrance hall.',
      hi: 'बिना दीवार के 15 फीट लंबी अपस्टैंड बीम जो प्रवेश हॉल की तरफ़ S3a का किनारा उठाती है।',
    },
    safeAlt: {
      en: 'Place EN-L3 & EN-L4 downlights ≥ 1.5 ft east of B4 (X = 14.5) in S3a middle core.',
      hi: 'EN-L3 व EN-L4 लाइटें B4 से ≥ 1.5 फीट पूर्व (X = 14.5) S3a के बीचों-बीच रखें।',
    },
    tourId: 'c1-joint',
  },
  {
    id: 'T1',
    label: 'T1 · Stair-Edge Upstand',
    status: 'nogo',
    size: '9×12″ · Rev. 12 Dec',
    where: { en: 'X = 3.5, Z = 15–30 ft', hi: 'X = 3.5, Z = 15–30 फीट' },
    why: {
      en: 'Compact 12″ upstand depth carrying kitchen loft edge; S2 top bars turn UP into T1.',
      hi: 'सिर्फ 12″ गहरी अपस्टैंड बीम; S2 के टॉप सरिये इसी में ऊपर मुड़ते हैं।',
    },
    safeAlt: {
      en: 'Keep S2 cast-in LED profile grooves & COB spots east of X = 4.2, clear of T1 & stair landing.',
      hi: 'S2 के प्रोफ़ाइल लाइट खांचे व COB स्पॉट X = 4.2 के पूर्व रखें (T1 से दूर)।',
    },
    tourId: 't1-b3',
  },
  {
    id: 'B5',
    label: 'B5 · Wall Bands',
    status: 'nogo',
    size: '9×16″ (E0/S30) · 9×9″ (Mezz)',
    where: { en: '+6′8″→+8′0″ / +6′8″→+7′5″ (all walls)', hi: '+6′8″→+8′0″ / +6′8″→+7′5″ (सभी दीवारें)' },
    why: {
      en: 'Acts as seismic tie band AND lintel over D1/D2/D3/D4 doors. Chasing vertically cuts band rings & 10/12 mm bars.',
      hi: 'भूकंप बंधाई व दरवाज़ों का लिंटेल है। इसमें खड़ी झिरी काटने से रिंग व मुख्य सरिया कट जाते हैं।',
    },
    safeAlt: {
      en: 'Leave vertical PVC sleeves inside S3b slab next to S0 wall (X=19.2–20.7, clear of B5) BEFORE pouring; run plumbing outside on brick.',
      hi: 'ढलाई से पहले S3b स्लैब में S0 के पास (X=19.2–20.7) वर्टिकल स्लीव छोड़ें; पानी पाइप बाहर दीवार पर क्लिप करें।',
    },
    tourId: 'b5-door',
  },
  {
    id: 'B6',
    label: 'B6 · Bedroom Roof Beam',
    status: 'nogo',
    size: '9×12″ · Lot 2 (+10′0″→+11′0″)',
    where: { en: 'All 4 Bedroom walls (E12, E25, S15, S30)', hi: 'बेडरूम की चारों दीवारें (+10′0″ से +11′0″)' },
    why: {
      en: 'Ring beam around S5 roof. Common site mistake: drilling B6 for split AC drain/copper pipe.',
      hi: 'बेडरूम छत की चारों ओर बीम। सबसे आम गलती: AC पाइप के लिए B6 को ड्रिल कर देना।',
    },
    safeAlt: {
      en: 'Core the 1.5T Bedroom AC sleeve (BR-AC1) in S30 brick wall at X = 17.8, Y = +8′9″ — strictly 15″ BELOW B6 soffit!',
      hi: '1.5T AC का पाइप (BR-AC1) S30 ईंट दीवार में X = 17.8, +8′9″ पर निकालें — B6 से 15″ नीचे!',
    },
    tourId: 'b6-roof',
  },
  {
    id: 'C1',
    label: 'C1 & P1–P3 Columns',
    status: 'nogo',
    size: 'RCC Columns (40 mm cover)',
    where: { en: 'C1 (12, 15) · P1/P2/P3 (X = −16)', hi: 'C1 (12, 15) · खंभे P1/P2/P3 (X = −16)' },
    why: {
      en: 'C1 is the heaviest 4-beam junction in the house; P1–P3 carry the entire porch roof. ZERO chasing or drilling ever.',
      hi: 'C1 में 4 बीम मिलती हैं; P1–P3 पूरा बरामदा उठाते हैं। किसी भी कॉलम या पिलर में कभी कटिंग न करें।',
    },
    safeAlt: {
      en: 'Mount switches/sockets ≥ 12″ away on brick masonry; run pillar lighting conduit externally.',
      hi: 'स्विचबोर्ड कॉलम से ≥ 12″ दूर ईंट दीवार पर लगाएं; पिलर लाइट के पाइप बाहर से क्लिप करें।',
    },
    tourId: 'c1-joint',
  },
  {
    id: 'E17',
    label: 'E17 · Concealed Beam',
    status: 'hold',
    size: 'HOLD · Flush in S3 slab',
    where: { en: 'X = 17, Z = 0–15 ft (jali below)', hi: 'X = 17, Z = 0–15 फीट (नीचे जाली)' },
    why: {
      en: 'Terracotta jali replaces solid wall here; bar schedule for concealed beam & S8 pier is unresolved. Do NOT place any pipes/chases through E17 line!',
      hi: 'यहाँ जाली प्रस्तावित है और हिडन बीम/S8 पिलर का निर्णय अभी लंबित है। E17 लाइन में कोई पाइप या कटिंग न करें!',
    },
    safeAlt: {
      en: 'Keep ST-SW1 (S0, X=18.0) & PS-SW1 (S15, X=18.2) on solid masonry, and run S3c conduits N–S clear of E17.',
      hi: 'ST-SW1 (S0) व PS-SW1 (S15) ठोस दीवार पर रखें और S3c के पाइप E17 से दूर उत्तर–दक्षिण डालें।',
    },
    tourId: 'mezz-band',
  },
  {
    id: 'CORNERS',
    label: 'SUG-C / SUG-C2 Corners',
    status: 'caution',
    size: '3×3 ft outer top meshes',
    where: { en: 'Porch P3/P1 corners & 4 Bedroom S5 corners', hi: 'बरामदे के P3/P1 कोने व बेडरूम S5 के चारों कोने' },
    why: {
      en: 'Two-way top & bottom torsion steel sits in these 3×3 ft squares; conduits displace top steel and invite diagonal corner cracks.',
      hi: 'इन 3×3 फीट कोनों में ऊपर-नीचे अतिरिक्त जाली होती है; पाइप रखने से कोने फटने का खतरा रहता है।',
    },
    safeAlt: {
      en: 'Route ceiling conduits strictly through the middle bay core, keeping ≥ 3 ft off outer corners.',
      hi: 'छत के पाइप हमेशा कमरे के मध्य भाग से ले जाएं — बाहरी कोनों से ≥ 3 फीट दूर।',
    },
    tourId: 'slab-mesh',
  },
  {
    id: 'CANT',
    label: 'S4, PX, SX, S5L & Stairs',
    status: 'caution',
    size: 'Top-steel cantilevers · 4″ waist',
    where: { en: 'S4 gallery · Rear 4′ walkways · Outside stair', hi: 'S4 बालकनी · पीछे 4′ छज्जे · बाहरी सीढ़ी' },
    why: {
      en: 'All strength sits in the TOP 10 mm steel on chairs. A pipe laid across top steel cuts cover and causes sagging or leakage.',
      hi: 'पूरी ताकत ऊपरी 10 mm सरिये में होती है। ऊपर पाइप डालने से छज्जा झुकने व सीलन का खतरा होता है।',
    },
    safeAlt: {
      en: 'Zero floor pipes in PX/SX/S5L or stair waist. Light rear walkways from +20′ overhang soffit (RF-L1–L4); run RDP-2 down SW corner.',
      hi: 'पीछे के 4′ छज्जों व सीढ़ी में कोई पाइप नहीं। रोशनी +20′ छज्जे से (RF-L1–L4) और बारिश पाइप SW कोने से निकालें।',
    },
    tourId: 's4-gallery',
  },
];

// Scale helpers for true-to-grid SVG blueprint (X: -18..29 ft, Z: -3..37 ft)
// viewBox: 0 0 860 660
const X_MIN = -18;
const Z_MIN = -3.2;
const SX = 16.6;
const SZ = 14.8;
const sx = (x: number) => 42 + (x - X_MIN) * SX;
const sz = (z: number) => 46 + (z - Z_MIN) * SZ;
const sw = (ft: number) => ft * SX;
const sh = (ft: number) => ft * SZ;

export function SlabPipeCastingPlan({
  lang,
  onJumpToStage,
}: {
  lang: Lang;
  onJumpToStage: (modId: EmbeddedModuleId, tourId?: string) => void;
}) {
  const [pour, setPour] = useState<PourView>('pour1');
  const [showConduits, setShowConduits] = useState(true);
  const [showPlumbing, setShowPlumbing] = useState(true);
  const [showRebarDir, setShowRebarDir] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('B2');

  const selected = useMemo(
    () => NO_GO_BEAMS.find((b) => b.id === selectedId) ?? NO_GO_BEAMS[1],
    [selectedId]
  );

  const pick = (id: string) => setSelectedId(id);

  return (
    <div className="space-y-5">
      {/* Direct Answer Summary Banner */}
      <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 sm:p-5 flex items-start gap-3">
        <Info className="h-5 w-5 text-[#1D4ED8] shrink-0 mt-0.5" />
        <div className="text-[13px] leading-relaxed text-[#1E3A8A] space-y-1">
          <div className="font-semibold text-[#1E40AF]">
            {lang === 'en'
              ? 'Slab-Casting Rule: Electrical Conduits Go INSIDE the 5″ Slab Core · Water & Rain Pipes Stay OUTSIDE'
              : 'ढलाई का मुख्य नियम: बिजली पाइप 5″ स्लैब के बीच डालें · पानी व बारिश के पाइप बाहर रखें'}
          </div>
          <p>
            {lang === 'en'
              ? 'Never cast plumbing, supply, waste, or rain-down pipes inside any 5″ RCC slab or beam. Only 20 mm FRLS electrical conduits (max 25 mm single run), kitchen S2 shallow profile grooves, vertical wall sleeves in S3b (for MDB & Solar), and the porch corner scupper cutout go in before pouring. Tap any red beam below to check why it is No-Go.'
              : '5″ स्लैब या बीम के अंदर कभी भी पानी, नाली या बारिश का पाइप न डालें। ढलाई से पहले केवल 20 mm FRLS बिजली पाइप, किचन S2 के हल्के प्रोफ़ाइल खांचे, S3b में वर्टिकल स्लीव (MDB व सोलर) और बरामदे के SW कोने पर पानी निकास (scupper) रखा जाता है। किसी भी लाल बीम पर क्लिक कर कारण देखें।'}
          </p>
          <p className="text-[12px] text-[#1E40AF]/90 border-t border-[#BFDBFE] pt-1.5 mt-1.5">
            {lang === 'en'
              ? '26 Dec As-Built Note: S3 is poured as ONE single slab (13′ wide, 229.1 sq ft), B5-S is 9″×16″ (top +8′0″), B5-KB is 9½″ deep, B5-SB was cast earlier, and both the kitchen-south walkway piece and stair landing sit at +8′0″.'
              : '26 दिसम्बर साइट अपडेट: S3 एक ही स्लैब (13′ चौड़ा, 229.1 sq ft) है, B5-S 9″×16″ (+8′0″ टॉप), B5-KB 9½″ गहरा, B5-SB पहले ही ढल चुका है, तथा किचन-दक्षिण वॉकवे व सीढ़ी लैंडिंग दोनों +8′0″ पर हैं।'}
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="rounded-xl border border-[#E2E6EC] bg-white p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-[#E2E6EC] bg-[#FAFBFD] p-1">
          <button
            type="button"
            onClick={() => setPour('pour1')}
            className={`h-8 rounded-md px-3 text-[12.5px] font-medium transition-colors cursor-pointer ${
              pour === 'pour1' ? 'bg-[#1D4ED8] text-white' : 'text-[#4B5563] hover:text-[#141619]'
            }`}
          >
            {lang === 'en' ? 'Pour 1: S1–S4 (+7′5″ / +8′0″)' : 'पोर 1: S1–S4 (+7′5″ / +8′0″)'}
          </button>
          <button
            type="button"
            onClick={() => setPour('pour2')}
            className={`h-8 rounded-md px-3 text-[12.5px] font-medium transition-colors cursor-pointer ${
              pour === 'pour2' ? 'bg-[#0D9488] text-white' : 'text-[#4B5563] hover:text-[#141619]'
            }`}
          >
            {lang === 'en' ? 'Pour 2: Bedroom S5 (+11′0″)' : 'पोर 2: बेडरूम S5 (+11′0″)'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <button
            type="button"
            onClick={() => setShowConduits((v) => !v)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 font-medium cursor-pointer ${
              showConduits ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-[#E2E6EC] text-[#6B7280]'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            {lang === 'en' ? 'Electrical & Sleeves' : 'बिजली पाइप व स्लीव'}
          </button>
          <button
            type="button"
            onClick={() => setShowPlumbing((v) => !v)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 font-medium cursor-pointer ${
              showPlumbing ? 'border-[#0284C7] bg-[#F0F9FF] text-[#0369A1]' : 'border-[#E2E6EC] text-[#6B7280]'
            }`}
          >
            <Droplets className="h-3.5 w-3.5" />
            {lang === 'en' ? 'Water / Rain Edges' : 'पानी व बारिश निकास'}
          </button>
          <button
            type="button"
            onClick={() => setShowRebarDir((v) => !v)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 font-medium cursor-pointer ${
              showRebarDir ? 'border-[#2E7D5B] bg-[#ECFDF5] text-[#047857]' : 'border-[#E2E6EC] text-[#6B7280]'
            }`}
          >
            {lang === 'en' ? '10 mm Main Dir' : '10 mm मेन दिशा'}
          </button>
        </div>
      </div>

      {/* Main Blueprint Grid + Selected No-Go Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 rounded-xl border border-[#E2E6EC] bg-white p-3 sm:p-4 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
            <h3 className="font-display text-[15.5px] font-semibold text-[#141619]">
              {pour === 'pour1'
                ? lang === 'en'
                  ? 'Top View — Pour 1 Slab Pipes, Sleeves & No-Go Beams'
                  : 'ऊपरी नक्शा — पोर 1 स्लैब पाइप, स्लीव व निषिद्ध (No-Go) बीम'
                : lang === 'en'
                  ? 'Top View — Pour 2 Bedroom Roof (S5) Pipes & B6 No-Go Ring'
                  : 'ऊपरी नक्शा — पोर 2 बेडरूम छत (S5) पाइप व B6 निषिद्ध रिंग'}
            </h3>
            <span className="font-mono text-[11px] text-[#6B7280]">
              {lang === 'en' ? 'Scale grid in ft · North ↑' : 'फुट ग्रिड · उत्तर ↑'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 860 676"
              className="w-full min-w-[640px] h-auto rounded-lg border border-[#ECEFF4] bg-[#FAF9F6]"
              role="img"
              aria-label="Balpur House slab casting pipe layout and no-go beams plan"
            >
              <defs>
                <pattern id="nogoHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="8" height="8" fill="#FEE2E2" />
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#DC2626" strokeWidth="2" strokeOpacity="0.55" />
                </pattern>
                <pattern id="holdHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                  <rect width="8" height="8" fill="#FEF3C7" />
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#D97706" strokeWidth="2" strokeOpacity="0.55" />
                </pattern>
                <pattern id="cantHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="6" height="6" fill="#FFEDD5" />
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#EA580C" strokeWidth="1.2" strokeOpacity="0.45" />
                </pattern>
                <marker id="arrGreen" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#2E7D5B" />
                </marker>
                <marker id="arrGreenRev" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M6,0 L0,3 L6,6 Z" fill="#2E7D5B" />
                </marker>
              </defs>

              {/* Compass */}
              <g transform="translate(822, 34)">
                <circle r="18" fill="#FFFFFF" stroke="#CBD5E1" />
                <polygon points="0,-13 4,0 0,-3 -4,0" fill="#DC2626" />
                <polygon points="0,13 4,0 0,3 -4,0" fill="#94A3B8" />
                <text y="-20" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#141619" fontFamily="JetBrains Mono, monospace">N</text>
              </g>

              {/* Faint grid lines */}
              <g stroke="#E5E7EB" strokeWidth="0.8">
                {[-16, 0, 12, 17, 25].map((x) => (
                  <line key={`gx-${x}`} x1={sx(x)} y1={sz(-1.5)} x2={sx(x)} y2={sz(35.2)} />
                ))}
                {[0, 8, 15, 30, 34].map((z) => (
                  <line key={`gz-${z}`} x1={sx(-17)} y1={sz(z)} x2={sx(27)} y2={sz(z)} />
                ))}
              </g>
              {/* Axis labels */}
              <g fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#6B7280" textAnchor="middle">
                <text x={sx(-16)} y={sz(-2.1)}>P-line</text>
                <text x={sx(0)} y={sz(-2.1)}>E0</text>
                <text x={sx(12)} y={sz(-2.1)}>E12</text>
                <text x={sx(17)} y={sz(-2.1)}>E17</text>
                <text x={sx(25)} y={sz(-2.1)}>E25</text>
              </g>
              <g fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#6B7280" textAnchor="end">
                <text x={sx(-17.1)} y={sz(0) + 3}>S0</text>
                <text x={sx(-17.1)} y={sz(8) + 3}>S8</text>
                <text x={sx(-17.1)} y={sz(15) + 3}>S15</text>
                <text x={sx(-17.1)} y={sz(30) + 3}>S30</text>
              </g>

              {pour === 'pour1' ? (
                <>
                  {/* Slab Footprints */}
                  <rect x={sx(-16)} y={sz(0)} width={sw(16)} height={sh(15)} fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
                  <rect x={sx(-16)} y={sz(15)} width={sw(16)} height={sh(15)} fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
                  <text x={sx(-8)} y={sz(2.2)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">S1a Porch (+8′0″)</text>
                  <text x={sx(-8)} y={sz(17.2)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">S1b Porch (+8′0″)</text>

                  {/* Entrance Open Void (+20') */}
                  <rect x={sx(0)} y={sz(0)} width={sw(12)} height={sh(12)} fill="#FFFFFF" stroke="#CBD5E1" strokeDasharray="4 3" />
                  <text x={sx(6)} y={sz(5.6)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">OPEN TO +20′0″</text>
                  <text x={sx(6)} y={sz(7.1)} textAnchor="middle" fontSize="8" fill="#94A3B8">(No Pour 1 slab here)</text>

                  {/* S4 Cantilever Gallery */}
                  <rect
                    x={sx(0)} y={sz(12)} width={sw(12)} height={sh(2.65)}
                    fill="url(#cantHatch)" stroke="#EA580C" strokeWidth="1.2"
                    className="cursor-pointer" onClick={() => pick('CANT')}
                  />
                  <text x={sx(6)} y={sz(13.6)} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#9A3412" className="pointer-events-none">S4 Gallery (Cantilever)</text>

                  {/* S3a / S3b / S3c */}
                  <rect x={sx(12)} y={sz(0)} width={sw(5)} height={sh(15)} fill="#EFF6FF" stroke="#93C5FD" />
                  <rect x={sx(17)} y={sz(0)} width={sw(8)} height={sh(8)} fill="#ECFDF5" stroke="#6EE7B7" />
                  <rect x={sx(17)} y={sz(8)} width={sw(8)} height={sh(7)} fill="#FFFBEB" stroke="#FCD34D" />
                  <text x={sx(14.5)} y={sz(2.0)} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E40AF">S3a (+7′5″)</text>
                  <text x={sx(21)} y={sz(2.0)} textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">S3b Store</text>
                  <text x={sx(21)} y={sz(9.3)} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">S3c Passage</text>

                  {/* S2 Kitchen + Internal Stair */}
                  <rect x={sx(3.5)} y={sz(15)} width={sw(8.5)} height={sh(15)} fill="#F0FDF4" stroke="#86EFAC" />
                  <text x={sx(7.8)} y={sz(17.1)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">S2 Kitchen (+7′5″)</text>
                  <rect x={sx(0)} y={sz(15.5)} width={sw(3.5)} height={sh(14.5)} fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
                  <text x={sx(1.75)} y={sz(22.5)} textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#334155" transform={`rotate(-90 ${sx(1.75)} ${sz(22.5)})`}>Internal Stair + Landing</text>

                  {/* Rear 4' Cantilevers PX & SX */}
                  <rect
                    x={sx(-16)} y={sz(30.4)} width={sw(16)} height={sh(4)}
                    fill="url(#cantHatch)" stroke="#EA580C" strokeWidth="1.2"
                    className="cursor-pointer" onClick={() => pick('CANT')}
                  />
                  <rect
                    x={sx(0)} y={sz(30.4)} width={sw(7.4)} height={sh(4)}
                    fill="url(#cantHatch)" stroke="#EA580C" strokeWidth="1.2"
                    className="cursor-pointer" onClick={() => pick('CANT')}
                  />
                  <text x={sx(-8)} y={sz(32.7)} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#9A3412" className="pointer-events-none">PX 4′ Cantilever (NO floor pipe)</text>
                  <text x={sx(3.7)} y={sz(32.7)} textAnchor="middle" fontSize="8" fontWeight="700" fill="#9A3412" className="pointer-events-none">SX (NO pipe)</text>

                  {/* Bedroom zone (Pour 2 dim placeholder) */}
                  <rect x={sx(12)} y={sz(15)} width={sw(13)} height={sh(15)} fill="#F3F4F6" stroke="#CBD5E1" strokeDasharray="4 3" />
                  <text x={sx(18.5)} y={sz(22.2)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#9CA3AF">Bedroom S5 (+11′0″)</text>
                  <text x={sx(18.5)} y={sz(23.8)} textAnchor="middle" fontSize="8.5" fill="#9CA3AF">Switch to Pour 2 tab ↑</text>

                  {/* SUG-C 3x3 ft outer corner meshes */}
                  <rect
                    x={sx(-15.8)} y={sz(0.2)} width={sw(3)} height={sh(3)}
                    fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.2" strokeDasharray="3 2"
                    className="cursor-pointer" onClick={() => pick('CORNERS')}
                  />
                  <rect
                    x={sx(-15.8)} y={sz(26.8)} width={sw(3)} height={sh(3)}
                    fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.2" strokeDasharray="3 2"
                    className="cursor-pointer" onClick={() => pick('CORNERS')}
                  />
                  <text x={sx(-14.3)} y={sz(1.9)} textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#BE185D" className="pointer-events-none">SUG-C</text>
                  <text x={sx(-14.3)} y={sz(28.5)} textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#BE185D" className="pointer-events-none">SUG-C</text>

                  {/* 10 mm Main Rebar Direction Arrows */}
                  {showRebarDir && (
                    <g opacity="0.62" className="pointer-events-none">
                      {/* S1a & S1b N-S */}
                      <line x1={sx(-13.8)} y1={sz(5.2)} x2={sx(-13.8)} y2={sz(10.5)} stroke="#2E7D5B" strokeWidth="1.8" markerStart="url(#arrGreenRev)" markerEnd="url(#arrGreen)" />
                      <line x1={sx(-13.8)} y1={sz(19.5)} x2={sx(-13.8)} y2={sz(24.8)} stroke="#2E7D5B" strokeWidth="1.8" markerStart="url(#arrGreenRev)" markerEnd="url(#arrGreen)" />
                      {/* S2 E-W */}
                      <line x1={sx(4.8)} y1={sz(28.2)} x2={sx(10.8)} y2={sz(28.2)} stroke="#2E7D5B" strokeWidth="1.8" markerStart="url(#arrGreenRev)" markerEnd="url(#arrGreen)" />
                      {/* S3a & S3b E-W */}
                      <line x1={sx(12.8)} y1={sz(7.5)} x2={sx(16.2)} y2={sz(7.5)} stroke="#2E7D5B" strokeWidth="1.6" markerStart="url(#arrGreenRev)" markerEnd="url(#arrGreen)" />
                      <line x1={sx(18.5)} y1={sz(6.4)} x2={sx(23.5)} y2={sz(6.4)} stroke="#2E7D5B" strokeWidth="1.6" markerStart="url(#arrGreenRev)" markerEnd="url(#arrGreen)" />
                      {/* S3c ROTATED N-S */}
                      <line x1={sx(18.6)} y1={sz(9.6)} x2={sx(18.6)} y2={sz(13.8)} stroke="#B45309" strokeWidth="2.2" markerStart="url(#arrGreenRev)" markerEnd="url(#arrGreen)" />
                      <text x={sx(19.2)} y={sz(13.8)} fontSize="6.6" fontWeight="800" fill="#92400E">10mm N–S!</text>
                    </g>
                  )}

                  {/* RED NO-GO BEAMS */}
                  <g className="cursor-pointer">
                    {/* B1 */}
                    <rect
                      x={sx(-16.45)} y={sz(-0.3)} width={sw(0.9)} height={sh(30.6)}
                      fill="url(#nogoHatch)" stroke={selectedId === 'B1' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B1' ? '2.8' : '1.4'}
                      onClick={() => pick('B1')}
                    />
                    <text x={sx(-16.9)} y={sz(15)} fontSize="9" fontWeight="800" fill="#991B1B" textAnchor="middle" transform={`rotate(-90 ${sx(-16.9)} ${sz(15)})`}>B1 NO-GO (9×16″)</text>

                    {/* B2 x3 */}
                    {[0, 15, 30].map((zVal) => (
                      <rect
                        key={`b2-${zVal}`}
                        x={sx(-16.0)} y={sz(zVal - 0.42)} width={sw(15.6)} height={sh(0.84)}
                        fill="url(#nogoHatch)" stroke={selectedId === 'B2' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B2' ? '2.8' : '1.4'}
                        onClick={() => pick('B2')}
                      />
                    ))}
                    <text x={sx(-8)} y={sz(15.32)} fontSize="8.5" fontWeight="800" fill="#991B1B" textAnchor="middle" className="pointer-events-none">B2 NO-GO (Don’t cross!)</text>

                    {/* B3 */}
                    <rect
                      x={sx(0)} y={sz(14.55)} width={sw(11.6)} height={sh(0.9)}
                      fill="url(#nogoHatch)" stroke={selectedId === 'B3' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B3' ? '2.8' : '1.4'}
                      onClick={() => pick('B3')}
                    />
                    <text x={sx(6)} y={sz(15.3)} fontSize="8.2" fontWeight="800" fill="#991B1B" textAnchor="middle" className="pointer-events-none">B3 NO-GO</text>

                    {/* B4 */}
                    <rect
                      x={sx(11.58)} y={sz(0)} width={sw(0.84)} height={sh(14.6)}
                      fill="url(#nogoHatch)" stroke={selectedId === 'B4' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B4' ? '2.8' : '1.4'}
                      onClick={() => pick('B4')}
                    />
                    <text x={sx(11.1)} y={sz(7.5)} fontSize="8" fontWeight="800" fill="#991B1B" textAnchor="middle" transform={`rotate(-90 ${sx(11.1)} ${sz(7.5)})`}>B4 NO-GO</text>

                    {/* T1 */}
                    <rect
                      x={sx(3.12)} y={sz(15.4)} width={sw(0.76)} height={sh(14.6)}
                      fill="url(#nogoHatch)" stroke={selectedId === 'T1' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'T1' ? '2.8' : '1.4'}
                      onClick={() => pick('T1')}
                    />
                    <text x={sx(4.45)} y={sz(22.5)} fontSize="7.4" fontWeight="800" fill="#991B1B" textAnchor="middle" transform={`rotate(-90 ${sx(4.45)} ${sz(22.5)})`}>T1 NO-GO</text>

                    {/* B5 Bands (E0, S0, E25, S8, S15, S30) */}
                    <rect x={sx(-0.45)} y={sz(0)} width={sw(0.9)} height={sh(30.2)} fill="url(#nogoHatch)" stroke={selectedId === 'B5' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B5' ? '2.5' : '1.1'} onClick={() => pick('B5')} />
                    <rect x={sx(12)} y={sz(-0.45)} width={sw(13.4)} height={sh(0.85)} fill="url(#nogoHatch)" stroke={selectedId === 'B5' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B5' ? '2.5' : '1.1'} onClick={() => pick('B5')} />
                    <rect x={sx(24.6)} y={sz(0)} width={sw(0.85)} height={sh(15.2)} fill="url(#nogoHatch)" stroke={selectedId === 'B5' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B5' ? '2.5' : '1.1'} onClick={() => pick('B5')} />
                    <rect x={sx(17.4)} y={sz(7.65)} width={sw(7.2)} height={sh(0.75)} fill="url(#nogoHatch)" stroke={selectedId === 'B5' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B5' ? '2.5' : '1.1'} onClick={() => pick('B5')} />
                    <rect x={sx(12.4)} y={sz(14.65)} width={sw(12.4)} height={sh(0.75)} fill="url(#nogoHatch)" stroke={selectedId === 'B5' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B5' ? '2.5' : '1.1'} onClick={() => pick('B5')} />
                    <rect x={sx(0)} y={sz(29.65)} width={sw(12)} height={sh(0.75)} fill="url(#nogoHatch)" stroke={selectedId === 'B5' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B5' ? '2.5' : '1.1'} onClick={() => pick('B5')} />

                    {/* E17 HOLD */}
                    <rect
                      x={sx(16.6)} y={sz(0.4)} width={sw(0.8)} height={sh(14.2)}
                      fill="url(#holdHatch)" stroke={selectedId === 'E17' ? '#78350F' : '#D97706'} strokeWidth={selectedId === 'E17' ? '2.8' : '1.4'}
                      onClick={() => pick('E17')}
                    />
                    <text x={sx(17.0)} y={sz(7.5)} fontSize="7.4" fontWeight="800" fill="#78350F" textAnchor="middle" transform={`rotate(-90 ${sx(17.0)} ${sz(7.5)})`}>E17 HOLD</text>

                    {/* C1 Column & Porch Pillars */}
                    <rect x={sx(11.35)} y={sz(14.35)} width={sw(1.3)} height={sh(1.3)} fill="#7F1D1D" stroke="#FFFFFF" strokeWidth="1.2" onClick={() => pick('C1')} />
                    <text x={sx(12)} y={sz(15.25)} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#FFFFFF" className="pointer-events-none">C1</text>
                    {[0, 15, 30].map((pz, i) => (
                      <g key={`pil-${pz}`} onClick={() => pick('C1')}>
                        <rect x={sx(-16.5)} y={sz(pz - 0.55)} width={sw(1.0)} height={sh(1.1)} fill="#7F1D1D" stroke="#FFFFFF" strokeWidth="1" />
                        <text x={sx(-16.0)} y={sz(pz + 0.25)} textAnchor="middle" fontSize="6" fontWeight="800" fill="#FFFFFF" className="pointer-events-none">{`P${3 - i}`}</text>
                      </g>
                    ))}
                  </g>

                  {/* ELECTRICAL CONDUITS & SLEEVES (Pour 1) */}
                  {showConduits && (
                    <g>
                      {/* S1a loop (PC-L1–L4 + PC-F1) — separate from S1b! */}
                      <polyline
                        points={`${sx(-0.5)},${sz(7.5)} ${sx(-4.5)},${sz(7.5)} ${sx(-4.5)},${sz(4)} ${sx(-12)},${sz(4)} ${sx(-12)},${sz(11)} ${sx(-4.5)},${sz(11)} ${sx(-4.5)},${sz(7.5)} ${sx(-8.25)},${sz(7.5)}`}
                        fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                      />
                      {/* S1b loop (PC-L5–L8 + PC-F2) — separate, NEVER crosses B2! */}
                      <polyline
                        points={`${sx(-0.5)},${sz(22.5)} ${sx(-4.5)},${sz(22.5)} ${sx(-4.5)},${sz(19)} ${sx(-12)},${sz(19)} ${sx(-12)},${sz(26)} ${sx(-4.5)},${sz(26)} ${sx(-4.5)},${sz(22.5)} ${sx(-8.25)},${sz(22.5)}`}
                        fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                      />
                      {[[-12, 4], [-4.5, 4], [-12, 11], [-4.5, 11], [-12, 19], [-4.5, 19], [-12, 26], [-4.5, 26]].map(([cx, cz], i) => (
                        <circle key={`pc-${i}`} cx={sx(cx)} cy={sz(cz)} r="4.8" fill="#2563EB" stroke="#fff" strokeWidth="1.2" />
                      ))}
                      {/* Fans PC-F1/F2 */}
                      <circle cx={sx(-8.25)} cy={sz(7.5)} r="6.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
                      <text x={sx(-8.25)} y={sz(7.5) + 2.8} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#1D4ED8">F1</text>
                      <circle cx={sx(-8.25)} cy={sz(22.5)} r="6.2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
                      <text x={sx(-8.25)} y={sz(22.5) + 2.8} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#1D4ED8">F2</text>

                      {/* S4 EN-L5 */}
                      <circle cx={sx(6)} cy={sz(13.3)} r="4.6" fill="#2563EB" stroke="#fff" strokeWidth="1.2" />
                      <text x={sx(7.1)} y={sz(13.5)} fontSize="6.5" fontWeight="800" fill="#1E40AF">EN-L5</text>

                      {/* S3a EN-L3/L4 (>= 1.5' east of B4) */}
                      <polyline points={`${sx(14.5)},${sz(4.5)} ${sx(14.5)},${sz(11.0)}`} fill="none" stroke="#2563EB" strokeWidth="2.2" />
                      <circle cx={sx(14.5)} cy={sz(4.5)} r="4.6" fill="#2563EB" stroke="#fff" strokeWidth="1.2" />
                      <circle cx={sx(14.5)} cy={sz(11.0)} r="4.6" fill="#2563EB" stroke="#fff" strokeWidth="1.2" />
                      <text x={sx(14.5)} y={sz(3.6)} textAnchor="middle" fontSize="6.6" fontWeight="800" fill="#1E40AF">EN-L3/4</text>

                      {/* S3b ST-L1 + S0 Vertical Sleeves (MDB & 32-40mm Solar) */}
                      <polyline points={`${sx(20.7)},${sz(0.9)} ${sx(20.7)},${sz(4.2)}`} fill="none" stroke="#7C3AED" strokeWidth="2.2" strokeDasharray="3 2" />
                      <rect x={sx(19.0)} y={sz(0.55)} width={sw(1.1)} height={sh(0.9)} rx="2" fill="#7C3AED" stroke="#fff" strokeWidth="1" />
                      <rect x={sx(20.3)} y={sz(0.55)} width={sw(1.1)} height={sh(0.9)} rx="2" fill="#7C3AED" stroke="#fff" strokeWidth="1" />
                      <text x={sx(20.3)} y={sz(2.85)} textAnchor="middle" fontSize="6.6" fontWeight="800" fill="#5B21B6">MDB+Solar</text>
                      <text x={sx(20.3)} y={sz(3.65)} textAnchor="middle" fontSize="6" fill="#6D28D9">Sleeves (32–40mm)</text>
                      <circle cx={sx(21.0)} cy={sz(5.1)} r="4.5" fill="#2563EB" stroke="#fff" strokeWidth="1.2" />
                      <text x={sx(22.2)} y={sz(5.3)} fontSize="6.5" fontWeight="800" fill="#1E40AF">ST-L1</text>

                      {/* S3c PS-L1/L2 running N-S parallel to rotated 10 mm steel */}
                      <polyline points={`${sx(20.8)},${sz(8.8)} ${sx(20.8)},${sz(10.5)} ${sx(23.0)},${sz(10.5)} ${sx(23.0)},${sz(12.5)}`} fill="none" stroke="#2563EB" strokeWidth="2.2" />
                      <circle cx={sx(20.8)} cy={sz(10.5)} r="4.5" fill="#2563EB" stroke="#fff" strokeWidth="1.2" />
                      <circle cx={sx(23.0)} cy={sz(12.5)} r="4.5" fill="#2563EB" stroke="#fff" strokeWidth="1.2" />
                      <text x={sx(22.0)} y={sz(10.2)} fontSize="6.4" fontWeight="800" fill="#1E40AF">PS-L1/2</text>

                      {/* S2 Kitchen 18mm Cast-in Profile Grooves + 4 COB + 2 Projectors (NO fan!) */}
                      <rect x={sx(4.8)} y={sz(18.0)} width={sw(6.0)} height={sh(9.0)} fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="5 2" />
                      <rect x={sx(5.6)} y={sz(19.0)} width={sw(4.4)} height={sh(7.0)} fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
                      <circle cx={sx(10.95)} cy={sz(21.8)} r="3.5" fill="#F59E0B" stroke="#fff" strokeWidth="0.9" />
                      <circle cx={sx(10.95)} cy={sz(23.2)} r="3.5" fill="#F59E0B" stroke="#fff" strokeWidth="0.9" />
                      <text x={sx(7.8)} y={sz(22.3)} textAnchor="middle" fontSize="7" fontWeight="800" fill="#1E40AF">18mm Profile</text>
                      <text x={sx(7.8)} y={sz(23.4)} textAnchor="middle" fontSize="6.3" fill="#1E40AF">+ 4 COB · 2 Proj</text>
                      <text x={sx(7.8)} y={sz(24.5)} textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#B91C1C">(NO FAN)</text>
                    </g>
                  )}

                  {/* WATER / RAIN PIPES (Strictly OUTSIDE slabs!) */}
                  {showPlumbing && (
                    <g>
                      {/* Porch SW scupper cutout */}
                      <circle cx={sx(-1.1)} cy={sz(30.9)} r="5.5" fill="#0EA5E9" stroke="#fff" strokeWidth="1.4" />
                      <text x={sx(-1.1)} y={sz(35.3)} textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#0369A1">Scupper (110mm)</text>
                      <line x1={sx(-1.1)} y1={sz(31.5)} x2={sx(-1.1)} y2={sz(34.6)} stroke="#0EA5E9" strokeWidth="1.8" strokeDasharray="3 2" />

                      {/* Exterior RDP-1 & E25 pump riser pier */}
                      <circle cx={sx(26.15)} cy={sz(14.6)} r="5.5" fill="#0EA5E9" stroke="#fff" strokeWidth="1.4" />
                      <text x={sx(26.3)} y={sz(13.2)} fontSize="6.8" fontWeight="800" fill="#0369A1" textAnchor="middle">RDP-1 /</text>
                      <text x={sx(26.3)} y={sz(16.6)} fontSize="6.4" fontWeight="800" fill="#BE185D" textAnchor="middle">Pump Riser</text>
                      <text x={sx(26.3)} y={sz(17.7)} fontSize="5.8" fill="#4B5563" textAnchor="middle">(OUTSIDE wall)</text>

                      {/* Borewell W0 exterior riser */}
                      <circle cx={sx(-0.95)} cy={sz(1.0)} r="5" fill="#EC4899" stroke="#fff" strokeWidth="1.2" />
                      <text x={sx(-1.3)} y={sz(-0.7)} fontSize="6.6" fontWeight="800" fill="#9D174D" textAnchor="end">BW Riser (W0 ext.)</text>

                      {/* RDP-2 SW exterior corner */}
                      <circle cx={sx(1.2)} cy={sz(31.2)} r="5" fill="#0EA5E9" stroke="#fff" strokeWidth="1.2" />
                      <text x={sx(4.5)} y={sz(35.3)} textAnchor="middle" fontSize="6.6" fontWeight="800" fill="#0369A1">RDP-2 ext. corner</text>
                    </g>
                  )}
                </>
              ) : (
                <>
                  {/* POUR 2: BEDROOM ROOF S5 (+11'0") + S5L LANDING */}
                  <rect x={sx(-16)} y={sz(0)} width={sw(28)} height={sh(30)} fill="#F3F4F6" stroke="#CBD5E1" strokeDasharray="3 3" />
                  <text x={sx(-2)} y={sz(15)} textAnchor="middle" fontSize="11" fontWeight="600" fill="#9CA3AF">Already poured in Pour 1</text>

                  {/* Bedroom S5 (+11'0") */}
                  <rect x={sx(12)} y={sz(15)} width={sw(13)} height={sh(15)} fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
                  <text x={sx(18.5)} y={sz(16.7)} textAnchor="middle" fontSize="10" fontWeight="800" fill="#115E59">S5 Bedroom Roof (+11′0″ · Pour 2)</text>

                  {/* S5L Cantilever Landing */}
                  <rect
                    x={sx(12)} y={sz(30.4)} width={sw(4.5)} height={sh(4)}
                    fill="url(#cantHatch)" stroke="#EA580C" strokeWidth="1.2"
                    className="cursor-pointer" onClick={() => pick('CANT')}
                  />
                  <text x={sx(14.25)} y={sz(32.7)} textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#9A3412" className="pointer-events-none">S5L (NO pipe)</text>

                  {/* Outside roof stair */}
                  <rect
                    x={sx(7.4)} y={sz(30.5)} width={sw(4.6)} height={sh(3.9)}
                    fill="#E2E8F0" stroke="#64748B" strokeDasharray="3 2"
                    className="cursor-pointer" onClick={() => pick('CANT')}
                  />
                  <text x={sx(9.7)} y={sz(32.7)} textAnchor="middle" fontSize="7" fontWeight="700" fill="#334155" className="pointer-events-none">Roof Stair</text>

                  {/* SUG-C2 4 corners (3x3 ft) */}
                  {[[12.2, 15.2], [21.8, 15.2], [12.2, 26.8], [21.8, 26.8]].map(([cx, cz], i) => (
                    <g key={`c2-${i}`} onClick={() => pick('CORNERS')} className="cursor-pointer">
                      <rect x={sx(cx)} y={sz(cz)} width={sw(3)} height={sh(3)} fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.2" strokeDasharray="3 2" />
                      <text x={sx(cx + 1.5)} y={sz(cz + 1.8)} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#BE185D" className="pointer-events-none">SUG-C2</text>
                    </g>
                  ))}

                  {/* Main 10 mm E-W direction */}
                  {showRebarDir && (
                    <g opacity="0.65" className="pointer-events-none">
                      <line x1={sx(14.5)} y1={sz(27.5)} x2={sx(22.0)} y2={sz(27.5)} stroke="#2E7D5B" strokeWidth="2" markerStart="url(#arrGreenRev)" markerEnd="url(#arrGreen)" />
                      <text x={sx(18.2)} y={sz(28.5)} textAnchor="middle" fontSize="7" fontWeight="800" fill="#065F46">10 mm main E–W</text>
                    </g>
                  )}

                  {/* B6 Ring Beam NO-GO */}
                  <g className="cursor-pointer" onClick={() => pick('B6')}>
                    <rect x={sx(11.6)} y={sz(14.6)} width={sw(13.8)} height={sh(0.85)} fill="url(#nogoHatch)" stroke={selectedId === 'B6' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B6' ? '2.8' : '1.4'} />
                    <rect x={sx(11.6)} y={sz(29.55)} width={sw(13.8)} height={sh(0.85)} fill="url(#nogoHatch)" stroke={selectedId === 'B6' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B6' ? '2.8' : '1.4'} />
                    <rect x={sx(11.6)} y={sz(14.6)} width={sw(0.85)} height={sh(15.8)} fill="url(#nogoHatch)" stroke={selectedId === 'B6' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B6' ? '2.8' : '1.4'} />
                    <rect x={sx(24.55)} y={sz(14.6)} width={sw(0.85)} height={sh(15.8)} fill="url(#nogoHatch)" stroke={selectedId === 'B6' ? '#7F1D1D' : '#DC2626'} strokeWidth={selectedId === 'B6' ? '2.8' : '1.4'} />
                    <text x={sx(18.5)} y={sz(14.1)} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#991B1B">B6 NO-GO RING (9×12″, +10′0″→+11′0″)</text>
                  </g>

                  {/* Conduits: Centered Fan + 4-corner # crisscross (clear of east wardrobe & SUG-C2) */}
                  {showConduits && (
                    <g>
                      <polyline
                        points={`${sx(12.8)},${sz(20.9)} ${sx(17.88)},${sz(20.9)} ${sx(17.88)},${sz(22.88)}`}
                        fill="none" stroke="#0F766E" strokeWidth="2.4"
                      />
                      <circle cx={sx(17.88)} cy={sz(22.88)} r="6.8" fill="#fff" stroke="#0F766E" strokeWidth="2.2" />
                      <text x={sx(17.88)} y={sz(22.88) + 2.5} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#0F766E">BR-F1</text>

                      {/* 4 # crisscross motifs */}
                      {[[14.8, 17.6], [20.9, 17.6], [14.8, 28.0], [20.9, 28.0]].map(([mx, mz], i) => (
                        <g key={`hash-${i}`} stroke="#2563EB" strokeWidth="1.3">
                          <line x1={sx(mx - 0.8)} y1={sz(mz - 0.35)} x2={sx(mx + 0.8)} y2={sz(mz - 0.35)} />
                          <line x1={sx(mx - 0.8)} y1={sz(mz + 0.35)} x2={sx(mx + 0.8)} y2={sz(mz + 0.35)} />
                          <line x1={sx(mx - 0.35)} y1={sz(mz - 0.8)} x2={sx(mx - 0.35)} y2={sz(mz + 0.8)} />
                          <line x1={sx(mx + 0.35)} y1={sz(mz - 0.8)} x2={sx(mx + 0.35)} y2={sz(mz + 0.8)} />
                        </g>
                      ))}
                      <text x={sx(17.88)} y={sz(25.1)} textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#1E40AF">4-corner # profile feeds</text>
                      <text x={sx(17.88)} y={sz(26.1)} textAnchor="middle" fontSize="6.1" fill="#475569">(12 mm shallow cover zone)</text>

                      {/* AC Sleeve in S30 brick BELOW B6! */}
                      <circle cx={sx(17.8)} cy={sz(30.7)} r="5.5" fill="#D97706" stroke="#fff" strokeWidth="1.4" />
                      <text x={sx(17.8)} y={sz(32.5)} textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#92400E">BR-AC1 Sleeve @ +8′9″</text>
                      <text x={sx(17.8)} y={sz(33.5)} textAnchor="middle" fontSize="6.4" fill="#92400E">(In S30 BRICK — 15″ BELOW B6!)</text>
                    </g>
                  )}

                  {/* Plumbing notes for S5 */}
                  {showPlumbing && (
                    <g>
                      <circle cx={sx(25.7)} cy={sz(30.3)} r="5.2" fill="#0EA5E9" stroke="#fff" strokeWidth="1.4" />
                      <text x={sx(25.4)} y={sz(32.5)} textAnchor="middle" fontSize="7" fontWeight="800" fill="#0369A1">RDP-3 ext. corner</text>
                      <rect x={sx(13.2)} y={sz(19.0)} width={sw(10.6)} height={sh(3.0)} rx="4" fill="#FFFFFF" fillOpacity="0.88" stroke="#99F6E4" />
                      <text x={sx(18.5)} y={sz(20.3)} textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0F766E">Zero water tank on S5 roof</text>
                      <text x={sx(18.5)} y={sz(21.3)} textAnchor="middle" fontSize="6.4" fill="#475569">(OHT shifted to +20′ NE corner)</text>
                    </g>
                  )}
                </>
              )}

              {/* Bottom SVG Legend */}
              <g transform="translate(42, 652)" fontSize="9.2" fill="#374151">
                <rect x="0" y="-9" width="14" height="10" fill="url(#nogoHatch)" stroke="#DC2626" />
                <text x="19" y="0" fontWeight="700">No-Go Beam / Col</text>

                <rect x="135" y="-9" width="14" height="10" fill="url(#holdHatch)" stroke="#D97706" />
                <text x="154" y="0" fontWeight="700">E17 Hold</text>

                <rect x="224" y="-9" width="14" height="10" fill="url(#cantHatch)" stroke="#EA580C" />
                <text x="243" y="0" fontWeight="700">Cantilever (No floor pipe)</text>

                <rect x="396" y="-9" width="14" height="10" fill="#FCE7F3" stroke="#DB2777" strokeDasharray="2 1" />
                <text x="415" y="0" fontWeight="700">SUG-C/C2 Corner</text>

                <circle cx="534" cy="-4" r="4.5" fill="#2563EB" />
                <text x="544" y="0" fontWeight="700">20 mm Conduit / Box</text>

                <circle cx="678" cy="-4" r="4.5" fill="#0EA5E9" />
                <text x="688" y="0" fontWeight="700">Ext. Rain / Scupper</text>
              </g>
            </svg>
          </div>
        </div>

        {/* Right Panel: Selected Beam / Zone Inspector + Depth Cross-Section */}
        <div className="xl:col-span-4 space-y-4">
          {/* Cross-section: Where Pipe Sits Inside a 5" Slab */}
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4 space-y-2.5">
            <h3 className="text-[14px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Depth Check: Inside a 5″ (127 mm) Slab'
                : 'गहराई जांच: 5″ (127 mm) स्लैब के अंदर पाइप कहाँ रखें'}
            </h3>
            <svg
              viewBox="0 0 340 135"
              className="w-full h-auto rounded-lg border border-[#ECEFF4] bg-[#FAFBFD]"
              role="img"
              aria-label="Slab thickness cross section showing safe middle core for 20 mm conduit"
            >
              <rect x="24" y="24" width="292" height="72" fill="#EFEAE0" stroke="#9CA3AF" strokeWidth="1.2" />
              {/* Top rebar & cover */}
              <line x1="24" y1="38" x2="316" y2="38" stroke="#2E7D5B" strokeWidth="2.5" strokeDasharray="5 3" />
              {/* Bottom rebar & cover */}
              <line x1="24" y1="82" x2="316" y2="82" stroke="#2E7D5B" strokeWidth="3" />
              <circle cx="80" cy="76" r="3" fill="#2E86AB" />
              <circle cx="260" cy="76" r="3" fill="#2E86AB" />
              {/* Safe 20mm conduit in middle core */}
              <circle cx="155" cy="58" r="9.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
              <text x="155" y="61" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1E40AF" fontFamily="JetBrains Mono, monospace">20</text>
              {/* BAD stacked pipes */}
              <circle cx="222" cy="50" r="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
              <circle cx="222" cy="67" r="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
              <line x1="211" y1="43" x2="233" y2="75" stroke="#DC2626" strokeWidth="2" />
              {/* Labels */}
              <text x="155" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1D4ED8">✓ 20 mm OK (middle core)</text>
              <text x="228" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#B91C1C">✗ Never stack!</text>
              <text x="170" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#374151" fontFamily="JetBrains Mono, monospace">20 mm cover top &amp; bottom · Max 1 pipe (25 mm straight)</text>
              <text x="170" y="127" textAnchor="middle" fontSize="8" fill="#6B7280">Zero 110 mm / 75 mm / 50 mm water pipes inside slab!</text>
            </svg>
          </div>

          {/* Interactive Selected No-Go Rule Card */}
          <div
            className={`rounded-xl border bg-white p-4 space-y-2.5 ${
              selected.status === 'nogo'
                ? 'border-[#FCA5A5]'
                : selected.status === 'hold'
                  ? 'border-[#F59E0B]'
                  : 'border-[#FDBA74]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {selected.status === 'nogo' ? (
                  <Ban className="h-4.5 w-4.5 text-[#DC2626] shrink-0" />
                ) : (
                  <AlertTriangle className="h-4.5 w-4.5 text-[#D97706] shrink-0" />
                )}
                <div>
                  <div className="text-[14px] font-semibold text-[#141619]">{selected.label}</div>
                  <div className="font-mono text-[11px] text-[#6B7280]">{selected.size}</div>
                </div>
              </div>
              {selected.tourId && (
                <button
                  type="button"
                  onClick={() => onJumpToStage('rebar-xray', selected.tourId)}
                  className="inline-flex h-7.5 items-center gap-1 rounded border border-[#E2E6EC] px-2 text-[11.5px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] shrink-0 cursor-pointer"
                >
                  3D
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              )}
            </div>

            <div className="text-[12px] font-mono text-[#4B5563] bg-[#FAFBFD] rounded px-2.5 py-1.5 border border-[#ECEFF4]">
              {selected.where[lang]}
            </div>
            <p className="text-[12.5px] text-[#7F1D1D] leading-relaxed">
              <strong>{lang === 'en' ? 'Why No-Go:' : 'क्यों मना है:'}</strong> {selected.why[lang]}
            </p>
            <div className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-2.5 text-[12.5px] text-[#14532D] leading-relaxed flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
              <span>
                <strong>{lang === 'en' ? 'Safe route:' : 'सही रास्ता:'}</strong> {selected.safeAlt[lang]}
              </span>
            </div>
          </div>

          {/* Quick Jump to 3D Water & Wiring Views */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onJumpToStage('rebar-xray', 'whole')}
              className="h-9 rounded-lg border border-[#D1D5DB] bg-white px-3 text-[12px] font-medium text-[#141619] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
            >
              {lang === 'en' ? 'Open Rebar X-Ray' : 'सरिया X-ray खोलें'}
            </button>
            <button
              type="button"
              onClick={() => onJumpToStage('house-3d')}
              className="h-9 rounded-lg border border-[#D1D5DB] bg-white px-3 text-[12px] font-medium text-[#141619] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
            >
              {lang === 'en' ? 'Open 3D House' : '3D घर खोलें'}
            </button>
          </div>
        </div>
      </div>

      {/* Complete No-Go Beam Check Table */}
      <div className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
        <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[14.5px] font-semibold text-[#141619]">
            {lang === 'en'
              ? 'Full No-Go Beam & Structural Zone Check (Click Any Row)'
              : 'सभी निषिद्ध (No-Go) बीम व संरचनात्मक ज़ोन जांच (रो पर क्लिक करें)'}
          </h3>
          <span className="font-mono text-[11.5px] text-[#6B7280]">
            {lang === 'en' ? '8 No-Go · 1 Hold · 2 Caution' : '8 निषिद्ध · 1 रोक · 2 सावधानी'}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px] min-w-[780px]">
            <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
              <tr>
                <th className="py-2.5 px-4">{lang === 'en' ? 'Beam / Zone' : 'बीम / ज़ोन'}</th>
                <th className="py-2.5 px-3">{lang === 'en' ? 'Status' : 'स्थिति'}</th>
                <th className="py-2.5 px-3">{lang === 'en' ? 'Location' : 'स्थान'}</th>
                <th className="py-2.5 px-3">{lang === 'en' ? 'Safe Pipe Route' : 'सुरक्षित रास्ता'}</th>
                <th className="py-2.5 px-4 text-right">3D</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF4]">
              {NO_GO_BEAMS.map((item) => {
                const isSel = item.id === selectedId;
                return (
                  <tr
                    key={item.id}
                    onClick={() => pick(item.id)}
                    className={`cursor-pointer transition-colors ${
                      isSel
                        ? 'bg-[#EFF6FF]'
                        : item.status === 'hold'
                          ? 'bg-[#FFFBEB]/60 hover:bg-[#FFFBEB]'
                          : 'hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <td className="py-2.5 px-4 font-semibold text-[#141619] whitespace-nowrap">
                      {item.label}
                      <div className="font-mono text-[10.5px] font-normal text-[#6B7280]">{item.size}</div>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold ${
                          item.status === 'nogo'
                            ? 'bg-[#FEE2E2] text-[#991B1B]'
                            : item.status === 'hold'
                              ? 'bg-[#FEF3C7] text-[#92400E]'
                              : 'bg-[#FFEDD5] text-[#9A3412]'
                        }`}
                      >
                        {item.status === 'nogo'
                          ? lang === 'en' ? 'NO-GO' : 'निषिद्ध'
                          : item.status === 'hold'
                            ? lang === 'en' ? 'HOLD' : 'रोक'
                            : lang === 'en' ? 'CAUTION' : 'सावधानी'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#4B5563] max-w-[210px]">{item.where[lang]}</td>
                    <td className="py-2.5 px-3 text-[#14532D] max-w-[280px]">{item.safeAlt[lang]}</td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap">
                      {item.tourId && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onJumpToStage('rebar-xray', item.tourId);
                          }}
                          className="inline-flex h-7 items-center gap-1 rounded border border-[#E2E6EC] bg-white px-2 text-[11px] font-medium text-[#374151] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                        >
                          {lang === 'en' ? 'View' : 'देखें'}
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
