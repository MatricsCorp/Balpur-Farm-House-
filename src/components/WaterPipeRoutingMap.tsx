import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { Lang } from '../data/projectData';

type MapLevel = 'ground' | 'roof';
type FlowKey = 'rain' | 'recharge' | 'pumps' | 'supply' | 'drip' | 'waste';

interface AuditFix {
  id: string;
  tag: string;
  status: 'fixed' | 'ok';
  title: { en: string; hi: string };
  issue: { en: string; hi: string };
  fix: { en: string; hi: string };
  level: MapLevel;
  pinX: number;
  pinZ: number;
  flows: FlowKey[];
}

const FLOW_META: Record<FlowKey, { color: string; en: string; hi: string }> = {
  rain: { color: '#0EA5E9', en: 'Rainwater', hi: 'वर्षा जल' },
  recharge: { color: '#6366F1', en: 'Recharge', hi: 'रिचार्ज' },
  pumps: { color: '#EC4899', en: 'Pump Risers', hi: 'पंप राइज़र' },
  supply: { color: '#14B8A6', en: 'Clean Supply', hi: 'स्वच्छ सप्लाई' },
  drip: { color: '#22C55E', en: 'Garden Drip', hi: 'गार्डन ड्रिप' },
  waste: { color: '#F97316', en: 'Waste / Septic', hi: 'नाली / सेप्टिक' },
};

const AUDIT_FIXES: AuditFix[] = [
  {
    id: 'fix-rdp2',
    tag: 'RDP-2',
    status: 'fixed',
    title: {
      en: 'Cleared SX 4′ Rear Walkway Slab',
      hi: 'SX 4′ पीछे के छज्जे को छेदने से बचाया',
    },
    issue: {
      en: 'Earlier drop at (1.2, 31.1) pierced straight through the SX 4′ cantilever walkway slab used to reach the outside roof stair.',
      hi: 'पहले वाला पाइप (1.2, 31.1) सीधे SX 4′ कैंटीलीवर छज्जे के आर-पार निकलता था जहाँ से सीढ़ी तक रास्ता जाता है।',
    },
    fix: {
      en: 'Shifted to the outer walkway corner (−1.1, 34.6): drops cleanly past the railing edge, catches the +8′ porch scupper below, and joins the buried S30 rain collector with zero slab holes.',
      hi: 'अब इसे बाहरी रेलिंग किनारे (−1.1, 34.6) पर शिफ्ट किया गया है — छज्जे में बिना छेद किए नीचे बरामदा पानी से मिलकर मुख्य कलेक्टर में जाता है।',
    },
    level: 'ground',
    pinX: -1.1,
    pinZ: 34.6,
    flows: ['rain'],
  },
  {
    id: 'fix-oht-kit',
    tag: 'OHT → Kit',
    status: 'fixed',
    title: {
      en: 'Moved Kitchen Drop Off Stair & PRD Door',
      hi: 'किचन सप्लाई पाइप सीढ़ी व PRD दरवाज़े से हटाया',
    },
    issue: {
      en: 'Previous W0 drop at Z=25.6 sat just 4″ from the internal kitchen stair landing and 1 ft from porch-roof door PRD, clashing with B5 band.',
      hi: 'पहले W0 पर Z=25.6 का पाइप रसोई की सीढ़ी लैंडिंग से 4″ और PRD दरवाज़े से 1 फीट दूर था (B5 बीम से टकराता था)।',
    },
    fix: {
      en: 'Routed along +20′ N/W parapet and dropped down the solid exterior SW corner (−0.95, 30.35), entering under the back kitchen counter directly to the sink mixer & UV purifier.',
      hi: '+20′ पैरापेट से लाकर बाहरी SW ठोस कोने (−0.95, 30.35) से नीचे उतारा और सीधे सिंक काउंटर व UV फ़िल्टर में जोड़ा गया।',
    },
    level: 'roof',
    pinX: -0.95,
    pinZ: 30.35,
    flows: ['supply'],
  },
  {
    id: 'fix-e17',
    tag: 'OHT → Bath',
    status: 'fixed',
    title: {
      en: 'Moved Drop Off Open E17 Terracotta Jali',
      hi: 'पाइप को खुली E17 जाली से हटाकर ठोस कोने पर किया',
    },
    issue: {
      en: 'Earlier drop targeted the E17/S8 junction (17.4, 8.6), but E17 is an open terracotta jali from +1′0″ to +7′0″ — impossible to conceal a pipe there.',
      hi: 'पहले पाइप E17/S8 जोड़ (17.4, 8.6) में उतर रहा था, लेकिन E17 में +1′0″ से +7′0″ तक खुली टेराकोटा जाली है।',
    },
    fix: {
      en: 'Dropped straight down the solid E25/S8 masonry corner (25.0, 8.4) right under the NE OHT — zero jali clash, ~14 ft shorter, feeding Guest Basin west & Outdoor Bath east.',
      hi: 'अब NE टंकी के ठीक नीचे ठोस E25/S8 कोने (25.0, 8.4) से सीधा उतारकर पश्चिम में गेस्ट बेसिन और पूर्व में बाथरूम भेजा गया (~14 ft कम पाइप)।',
    },
    level: 'ground',
    pinX: 25.0,
    pinZ: 8.4,
    flows: ['supply'],
  },
  {
    id: 'fix-depth-rain',
    tag: 'Z=31.8 / 27.2',
    status: 'fixed',
    title: {
      en: 'Greywater Below Clean Rain & 2′ Clear of Tank',
      hi: 'ग्रेवॉटर को साफ बारिश पाइप से नीचे व टंकी से दूर रखा',
    },
    issue: {
      en: 'At (5.75, 31.8), 50 mm greywater crossed shallower than the 110 mm rain collector, and the north detour grazed 0.9 ft from the 20k L tank wall.',
      hi: '(5.75, 31.8) पर ग्रेवॉटर साफ बारिश पाइप के ऊपर आ रहा था और टंकी से सिर्फ 0.9 फीट दूरी पर घूम रहा था।',
    },
    fix: {
      en: 'Rain collector stays shallower (G−0.65); kitchen greywater drops UNDER it at G−1.20 inside a protective sleeve and detours at Z=27.2 (~2 ft clear north of the round tank).',
      hi: 'साफ बारिश पाइप ऊपर (G−0.65) और ग्रेवॉटर नीचे स्लीव सहित (G−1.20) रहेगा तथा टंकी से 2 फीट उत्तर (Z=27.2) से होकर मल्च ट्रेंच में जाएगा।',
    },
    level: 'ground',
    pinX: 6.2,
    pinZ: 33.4,
    flows: ['waste', 'rain'],
  },
  {
    id: 'fix-depth-bath',
    tag: 'Z=8.4 / 9.1',
    status: 'fixed',
    title: {
      en: 'Inverted Clean Supply Above Soap Waste',
      hi: 'स्वच्छ पानी पाइप को साबुन नाली से ऊपर रखा',
    },
    issue: {
      en: 'Clean CPVC to Outdoor Bath sat deeper (G−1.1) than the parallel soap greywater bypass (G−0.9), violating basic sanitary separation.',
      hi: 'बाथरूम का साफ पानी (G−1.1) समानांतर साबुन नाली (G−0.9) से नीचे चल रहा था — लीक होने पर दूषण का खतरा।',
    },
    fix: {
      en: 'Clean 20 mm CPVC now runs shallow at G−0.55 (18″ cover) north along Z=8.2; 50 mm soap bypass runs deeper at G−1.25 along Z=9.2 toward the NE Soak Pit.',
      hi: 'अब साफ 20 mm CPVC ऊपर (G−0.55, Z=8.2) और 50 mm साबुन नाली नीचे (G−1.25, Z=9.2) सोक पिट की ओर जाती है।',
    },
    level: 'ground',
    pinX: 33.5,
    pinZ: 8.6,
    flows: ['supply', 'waste'],
  },
  {
    id: 'ok-east-pier',
    tag: 'E25 Pier',
    status: 'ok',
    title: {
      en: 'Clear East Service Pier (Zero Door / Window Clash)',
      hi: 'साफ पूर्वी सर्विस पिलर (दरवाज़े व खिड़की से दूर)',
    },
    issue: {
      en: 'RDP-1 (110 mm), Round-Tank Pump #2 riser, Old-Tank Pump #3 / V7, and V8 all converge near Passage door DP & Bedroom window WB.',
      hi: 'RDP-1, गोल टंकी पंप #2, पुराना टैंक पंप #3/V7 और V8 सभी पूर्वी दीवार DP दरवाज़े व WB खिड़की के पास से गुजरते हैं।',
    },
    fix: {
      en: 'Verified solid masonry corridor at Z=13.8–14.8 (south of DP jamb Z=12.5, north of S15). Horizontal runs stay at G+0.55 well below WB sill (G+4.7).',
      hi: 'Z=13.8–14.8 पूरी तरह ठोस ईंट पिलर है (DP दरवाज़े के दक्षिण)। क्षैतिज पाइप WB खिड़की के नीचे (G+0.55) साफ निकलते हैं।',
    },
    level: 'ground',
    pinX: 26.2,
    pinZ: 14.3,
    flows: ['rain', 'pumps'],
  },
];

// Plot coordinate projection: X in [-21 .. 56.5], Z in [-5 .. 46]
// viewBox 0 0 960 620
const X0 = -21;
const Z0 = -4.5;
const SC = 11.45;
const px = (x: number) => 34 + (x - X0) * SC;
const pz = (z: number) => 36 + (z - Z0) * SC;
const pw = (ft: number) => ft * SC;
const ph = (ft: number) => ft * SC;

const pts = (arr: [number, number][]) =>
  arr.map(([x, z]) => `${px(x).toFixed(1)},${pz(z).toFixed(1)}`).join(' ');

export function WaterPipeRoutingMap({
  lang,
  onJumpTo3D,
}: {
  lang: Lang;
  onJumpTo3D?: () => void;
}) {
  const [level, setLevel] = useState<MapLevel>('ground');
  const [selectedId, setSelectedId] = useState<string>('fix-rdp2');
  const [flows, setFlows] = useState<Record<FlowKey, boolean>>({
    rain: true,
    recharge: true,
    pumps: true,
    supply: true,
    drip: true,
    waste: true,
  });

  const selected = useMemo(
    () => AUDIT_FIXES.find((f) => f.id === selectedId) ?? AUDIT_FIXES[0],
    [selectedId]
  );

  const toggleFlow = (k: FlowKey) =>
    setFlows((prev) => ({ ...prev, [k]: !prev[k] }));

  const focusFix = (fix: AuditFix) => {
    setSelectedId(fix.id);
    setLevel(fix.level);
    setFlows((prev) => {
      const next = { ...prev };
      fix.flows.forEach((fk) => {
        next[fk] = true;
      });
      return next;
    });
  };

  return (
    <section className="rounded-xl border border-[#E2E6EC] bg-white p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#ECEFF4] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[11.5px] font-mono font-semibold text-[#0284C7]">
            <ShieldCheck className="h-4 w-4" />
            <span>
              {lang === 'en'
                ? 'PRACTICAL ROUTE AUDIT · 5 REAL CLASHES FIXED & SYNCED TO 3D'
                : 'व्यावहारिक पाइप मार्ग जांच · 5 वास्तविक रुकावटें ठीक कर 3D में अपडेट'}
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#141619]">
            {lang === 'en'
              ? 'Full-Plot Practical Water Pipe Map (Zero Door, Window, Stair & Jali Clashes)'
              : 'पूरे प्लॉट का व्यावहारिक पानी पाइप नक्शा (दरवाज़े, सीढ़ी व जाली से पूरी तरह मुक्त)'}
          </h2>
          <p className="mt-0.5 text-[13px] text-[#4B5563]">
            {lang === 'en'
              ? 'Switch between Ground/Buried and +20′ Roof Parapet views, toggle any flow colour, or tap a numbered callout pin to inspect each fix.'
              : 'ज़मीनी/दबे पाइप और +20′ छत पैरापेट व्यू बदलें, किसी भी प्रवाह को चालू/बंद करें या नंबर पिन पर क्लिक कर सुधार देखें।'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex rounded-lg border border-[#E2E6EC] bg-[#F8FAFC] p-1">
            <button
              type="button"
              onClick={() => setLevel('ground')}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-[12px] font-medium cursor-pointer ${
                level === 'ground' ? 'bg-[#141619] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <Droplets className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Ground & Buried' : 'ज़मीनी व दबे पाइप'}
            </button>
            <button
              type="button"
              onClick={() => setLevel('roof')}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-[12px] font-medium cursor-pointer ${
                level === 'roof' ? 'bg-[#141619] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {lang === 'en' ? '+20′ Roof & Drops' : '+20′ छत व ड्रॉप'}
            </button>
          </div>

          {onJumpTo3D && (
            <button
              type="button"
              onClick={onJumpTo3D}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3 text-[12px] font-medium text-[#141619] hover:border-[#0284C7] hover:text-[#0284C7] cursor-pointer"
            >
              {lang === 'en' ? 'See in 3D' : '3D में देखें'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Flow Color Toggles */}
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(FLOW_META) as FlowKey[]).map((fk) => {
          const m = FLOW_META[fk];
          const on = flows[fk];
          return (
            <button
              key={fk}
              type="button"
              onClick={() => toggleFlow(fk)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12px] font-medium transition-opacity cursor-pointer ${
                on
                  ? 'border-[#CBD5E1] bg-white text-[#141619]'
                  : 'border-[#ECEFF4] bg-[#F8FAFC] text-[#9CA3AF] opacity-65'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-[2px] shrink-0"
                style={{ backgroundColor: m.color }}
              />
              {m[lang]}
            </button>
          );
        })}
      </div>

      {/* Map + Inspector Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* True-to-Scale Plot SVG */}
        <div className="xl:col-span-8 rounded-xl border border-[#E2E6EC] bg-[#FAF9F5] p-2.5 sm:p-3 overflow-x-auto">
          <svg
            viewBox="0 0 960 630"
            className="w-full min-w-[680px] h-auto block"
            role="img"
            aria-label="Practical water pipe routing plan around Balpur House and garden"
          >
            <defs>
              <marker id="flowArrowBlue" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#0EA5E9" />
              </marker>
              <marker id="flowArrowTeal" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#14B8A6" />
              </marker>
              <marker id="flowArrowPink" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#EC4899" />
              </marker>
              <marker id="flowArrowOrange" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#F97316" />
              </marker>
              <pattern id="pipeCant" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="6" height="6" fill="#F1F5F9" />
                <line x1="0" y1="0" x2="0" y2="6" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.45" />
              </pattern>
            </defs>

            {/* Compass */}
            <g transform="translate(926, 30)">
              <circle r="15" fill="#fff" stroke="#CBD5E1" />
              <polygon points="0,-10 3.5,0 0,-2.5 -3.5,0" fill="#DC2626" />
              <polygon points="0,10 3.5,0 0,2.5 -3.5,0" fill="#94A3B8" />
              <text y="-17" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#141619" fontFamily="JetBrains Mono, monospace">N</text>
            </g>

            {/* Subtle 10ft scale ticks */}
            <g stroke="#E5E7EB" strokeWidth="0.7">
              {[-16, 0, 12, 25, 40, 55].map((x) => (
                <line key={`gx${x}`} x1={px(x)} y1={pz(-3)} x2={px(x)} y2={pz(44)} />
              ))}
              {[0, 15, 30, 44].map((z) => (
                <line key={`gz${z}`} x1={px(-20)} y1={pz(z)} x2={px(56)} y2={pz(z)} />
              ))}
            </g>
            <g fontSize="7.5" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
              <text x={px(-16)} y={pz(-3.3)} textAnchor="middle">−16′ (P-line)</text>
              <text x={px(0)} y={pz(-3.3)} textAnchor="middle">E0</text>
              <text x={px(12)} y={pz(-3.3)} textAnchor="middle">E12</text>
              <text x={px(25)} y={pz(-3.3)} textAnchor="middle">E25</text>
              <text x={px(40)} y={pz(-3.3)} textAnchor="middle">Garden +15′</text>
              <text x={px(55)} y={pz(-3.3)} textAnchor="middle">East Fence</text>
            </g>

            {/* GARDEN PLOT & STRUCTURES */}
            <rect x={px(25.75)} y={pz(8.8)} width={pw(30)} height={ph(35.2)} fill="#F0FDF4" fillOpacity="0.48" stroke="#BBF7D0" strokeWidth="1" />
            {/* North boundary wall */}
            <line x1={px(25.75)} y1={pz(8.9)} x2={px(55.75)} y2={pz(8.9)} stroke="#B45309" strokeWidth="3" />
            <text x={px(40)} y={pz(7.8)} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#92400E">Garden North Boundary</text>

            {/* Raised Garden Beds */}
            <g fill="#DCFCE7" stroke="#86EFAC" strokeWidth="0.9">
              <rect x={px(28.75)} y={pz(17.5)} width={pw(3.5)} height={ph(10)} />
              <rect x={px(33.75)} y={pz(17.5)} width={pw(3.5)} height={ph(10)} />
              <rect x={px(45.75)} y={pz(34)} width={pw(3.5)} height={ph(9)} />
              <rect x={px(51)} y={pz(33.5)} width={pw(3.5)} height={ph(10)} />
              {/* Perennial Strip */}
              <rect x={px(43.75)} y={pz(29)} width={pw(11.5)} height={ph(3.5)} fill="#BBF7D0" />
            </g>
            <text x={px(49.5)} y={pz(31.1)} textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#166534">Perennial Strip</text>

            {/* Covered Path */}
            <rect x={px(28.35)} y={pz(9.7)} width={pw(10.9)} height={ph(2.4)} fill="#E0F2FE" fillOpacity="0.7" stroke="#7DD3FC" />

            {/* Septic Tank & Soak Pit */}
            <rect x={px(37.25)} y={pz(9.5)} width={pw(8.5)} height={ph(4.0)} fill="#FEE2E2" stroke="#EF4444" strokeDasharray="3 2" />
            <text x={px(41.5)} y={pz(11.8)} textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#991B1B">Septic</text>
            <circle cx={px(52.75)} cy={pz(12.0)} r={pw(1.75)} fill="#E5E7EB" stroke="#64748B" strokeDasharray="3 2" />
            <text x={px(52.75)} y={pz(12.2)} textAnchor="middle" fontSize="6.3" fontWeight="700" fill="#334155">Soak</text>

            {/* Outdoor Bathroom Pavilion (Layout 4) */}
            <rect x={px(39.5)} y={pz(10.3)} width={pw(10.4)} height={ph(14.5)} fill="#FEF3C7" fillOpacity="0.75" stroke="#B45309" strokeWidth="1.2" />
            <text x={px(44.7)} y={pz(17.2)} textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#78350F">Bath Pavilion</text>
            <text x={px(44.7)} y={pz(18.5)} textAnchor="middle" fontSize="6.3" fill="#92400E">(WC · Vanity · Shower)</text>

            {/* 14 ft Round Underground Water Tank + 5 ft Filter Ring + Mushroom Shed */}
            <circle cx={px(36.75)} cy={pz(36.5)} r={pw(7.5)} fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <circle cx={px(32.625)} cy={pz(36.5)} r={pw(2.6)} fill="#FED7AA" stroke="#B45309" strokeWidth="1.2" />
            <text x={px(32.625)} y={pz(36.8)} textAnchor="middle" fontSize="6" fontWeight="800" fill="#7C2D12">5′ Filter</text>
            <rect x={px(35.75)} y={pz(32.5)} width={pw(7.0)} height={ph(8.0)} fill="#E2E8F0" fillOpacity="0.55" stroke="#64748B" strokeDasharray="3 2" />
            <text x={px(39.25)} y={pz(36.8)} textAnchor="middle" fontSize="6.6" fontWeight="700" fill="#334155">20,000 L +</text>
            <text x={px(39.25)} y={pz(38.1)} textAnchor="middle" fontSize="6" fill="#475569">Mushroom Shed</text>

            {/* Greywater 12 ft Mulch Trench */}
            <rect x={px(43.75)} y={pz(32.7)} width={pw(11.8)} height={ph(1.3)} rx="2" fill="#92400E" fillOpacity="0.78" />
            <text x={px(49.6)} y={pz(33.6)} textAnchor="middle" fontSize="5.8" fontWeight="700" fill="#FEF3C7">Mulch Trench (12′)</text>

            {/* HOUSE FOOTPRINT */}
            {/* Porch */}
            <rect x={px(-16)} y={pz(0)} width={pw(16)} height={ph(30)} fill="#F8FAFC" stroke="#64748B" strokeWidth="1.4" />
            <text x={px(-8)} y={pz(14.5)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">Porch</text>
            <text x={px(-8)} y={pz(16.2)} textAnchor="middle" fontSize="7.2" fill="#64748B">16 × 30 ft</text>

            {/* Main house rooms */}
            <rect x={px(0)} y={pz(0)} width={pw(12)} height={ph(15)} fill="#FFFFFF" stroke="#334155" strokeWidth="1.3" />
            <text x={px(6)} y={pz(8.2)} textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155">Entrance</text>

            <rect x={px(0)} y={pz(15)} width={pw(12)} height={ph(15)} fill="#FFFBEB" stroke="#334155" strokeWidth="1.3" />
            <text x={px(7.5)} y={pz(22)} textAnchor="middle" fontSize="8" fontWeight="700" fill="#78350F">Kitchen</text>
            <rect x={px(0)} y={pz(15.5)} width={pw(3.5)} height={ph(14.5)} fill="#E2E8F0" stroke="#64748B" strokeWidth="0.9" />
            <text x={px(1.75)} y={pz(22.5)} textAnchor="middle" fontSize="6.1" fontWeight="700" fill="#475569" transform={`rotate(-90 ${px(1.75)} ${pz(22.5)})`}>Stair + PRD</text>

            <rect x={px(12)} y={pz(0)} width={pw(5)} height={ph(15)} fill="#FFFFFF" stroke="#334155" strokeWidth="1.2" />
            <rect x={px(17)} y={pz(0)} width={pw(8)} height={ph(8)} fill="#ECFDF5" stroke="#334155" strokeWidth="1.2" />
            <text x={px(21)} y={pz(4.6)} textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#065F46">Store</text>

            <rect x={px(17)} y={pz(8)} width={pw(8)} height={ph(7)} fill="#F0FDFA" stroke="#334155" strokeWidth="1.2" />
            <rect x={px(17.4)} y={pz(8.8)} width={pw(7.2)} height={ph(5.6)} fill="#CCFBF1" fillOpacity="0.6" stroke="#0D9488" strokeDasharray="3 2" />
            <text x={px(21)} y={pz(12.2)} textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#115E59">Old Tank 10k L</text>

            <rect x={px(12)} y={pz(15)} width={pw(13)} height={ph(15)} fill="#FFFFFF" stroke="#334155" strokeWidth="1.3" />
            <text x={px(18.5)} y={pz(22.8)} textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155">Bedroom</text>

            {/* E17 Jali Highlight (critical no-pipe zone!) */}
            <line x1={px(17)} y1={pz(3.3)} x2={px(17)} y2={pz(11.4)} stroke="#D97706" strokeWidth="4" strokeDasharray="3 2" />
            <text x={px(16.0)} y={pz(7.4)} textAnchor="middle" fontSize="6" fontWeight="800" fill="#B45309" transform={`rotate(-90 ${px(16.0)} ${pz(7.4)})`}>E17 JALI</text>

            {/* Rear 4' cantilever walkways PX, SX, S5L */}
            <rect x={px(-16)} y={pz(30.4)} width={pw(23.4)} height={ph(4)} fill="url(#pipeCant)" stroke="#94A3B8" strokeWidth="1" />
            <rect x={px(12)} y={pz(30.4)} width={pw(4)} height={ph(4)} fill="url(#pipeCant)" stroke="#94A3B8" strokeWidth="1" />
            <text x={px(-6)} y={pz(32.7)} textAnchor="middle" fontSize="6.3" fontWeight="700" fill="#475569">4′ Rear Walkway (PX / SX)</text>

            {/* Door openings markers */}
            <line x1={px(25)} y1={pz(9.5)} x2={px(25)} y2={pz(12.5)} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x={px(24.0)} y={pz(11.2)} textAnchor="end" fontSize="5.8" fontWeight="800" fill="#DC2626">DP</text>
            <line x1={px(25)} y1={pz(22.4)} x2={px(25)} y2={pz(28.4)} stroke="#38BDF8" strokeWidth="3" />
            <text x={px(24.0)} y={pz(25.6)} textAnchor="end" fontSize="5.8" fontWeight="800" fill="#0369A1">WB</text>
            <line x1={px(2.75)} y1={pz(30)} x2={px(8.75)} y2={pz(30)} stroke="#38BDF8" strokeWidth="3" />
            <text x={px(5.75)} y={pz(29.3)} textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#0369A1">WK</text>

            {/* Equipment pads */}
            <circle cx={px(-14)} cy={pz(1.5)} r="5.5" fill="#1D4ED8" stroke="#fff" strokeWidth="1.2" />
            <text x={px(-13.8)} y={pz(-0.6)} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#1E40AF">Borewell</text>
            <rect x={px(-14.6)} y={pz(2.7)} width={pw(2.0)} height={ph(2.0)} fill="#E0E7FF" stroke="#4F46E5" strokeWidth="1" />
            <rect x={px(-20.2)} y={pz(2.5)} width={pw(3.2)} height={ph(2.0)} fill="#CBD5E1" stroke="#475569" strokeDasharray="2 1" />
            <text x={px(-18.6)} y={pz(6.1)} textAnchor="middle" fontSize="5.6" fill="#475569">Rubble</text>

            {/* Grease trap */}
            <rect x={px(5.2)} y={pz(32.55)} width={pw(2.0)} height={ph(1.7)} fill="#FED7AA" stroke="#C2410C" strokeWidth="1" />
            <text x={px(6.2)} y={pz(35.8)} textAnchor="middle" fontSize="5.8" fontWeight="700" fill="#9A3412">Grease</text>

            {/* First-flush drum */}
            <circle cx={px(25.0)} cy={pz(32.2)} r="5.2" fill="#0EA5E9" stroke="#fff" strokeWidth="1.2" />
            <text x={px(22.2)} y={pz(32.6)} textAnchor="end" fontSize="5.8" fontWeight="800" fill="#0369A1">200L FF</text>

            {/* Roof Level Overlay: +20' footprint & NE OHT */}
            {level === 'roof' && (
              <g>
                <rect x={px(-0.75)} y={pz(-0.75)} width={pw(26.5)} height={ph(15.75)} fill="#0F172A" fillOpacity="0.06" stroke="#334155" strokeWidth="1.6" strokeDasharray="5 3" />
                <rect x={px(-0.75)} y={pz(15)} width={pw(13.5)} height={ph(15.75)} fill="#0F172A" fillOpacity="0.06" stroke="#334155" strokeWidth="1.6" strokeDasharray="5 3" />
                <text x={px(12.5)} y={pz(6.2)} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">+20′0″ Upper Roof Deck</text>
                <text x={px(18.5)} y={pz(25.0)} textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0F766E">Bedroom +11′ Open Terrace</text>
                <text x={px(18.5)} y={pz(26.3)} textAnchor="middle" fontSize="6.4" fill="#0F766E">(Zero tank on bedroom roof!)</text>
              </g>
            )}

            {/* 1,000 L NE CORNER OHT (always visible for orientation!) */}
            <circle cx={px(22.6)} cy={pz(2.6)} r={pw(2.1)} fill={level === 'roof' ? '#0284C7' : '#BAE6FD'} stroke="#0C4A6E" strokeWidth="1.8" />
            <text x={px(22.6)} y={pz(2.9)} textAnchor="middle" fontSize="6.2" fontWeight="800" fill={level === 'roof' ? '#FFFFFF' : '#0C4A6E'}>NE OHT</text>

            {/* ==================== PRACTICAL WATER PIPE PATHS ==================== */}
            {/* RAINWATER (#0EA5E9) */}
            {flows.rain && (
              <g fill="none" stroke="#0EA5E9" strokeLinecap="round" strokeLinejoin="round">
                {level === 'ground' ? (
                  <>
                    {/* RDP-1 solid E25 -> outside apron -> First flush */}
                    <polyline points={pts([[26.1, 14.8], [27.3, 14.8], [27.3, 31.8], [25.0, 31.8]])} strokeWidth="3.2" markerMid="url(#flowArrowBlue)" />
                    {/* FIXED RDP-2 outer SW corner (ZERO clash with SX 4' walkway!) */}
                    <polyline points={pts([[-1.1, 30.9], [-1.1, 34.6], [25.0, 31.8]])} strokeWidth="3.0" strokeDasharray="6 3" />
                    {/* RDP-3 SE bedroom corner */}
                    <polyline points={pts([[26.1, 30.4], [25.0, 31.8]])} strokeWidth="2.6" />
                    {/* V8 -> Old tank below threshold */}
                    <polyline points={pts([[26.1, 14.0], [24.2, 14.0]])} strokeWidth="2.4" />
                    {/* First-flush -> Buried collector -> 5' Filter ring */}
                    <polyline points={pts([[25.0, 32.2], [28.0, 36.5], [32.625, 36.5]])} strokeWidth="3.4" />
                    <text x={px(14.5)} y={pz(35.3)} textAnchor="middle" fontSize="6.2" fontWeight="800" fill="#0369A1" stroke="none">110 mm Rain Collector (G−0.65)</text>
                  </>
                ) : (
                  <>
                    {/* Roof gutter scupper points */}
                    <circle cx={px(26.1)} cy={pz(14.8)} r="4" fill="#0EA5E9" stroke="#fff" />
                    <text x={px(27.0)} y={pz(15.2)} fontSize="6.5" fontWeight="800" fill="#0369A1" stroke="none">RDP-1 ↓</text>
                    <circle cx={px(-1.1)} cy={pz(34.6)} r="4" fill="#0EA5E9" stroke="#fff" />
                    <text x={px(-1.8)} y={pz(35.8)} textAnchor="end" fontSize="6.5" fontWeight="800" fill="#0369A1" stroke="none">RDP-2 ↓ (clear of SX)</text>
                    <circle cx={px(26.1)} cy={pz(30.4)} r="4" fill="#0EA5E9" stroke="#fff" />
                    <text x={px(27.0)} y={pz(30.7)} fontSize="6.5" fontWeight="800" fill="#0369A1" stroke="none">RDP-3 ↓</text>
                  </>
                )}
              </g>
            )}

            {/* RECHARGE (#6366F1) */}
            {flows.recharge && level === 'ground' && (
              <g fill="none" stroke="#6366F1" strokeLinecap="round" strokeLinejoin="round">
                <polyline points={pts([[29.6, 36.8], [10.0, 36.8], [-17.4, 36.8], [-17.4, 3.6], [-13.6, 3.6], [-14.0, 1.5]])} strokeWidth="3.0" />
                <line x1={px(-17.4)} y1={pz(3.6)} x2={px(-19.5)} y2={pz(3.6)} strokeWidth="2.4" strokeDasharray="3 2" />
                <text x={px(-6)} y={pz(38.5)} textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#4338CA" stroke="none">90 mm Overflow → Outside West Porch (No Tunneling!)</text>
              </g>
            )}

            {/* PUMP RISERS (#EC4899) */}
            {flows.pumps && (
              <g fill="none" stroke="#EC4899" strokeLinecap="round" strokeLinejoin="round">
                {level === 'ground' ? (
                  <>
                    {/* Borewell -> W0 corner */}
                    <polyline points={pts([[-14.0, 1.5], [-14.0, 0.9], [-0.95, 0.9]])} strokeWidth="2.5" markerMid="url(#flowArrowPink)" />
                    {/* V3 Drip perimeter branch */}
                    <polyline points={pts([[-14.8, 1.5], [-16.6, 1.5], [-16.6, 38.0], [28.0, 38.0], [28.0, 29.6]])} strokeWidth="2.3" strokeDasharray="5 3" />
                    {/* Round tank pump #2 -> E25 pier */}
                    <polyline points={pts([[33.3, 31.9], [33.3, 30.2], [26.2, 30.2], [26.2, 14.4]])} strokeWidth="2.5" />
                    {/* Old tank pump #3 -> V7 E25 -> V6 */}
                    <polyline points={pts([[24.0, 12.5], [24.0, 13.8], [26.35, 13.8], [26.35, 29.6], [28.0, 29.6]])} strokeWidth="2.4" />
                  </>
                ) : (
                  <>
                    {/* Borewell W0 parapet -> V2 -> NE OHT */}
                    <polyline points={pts([[-0.95, 0.9], [-0.95, 1.6], [19.2, 1.6], [21.2, 2.6]])} strokeWidth="2.8" markerMid="url(#flowArrowPink)" />
                    {/* E25 Pump #2 / V7 -> V1 -> NE OHT */}
                    <polyline points={pts([[26.2, 14.4], [25.4, 14.4], [25.4, 6.2], [24.2, 6.2], [22.6, 4.0]])} strokeWidth="2.8" markerMid="url(#flowArrowPink)" />
                    <text x={px(9.5)} y={pz(1.0)} textAnchor="middle" fontSize="6.4" fontWeight="800" fill="#BE185D" stroke="none">Borewell Riser → V2 → NE OHT</text>
                    <text x={px(26.8)} y={pz(10.0)} fontSize="6.2" fontWeight="800" fill="#BE185D" stroke="none">E25 Riser → V1</text>
                  </>
                )}
              </g>
            )}

            {/* CLEAN GRAVITY SUPPLY (#14B8A6) */}
            {flows.supply && (
              <g fill="none" stroke="#14B8A6" strokeLinecap="round" strokeLinejoin="round">
                {level === 'ground' ? (
                  <>
                    {/* FIXED: Drop at solid E25/S8 corner (25.0, 8.4) — NOT E17 jali! */}
                    <polyline points={pts([[25.0, 8.4], [20.8, 8.4], [20.8, 9.0]])} strokeWidth="2.6" />
                    {/* Shallow G-0.55 north of septic -> Bath pavilion */}
                    <polyline points={pts([[25.0, 8.2], [42.15, 8.2], [42.15, 11.82], [45.4, 13.0], [46.7, 21.7]])} strokeWidth="2.8" markerMid="url(#flowArrowTeal)" />
                    {/* FIXED: Kitchen entry from exterior SW corner (-0.95, 30.35) -> sink & UV */}
                    <polyline points={pts([[-0.95, 30.35], [1.75, 29.55], [5.75, 29.55], [8.2, 29.7]])} strokeWidth="2.6" />
                  </>
                ) : (
                  <>
                    {/* Parapet N/W to SW corner (-0.95, 30.35) — clear of stair & PRD! */}
                    <polyline points={pts([[21.2, 2.2], [20.2, 0.2], [-0.95, 0.2], [-0.95, 30.35]])} strokeWidth="3.0" markerMid="url(#flowArrowTeal)" />
                    <text x={px(9.5)} y={pz(-0.6)} textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#0F766E" stroke="none">NE OHT → N/W Parapet → SW Corner ↓ (Clear of Stair &amp; PRD!)</text>
                    {/* Direct short parapet drop to E25/S8 corner */}
                    <polyline points={pts([[23.2, 4.4], [25.0, 8.4]])} strokeWidth="3.0" />
                    <text x={px(26.2)} y={pz(7.4)} fontSize="6.2" fontWeight="800" fill="#0F766E" stroke="none">Direct to E25/S8 ↓</text>
                  </>
                )}
              </g>
            )}

            {/* GARDEN DRIP (#22C55E) */}
            {flows.drip && level === 'ground' && (
              <g fill="none" stroke="#22C55E" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={px(28.0)} cy={pz(29.6)} r="4.5" fill="#16A34A" stroke="#fff" strokeWidth="1.2" />
                <text x={px(29.0)} y={pz(29.3)} fontSize="6.2" fontWeight="800" fill="#15803D" stroke="none">V6 Head</text>
                <polyline points={pts([[28.0, 29.6], [36.8, 28.2], [52.75, 28.2], [52.75, 34.0]])} strokeWidth="2.4" />
                <polyline points={pts([[30.5, 28.2], [30.5, 17.8]])} strokeWidth="1.8" strokeDasharray="3 2" />
                <polyline points={pts([[35.5, 28.2], [35.5, 17.8]])} strokeWidth="1.8" strokeDasharray="3 2" />
                <polyline points={pts([[47.5, 34.0], [47.5, 42.5]])} strokeWidth="1.8" strokeDasharray="3 2" />
                <polyline points={pts([[52.75, 34.0], [52.75, 43.0]])} strokeWidth="1.8" strokeDasharray="3 2" />
              </g>
            )}

            {/* WASTE / GREYWATER / SEPTIC (#F97316) */}
            {flows.waste && level === 'ground' && (
              <g fill="none" stroke="#F97316" strokeLinecap="round" strokeLinejoin="round">
                {/* Kitchen sink -> Grease trap -> UNDER rain collector -> 2' north of tank -> Mulch trench */}
                <polyline points={pts([[5.75, 29.8], [5.75, 33.4], [27.2, 33.4], [27.2, 27.2], [44.3, 27.2], [44.3, 33.3], [54.2, 33.3]])} strokeWidth="2.7" markerMid="url(#flowArrowOrange)" />
                {/* Bath WC -> Septic -> NE Soak */}
                <polyline points={pts([[45.4, 13.0], [43.0, 12.0]])} strokeWidth="3.0" />
                <polyline points={pts([[45.8, 12.0], [52.75, 12.0]])} strokeWidth="2.8" />
                {/* Guest basin soap bypass DEEP (G-1.25) along Z=9.2 */}
                <polyline points={pts([[20.8, 9.2], [42.15, 9.2], [52.75, 12.0]])} strokeWidth="2.2" strokeDasharray="4 2" />
                <text x={px(35.8)} y={pz(26.5)} textAnchor="middle" fontSize="6" fontWeight="800" fill="#C2410C" stroke="none">Detour Z=27.2 (2′ clear of tank)</text>
              </g>
            )}

            {/* CLICKABLE NUMBERED AUDIT PINS */}
            {AUDIT_FIXES.map((fix, idx) => {
              const isSel = fix.id === selectedId;
              const dimmed = fix.level !== level;
              return (
                <g
                  key={fix.id}
                  onClick={() => focusFix(fix)}
                  className="cursor-pointer"
                  opacity={dimmed ? 0.45 : 1}
                >
                  <circle
                    cx={px(fix.pinX)}
                    cy={pz(fix.pinZ)}
                    r={isSel ? 12 : 9.5}
                    fill={fix.status === 'fixed' ? '#16A34A' : '#0284C7'}
                    stroke="#FFFFFF"
                    strokeWidth={isSel ? 2.8 : 1.8}
                  />
                  <text
                    x={px(fix.pinX)}
                    y={pz(fix.pinZ) + 3.5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill="#FFFFFF"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}

            {/* Bottom Legend */}
            <g transform="translate(34, 610)" fontSize="9.2" fill="#374151">
              <text x="0" y="0" fontWeight="700" fill="#141619">Pins:</text>
              <circle cx="42" cy="-3.5" r="5" fill="#16A34A" />
              <text x="51" y="0">1–5 Practical Clash Fixed</text>
              <circle cx="206" cy="-3.5" r="5" fill="#0284C7" />
              <text x="215" y="0">6 Verified Solid Pier</text>
              <line x1="350" y1="-3.5" x2="372" y2="-3.5" stroke="#D97706" strokeWidth="3.5" strokeDasharray="3 2" />
              <text x="378" y="0">E17 Terracotta Jali (No Pipe!)</text>
              <text x="580" y="0" fontFamily="JetBrains Mono, monospace" fill="#64748B">Scale: true X/Z ft grid · Zero bedroom roof tank</text>
            </g>
          </svg>
        </div>

        {/* Right Panel: Selected Fix + Burial Depth Hierarchy SVG */}
        <div className="xl:col-span-4 space-y-4">
          {/* Selected Audit Detail Card */}
          <div className="rounded-xl border border-[#86EFAC] bg-[#F0FDF4]/60 p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {selected.status === 'fixed' ? (
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A] shrink-0" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-[#0284C7] shrink-0" />
                )}
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#15803D]">
                    #{AUDIT_FIXES.findIndex((x) => x.id === selected.id) + 1} · {selected.tag}
                  </span>
                  <h3 className="text-[14.5px] font-semibold text-[#141619] leading-snug">
                    {selected.title[lang]}
                  </h3>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#FECACA] bg-white/90 px-3 py-2 text-[12.5px] text-[#7F1D1D] leading-relaxed">
              <strong>{lang === 'en' ? 'Earlier issue:' : 'पहले की दिक्कत:'}</strong>{' '}
              {selected.issue[lang]}
            </div>
            <div className="rounded-lg border border-[#BBF7D0] bg-white px-3 py-2 text-[12.5px] text-[#14532D] leading-relaxed">
              <strong>{lang === 'en' ? 'Practical route:' : 'व्यावहारिक सुधार:'}</strong>{' '}
              {selected.fix[lang]}
            </div>
          </div>

          {/* Sanitary Burial Depth Cross-Section SVG */}
          <div className="rounded-xl border border-[#E2E6EC] bg-white p-4 space-y-2">
            <h3 className="text-[13.5px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Buried Trench Depth Rule (Clean Always ON TOP)'
                : 'ज़मीन में दबे पाइपों की गहराई नियम (साफ पानी हमेशा ऊपर)'}
            </h3>
            <svg
              viewBox="0 0 340 165"
              className="w-full h-auto rounded-lg border border-[#ECEFF4] bg-[#FAFBFD]"
              role="img"
              aria-label="Burial depth hierarchy keeping clean water shallow and waste pipes deep"
            >
              {/* Ground surface */}
              <rect x="18" y="20" width="304" height="128" fill="#F3EFE6" stroke="#CBD5E1" />
              <line x1="18" y1="20" x2="322" y2="20" stroke="#4D7C0F" strokeWidth="3.5" />
              <text x="26" y="14" fontSize="8.5" fontWeight="700" fill="#3F6212" fontFamily="JetBrains Mono, monospace">Natural Ground (G)</text>

              {/* Layer 1: Clean CPVC Supply */}
              <line x1="24" y1="48" x2="316" y2="48" stroke="#14B8A6" strokeWidth="0.8" strokeDasharray="3 3" />
              <circle cx="72" cy="48" r="7" fill="#14B8A6" stroke="#fff" strokeWidth="1.4" />
              <text x="88" y="51" fontSize="8.5" fontWeight="700" fill="#0F766E">20 mm Clean CPVC · G−0.55 (18″)</text>

              {/* Layer 2: 110 mm Rain Collector */}
              <line x1="24" y1="78" x2="316" y2="78" stroke="#0EA5E9" strokeWidth="0.8" strokeDasharray="3 3" />
              <circle cx="72" cy="78" r="11" fill="#0EA5E9" stroke="#fff" strokeWidth="1.4" />
              <text x="91" y="81" fontSize="8.5" fontWeight="700" fill="#0369A1">110 mm Rain PVC · G−0.65 to −0.9</text>

              {/* Layer 3: 90 mm Overflow / Recharge */}
              <line x1="24" y1="106" x2="316" y2="106" stroke="#6366F1" strokeWidth="0.8" strokeDasharray="3 3" />
              <circle cx="72" cy="106" r="9.5" fill="#6366F1" stroke="#fff" strokeWidth="1.4" />
              <text x="91" y="109" fontSize="8.5" fontWeight="700" fill="#4338CA">90 mm Recharge · G−1.1 → −2.0 (1:80)</text>

              {/* Layer 4: 50 mm Waste / Greywater / Soap */}
              <line x1="24" y1="133" x2="316" y2="133" stroke="#F97316" strokeWidth="0.8" strokeDasharray="3 3" />
              <circle cx="72" cy="133" r="8.5" fill="#F97316" stroke="#fff" strokeWidth="1.4" />
              <text x="91" y="136" fontSize="8.5" fontWeight="700" fill="#C2410C">50 mm Greywater / Soap · G−1.25 (DEEPEST)</text>

              <text x="170" y="159" textAnchor="middle" fontSize="8" fontWeight="700" fill="#475569">Minimum 300 mm (1 ft) clear gap from power armoured cable duct</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Compact 6-Card Practical Audit Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {AUDIT_FIXES.map((fix, idx) => {
          const isSel = fix.id === selectedId;
          return (
            <button
              key={fix.id}
              type="button"
              onClick={() => focusFix(fix)}
              className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                isSel
                  ? 'border-[#16A34A] bg-[#F0FDF4]'
                  : 'border-[#ECEFF4] bg-[#FAFBFD] hover:border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#15803D]">
                  #{idx + 1} · {fix.tag}
                </span>
                <span
                  className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded ${
                    fix.status === 'fixed'
                      ? 'bg-[#DCFCE7] text-[#166534]'
                      : 'bg-[#E0F2FE] text-[#075985]'
                  }`}
                >
                  {fix.status === 'fixed'
                    ? lang === 'en' ? 'FIXED' : 'सुधारा'
                    : lang === 'en' ? 'VERIFIED' : 'सही'}
                </span>
              </div>
              <div className="mt-1 text-[13px] font-semibold text-[#141619] leading-snug">
                {fix.title[lang]}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
