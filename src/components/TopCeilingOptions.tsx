import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Grid3X3,
  Layers,
  Lightbulb,
  Palette,
  ShieldCheck,
  ThermometerSnowflake,
} from 'lucide-react';
import { Lang } from '../data/projectData';

type CeilingOptionId = 'constellation' | 'grid' | 'halo';
type SoffitFinish = 'concrete' | 'limewash' | 'clay';

interface PotSpec {
  x: number; // plot feet (0..25)
  z: number; // plot feet (0..30)
  d: number; // diameter in feet (e.g. 0.5 = 6", 0.67 = 8", 0.83 = 10")
  bay: 'hall' | 's3' | 'loft';
}

interface OptionMeta {
  id: CeilingOptionId;
  code: string;
  badge: { en: string; hi: string };
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
  summary: { en: string; hi: string };
  concreteSaved: string;
  coolingGain: string;
  difficulty: { en: string; hi: string };
  slabDepth: string;
  bestFor: { en: string; hi: string };
  potBreakdown: { en: string; hi: string };
}

const OPTION_LIST: OptionMeta[] = [
  {
    id: 'constellation',
    code: 'OPTION A',
    badge: { en: 'Matches Your Photo', hi: 'आपकी फ़ोटो जैसा' },
    title: { en: 'Constellation Scatter', hi: 'नक्षत्र / रैंडम स्कैटर' },
    subtitle: {
      en: 'Mixed 6″, 8″ & 10″ terracotta pots in an organic star pattern',
      hi: '6″, 8″ और 10″ मिट्टी के घड़ों/कटोरों का प्राकृतिक स्कैटर पैटर्न',
    },
    summary: {
      en: 'Directly adapts your reference screenshot to Balpur House: open lime-washed or raw concrete field dotted with three sizes of terracotta bowls, framed by wide solid borders around beams, fan hooks, and the NE overhead tank pad.',
      hi: 'आपकी भेजी गई फ़ोटो से प्रेरित: चूना-पुती या कच्ची कंक्रीट छत पर तीन आकार के टेराकोटा बर्तन, और बीम, पंखे के हुक व NE पानी टंकी के नीचे चौड़ा ठोस कंक्रीट बॉर्डर।',
    },
    concreteSaved: '~18–22%',
    coolingGain: '−3 to −4°C',
    difficulty: { en: 'Medium (template)', hi: 'मध्यम (मार्किंग टेम्पलेट)' },
    slabDepth: '5.5″–6″ (140–150 mm)',
    bestFor: {
      en: '20′ Entrance Hall + S3 Moon-Arch Bedroom',
      hi: '20′ प्रवेश हॉल + S3 मून-आर्च बेडरूम',
    },
    potBreakdown: {
      en: 'Mix of 6″, 8″ & 10″ shallow pots (min 5″ rib gap)',
      hi: '6″, 8″ व 10″ उथले बर्तन (बीच में कम से कम 5″ रिब)',
    },
  },
  {
    id: 'grid',
    code: 'OPTION B',
    badge: { en: 'Easiest for Mistri', hi: 'मिस्त्री के लिए सबसे आसान' },
    title: { en: 'Aligned Coffered Grid', hi: 'संतुलित चौकोर ग्रिड' },
    subtitle: {
      en: 'Uniform 10″ pots on a calm 20″ × 20″ architectural grid',
      hi: '20″ × 20″ सीधी ग्रिड पर एक ही 10″ साइज के मिट्टी बर्तन',
    },
    summary: {
      en: 'Echoes the crisp square rhythm of your 8″×8″ terracotta jali and terrazzo tiles. Straight concrete ribs make rebar tying fastest and cleanest, with zero guesswork on bar spacing. Aligns neatly behind the S3 curved Moon-Arch.',
      hi: 'आपकी 8″×8″ टेराकोटा जाली और टेराज़ो फ़र्श की सीधी ज्यामिति से मेल खाता डिज़ाइन। सीधी रिब के कारण सरिया बांधना सबसे आसान और मज़बूत रहता है।',
    },
    concreteSaved: '~20–24%',
    coolingGain: '−3 to −4°C',
    difficulty: { en: 'Easy (chalk grid)', hi: 'आसान (चॉक लाइन ग्रिड)' },
    slabDepth: '5.5″–6″ (140–150 mm)',
    bestFor: {
      en: 'All 3 top bays · Best speed & alignment',
      hi: 'तीनों ऊपरी बे · तेज़ काम और सटीक सीध',
    },
    potBreakdown: {
      en: 'All uniform 10″ pots (one mould size)',
      hi: 'सभी एक जैसे 10″ बर्तन (एक ही साइज)',
    },
  },
  {
    id: 'halo',
    code: 'OPTION C',
    badge: { en: 'Minimal & Stiffest', hi: 'कम लोड व ज़्यादा मज़बूत' },
    title: { en: 'Fan Halo Ring', hi: 'पंखे के चारों ओर रिंग पैटर्न' },
    subtitle: {
      en: 'Sculpted terracotta rings orbiting each fan inside a calm ceiling',
      hi: 'साफ़-सुथरी छत में हर पंखे के चारों ओर टेराकोटा बर्तनों की गोल माला',
    },
    summary: {
      en: 'Keeps most of the slab pure solid RCC while placing a dramatic circular halo of alternating 8″ and 6″ terracotta domes around the 20′ Hall fan and S3 room fan (plus a neat frame over the SW Loft). Zero electrical conduit conflicts.',
      hi: 'ज़्यादातर स्लैब को ठोस रखते हुए केवल 20′ हॉल और S3 पंखे के चारों ओर 8″ व 6″ टेराकोटा का आकर्षक घेरा। बिजली के पाइप ले जाने में कोई रुकावट नहीं।',
    },
    concreteSaved: '~10–13%',
    coolingGain: '−1.5 to −2°C',
    difficulty: { en: 'Easy (compass ring)', hi: 'आसान (रस्सी से गोल निशान)' },
    slabDepth: '5″–5.5″ (125–140 mm)',
    bestFor: {
      en: 'Minimalist homes & tight structural margins',
      hi: 'साफ़ मिनिमल लुक और अधिकतम मजबूती',
    },
    potBreakdown: {
      en: 'Alternating 8″ & 6″ pots around central solid boss',
      hi: 'ठोस पंखा पैड के चारों ओर बारी-बारी 8″ व 6″ बर्तन',
    },
  },
];

const SOFFIT_FINISHES: Record<
  SoffitFinish,
  {
    label: { en: string; hi: string };
    slabFill: string;
    slabBorder: string;
    beamFill: string;
    labelText: string;
    potRim: string;
    potInner: string;
    potShadow: string;
    previewBg: string;
    swatch: string;
  }
> = {
  concrete: {
    label: { en: 'Raw Concrete (Photo)', hi: 'कच्ची कंक्रीट (फ़ोटो जैसा)' },
    slabFill: '#C9CDD3',
    slabBorder: '#98A0AB',
    beamFill: '#AEB4BE',
    labelText: '#1F2937',
    potRim: '#7C3620',
    potInner: '#B45333',
    potShadow: '#5C2615',
    previewBg: 'linear-gradient(180deg, #B8BDC6 0%, #CFD3D9 52%, #DCDFE4 100%)',
    swatch: '#C5C9D0',
  },
  limewash: {
    label: { en: 'Lime-Wash Ivory (Balpur)', hi: 'चूना-आइवरी (बलपुर दीवार)' },
    slabFill: '#EFE7D8',
    slabBorder: '#CFC2AE',
    beamFill: '#E1D5C1',
    labelText: '#3A3127',
    potRim: '#8C4427',
    potInner: '#C06A40',
    potShadow: '#6A3018',
    previewBg: 'linear-gradient(180deg, #E1D6C3 0%, #EFE6D6 55%, #F6EFE2 100%)',
    swatch: '#EFE7D8',
  },
  clay: {
    label: { en: 'Warm Sand Plaster', hi: 'गर्म सैंड प्लास्टर' },
    slabFill: '#DFCDBA',
    slabBorder: '#BA9F84',
    beamFill: '#CCB59D',
    labelText: '#382B1E',
    potRim: '#73331D',
    potInner: '#A84E2F',
    potShadow: '#4E1F10',
    previewBg: 'linear-gradient(180deg, #CCB69E 0%, #DECBB6 55%, #EAE0D2 100%)',
    swatch: '#DFCDBA',
  },
};

// Deterministic pseudo-random constellation pots per bay — carefully clear of walls, OHT pad, fan bosses & ribs
function buildConstellationPots(): PotSpec[] {
  const hall: PotSpec[] = [
    // Entrance 20' Hall (X: 0..12, Z: 0..15), fan boss at (6, 7.5)
    { x: 2.3, z: 2.4, d: 0.83, bay: 'hall' },
    { x: 4.5, z: 2.1, d: 0.54, bay: 'hall' },
    { x: 7.3, z: 2.3, d: 0.67, bay: 'hall' },
    { x: 9.7, z: 2.8, d: 0.83, bay: 'hall' },
    { x: 2.1, z: 4.8, d: 0.54, bay: 'hall' },
    { x: 3.9, z: 4.2, d: 0.67, bay: 'hall' },
    { x: 6.2, z: 4.0, d: 0.54, bay: 'hall' },
    { x: 8.5, z: 4.6, d: 0.83, bay: 'hall' },
    { x: 10.1, z: 6.1, d: 0.54, bay: 'hall' },
    { x: 2.5, z: 7.4, d: 0.83, bay: 'hall' },
    { x: 9.2, z: 7.9, d: 0.67, bay: 'hall' },
    { x: 2.1, z: 10.0, d: 0.67, bay: 'hall' },
    { x: 4.2, z: 10.1, d: 0.83, bay: 'hall' },
    { x: 6.7, z: 10.4, d: 0.54, bay: 'hall' },
    { x: 8.8, z: 10.6, d: 0.83, bay: 'hall' },
    { x: 2.7, z: 12.6, d: 0.83, bay: 'hall' },
    { x: 5.1, z: 12.4, d: 0.67, bay: 'hall' },
    { x: 7.6, z: 12.7, d: 0.54, bay: 'hall' },
    { x: 9.9, z: 12.5, d: 0.67, bay: 'hall' },
    { x: 4.1, z: 6.4, d: 0.5, bay: 'hall' },
    { x: 7.8, z: 6.5, d: 0.5, bay: 'hall' },
  ];

  // S3 Mezzanine Bedroom (X: 12..25, Z: 0..15) — OHT pad occupies X: 20.1..25.0, Z: 0..5.1 -> KEEP SOLID!
  const s3: PotSpec[] = [
    { x: 14.3, z: 2.2, d: 0.83, bay: 's3' },
    { x: 16.4, z: 2.6, d: 0.54, bay: 's3' },
    { x: 18.4, z: 2.3, d: 0.67, bay: 's3' },
    // Notice X>19.5 & Z<5.8 completely open/solid for NE 1,000 L OHT tank load!
    { x: 14.1, z: 4.6, d: 0.67, bay: 's3' },
    { x: 16.3, z: 5.0, d: 0.83, bay: 's3' },
    { x: 18.7, z: 4.9, d: 0.54, bay: 's3' },
    { x: 14.5, z: 7.3, d: 0.54, bay: 's3' },
    { x: 20.8, z: 7.0, d: 0.83, bay: 's3' },
    { x: 23.0, z: 7.4, d: 0.67, bay: 's3' },
    { x: 14.2, z: 9.8, d: 0.83, bay: 's3' },
    { x: 16.4, z: 10.3, d: 0.54, bay: 's3' },
    { x: 19.2, z: 9.9, d: 0.83, bay: 's3' },
    { x: 21.4, z: 9.4, d: 0.54, bay: 's3' },
    { x: 23.1, z: 10.2, d: 0.83, bay: 's3' },
    { x: 14.7, z: 12.6, d: 0.67, bay: 's3' },
    { x: 17.2, z: 12.4, d: 0.83, bay: 's3' },
    { x: 19.6, z: 12.6, d: 0.54, bay: 's3' },
    { x: 21.7, z: 12.2, d: 0.67, bay: 's3' },
    { x: 23.3, z: 12.8, d: 0.54, bay: 's3' },
    { x: 16.0, z: 7.8, d: 0.54, bay: 's3' },
  ];

  // SW Loft / S2 Upper Bay (X: 0..12, Z: 15..30), clear of C1 corner (12, 15)
  const loft: PotSpec[] = [
    { x: 2.3, z: 17.6, d: 0.83, bay: 'loft' },
    { x: 4.9, z: 17.4, d: 0.67, bay: 'loft' },
    { x: 7.4, z: 17.8, d: 0.54, bay: 'loft' },
    { x: 9.7, z: 17.5, d: 0.83, bay: 'loft' },
    { x: 2.4, z: 20.1, d: 0.54, bay: 'loft' },
    { x: 4.5, z: 20.0, d: 0.83, bay: 'loft' },
    { x: 7.2, z: 20.4, d: 0.67, bay: 'loft' },
    { x: 9.5, z: 20.1, d: 0.54, bay: 'loft' },
    { x: 2.6, z: 22.8, d: 0.67, bay: 'loft' },
    { x: 9.3, z: 22.9, d: 0.83, bay: 'loft' },
    { x: 2.2, z: 25.4, d: 0.83, bay: 'loft' },
    { x: 4.6, z: 25.2, d: 0.54, bay: 'loft' },
    { x: 7.3, z: 25.6, d: 0.83, bay: 'loft' },
    { x: 9.6, z: 25.3, d: 0.67, bay: 'loft' },
    { x: 2.9, z: 27.6, d: 0.54, bay: 'loft' },
    { x: 5.5, z: 27.8, d: 0.83, bay: 'loft' },
    { x: 8.1, z: 27.5, d: 0.67, bay: 'loft' },
    { x: 10.0, z: 27.7, d: 0.54, bay: 'loft' },
  ];

  return [...hall, ...s3, ...loft];
}

function buildGridPots(): PotSpec[] {
  const pots: PotSpec[] = [];
  const d = 0.83; // uniform 10" pot

  // Entrance 20' Hall (5 x 6 grid, skip center fan boss)
  const hX = [2.2, 4.1, 6.0, 7.9, 9.8];
  const hZ = [2.3, 4.4, 6.5, 8.6, 10.7, 12.8];
  for (const x of hX) {
    for (const z of hZ) {
      if (Math.hypot(x - 6.0, z - 7.55) < 1.5) continue; // solid fan collar
      pots.push({ x, z, d, bay: 'hall' });
    }
  }

  // S3 Mezzanine (5 x 6 grid, skip NE OHT tank pad + center fan boss)
  const sX = [14.3, 16.4, 18.5, 20.6, 22.7];
  const sZ = [2.3, 4.4, 6.5, 8.6, 10.7, 12.8];
  for (const x of sX) {
    for (const z of sZ) {
      if (x > 19.3 && z < 6.1) continue; // solid OHT 1,000 L bearing pad
      if (Math.hypot(x - 18.5, z - 7.6) < 1.45) continue; // S3 fan collar
      pots.push({ x, z, d, bay: 's3' });
    }
  }

  // SW Loft (5 x 6 grid, skip center fan/light boss)
  const lX = [2.2, 4.1, 6.0, 7.9, 9.8];
  const lZ = [17.3, 19.4, 21.5, 23.6, 25.7, 27.8];
  for (const x of lX) {
    for (const z of lZ) {
      if (Math.hypot(x - 6.0, z - 22.5) < 1.45) continue;
      pots.push({ x, z, d, bay: 'loft' });
    }
  }

  return pots;
}

function buildHaloPots(): PotSpec[] {
  const pots: PotSpec[] = [];

  // Hall: 10-pot ring (r=3.1 ft) + 4 corner accent 6" pots
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    pots.push({
      x: 6.0 + Math.cos(a) * 3.1,
      z: 7.5 + Math.sin(a) * 3.1,
      d: i % 2 === 0 ? 0.83 : 0.62,
      bay: 'hall',
    });
  }
  pots.push(
    { x: 2.3, z: 2.3, d: 0.62, bay: 'hall' },
    { x: 9.7, z: 2.3, d: 0.62, bay: 'hall' },
    { x: 2.3, z: 12.7, d: 0.62, bay: 'hall' },
    { x: 9.7, z: 12.7, d: 0.62, bay: 'hall' }
  );

  // S3 Mezzanine: 10-pot halo around S3 fan (18.5, 8.6) shifted clear of NE OHT pad
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const x = 18.5 + Math.cos(a) * 3.0;
    const z = 8.6 + Math.sin(a) * 3.0;
    if (x > 19.4 && z < 6.0) continue; // keep OHT solid!
    pots.push({
      x,
      z,
      d: i % 2 === 0 ? 0.83 : 0.62,
      bay: 's3',
    });
  }
  pots.push(
    { x: 14.4, z: 2.4, d: 0.62, bay: 's3' },
    { x: 16.7, z: 2.4, d: 0.62, bay: 's3' },
    { x: 14.4, z: 12.8, d: 0.62, bay: 's3' },
    { x: 22.8, z: 12.8, d: 0.62, bay: 's3' }
  );

  // SW Loft: clean rectangular halo of 12 pots
  const rectPts: Array<[number, number, number]> = [
    [3.0, 18.4, 0.72],
    [6.0, 18.4, 0.62],
    [9.0, 18.4, 0.72],
    [9.0, 21.1, 0.62],
    [9.0, 23.9, 0.62],
    [9.0, 26.6, 0.72],
    [6.0, 26.6, 0.62],
    [3.0, 26.6, 0.72],
    [3.0, 23.9, 0.62],
    [3.0, 21.1, 0.62],
  ];
  for (const [x, z, d] of rectPts) pots.push({ x, z, d, bay: 'loft' });

  return pots;
}

const POT_SETS: Record<CeilingOptionId, PotSpec[]> = {
  constellation: buildConstellationPots(),
  grid: buildGridPots(),
  halo: buildHaloPots(),
};

interface TopCeilingOptionsProps {
  lang: Lang;
}

export function TopCeilingOptions({ lang }: TopCeilingOptionsProps) {
  const [optionId, setOptionId] = useState<CeilingOptionId>('constellation');
  const [finish, setFinish] = useState<SoffitFinish>('limewash');
  const [showZones, setShowZones] = useState(true);
  const [showLights, setShowLights] = useState(true);

  const meta = OPTION_LIST.find((o) => o.id === optionId) ?? OPTION_LIST[0];
  const fin = SOFFIT_FINISHES[finish];
  const pots = POT_SETS[optionId];

  const counts = useMemo(() => {
    const byBay = { hall: 0, s3: 0, loft: 0 };
    for (const p of pots) byBay[p.bay]++;
    return { total: pots.length, ...byBay };
  }, [pots]);

  // SVG coordinate projection (plot ft -> viewBox px)
  // Full L-shaped +20′ slab incl. 4′ U-overhang: X in [-5.2 .. 26.2], Z in [-1.5 .. 35.4]
  const S = 14.5;
  const OX = 128;
  const OY = 38;
  const px = (x: number) => OX + x * S;
  const pz = (z: number) => OY + z * S;

  return (
    <section className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
      {/* Header Band */}
      <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-[#BB683D]">
            <Layers className="h-3.5 w-3.5" />
            <span>
              {lang === 'en'
                ? 'Top Ceiling (+20′ Roof Slab · +19′7″ Soffit) · Filler Slab Studio'
                : 'ऊपरी छत (+20′ मुख्य स्लैब · +19′7″ सीलिंग) · फिलर स्लैब डिज़ाइन'}
            </span>
          </div>
          <h2 className="font-display text-xl sm:text-[22px] font-semibold text-[#141619]">
            {lang === 'en'
              ? '3 Terracotta Clay-Pot Ceiling Design Options'
              : 'ऊपरी छत के लिए 3 टेराकोटा क्ले-पॉट (फिलर स्लैब) डिज़ाइन विकल्प'}
          </h2>
          <p className="text-[13px] text-[#4B5563] max-w-2xl">
            {lang === 'en'
              ? 'Adapted from your clay-pot filler slab reference photo—mapped true-to-scale onto Balpur House’s L-shaped +20′ ceiling while keeping the NE 1,000 L water-tank pad, 4′ overhangs, and fan hooks solid RCC.'
              : 'आपकी भेजी गई क्ले-पॉट फिलर स्लैब फ़ोटो से प्रेरित — बलपुर हाउस की L-आकार +20′ छत के सही माप पर, NE पानी टंकी, 4′ छज्जों और पंखों के हुक को ठोस कंक्रीट रखते हुए।'}
          </p>
          <p className="text-[11.5px] text-[#6B7280] max-w-2xl">
            {lang === 'en'
              ? 'Site note (26 Dec): Uses the orthogonal baseline — trim shuttering to match the slanted north line (B5-N) and measured 12′6″ hall / 13′ S3 width before +20′ pour.'
              : 'साइट नोट (26 दिसम्बर): यह चौकोर बेसलाइन पर है — +20′ शटरिंग से पहले तिरछी उत्तर रेखा (B5-N) और मापे गए 12′6″ हॉल / 13′ S3 चौड़ाई के अनुसार मिलान करें।'}
          </p>
        </div>

        {/* Cleanly Cropped Reference Photo Thumbnail */}
        <div className="flex items-center gap-3 rounded-lg border border-[#E2E6EC] bg-white p-2 shrink-0 self-start lg:self-auto">
          <div className="h-16 w-16 overflow-hidden rounded-md border border-[#E2E6EC] bg-[#E5E7EB] shrink-0">
            <img
              src="/assets/aistudio/Screenshot_2026-12-23-18-07-50-256_com.android.chrome_cd868076.jpg"
              alt={
                lang === 'en'
                  ? 'Reference clay-pot filler slab ceiling'
                  : 'संदर्भ मिट्टी के घड़ों वाली फिलर स्लैब छत'
              }
              className="h-full w-full object-cover scale-[1.35]"
              style={{ objectPosition: '50% 34%' }}
              loading="lazy"
            />
          </div>
          <div className="pr-2 max-w-[175px]">
            <div className="text-[10.5px] font-mono font-semibold text-[#BB683D] uppercase">
              {lang === 'en' ? 'Your Reference' : 'आपकी फ़ोटो'}
            </div>
            <div className="text-[12px] font-medium text-[#141619] leading-snug">
              {lang === 'en' ? 'Exposed clay-pot filler soffit' : 'टेराकोटा पॉट फिलर स्लैब'}
            </div>
            <div className="text-[11px] text-[#6B7280] leading-tight mt-0.5">
              {lang === 'en' ? 'Tape seals rims during pour' : 'ढलाई में टेप से किनारे सील'}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Option Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E2E6EC] border-b border-[#E2E6EC]">
        {OPTION_LIST.map((opt) => {
          const active = opt.id === optionId;
          const total = POT_SETS[opt.id].length;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setOptionId(opt.id)}
              className={`text-left p-4 sm:p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                active ? 'bg-[#FFF9F4] ring-1 ring-inset ring-[#BB683D]' : 'bg-white hover:bg-[#FAFBFD]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      active ? 'text-[#BB683D]' : 'text-[#6B7280]'
                    }`}
                  >
                    {opt.code}
                  </span>
                  <span
                    className={`rounded border px-1.5 py-0.5 text-[10.5px] font-medium ${
                      active
                        ? 'border-[#E6B89C] bg-[#FDF1E8] text-[#9A4A22]'
                        : 'border-[#E2E6EC] bg-[#F8FAFC] text-[#4B5563]'
                    }`}
                  >
                    {opt.badge[lang]}
                  </span>
                </div>
                <div className="font-display text-[17px] font-semibold text-[#141619]">
                  {opt.title[lang]}
                </div>
                <p className="text-[12.5px] text-[#4B5563] leading-snug">{opt.subtitle[lang]}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 border-t border-[#ECEFF4] font-mono text-[11.5px] text-[#374151]">
                <span>
                  <strong className="text-[#141619]">{total}</strong>{' '}
                  {lang === 'en' ? 'pots' : 'बर्तन'}
                </span>
                <span>·</span>
                <span className="text-[#0F766E] font-semibold">{opt.concreteSaved}</span>
                <span>·</span>
                <span className="text-[#0284C7]">{opt.coolingGain}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Controls Strip: Finish + Overlays */}
      <div className="px-5 py-3 bg-[#FAFBFD] border-b border-[#ECEFF4] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#4B5563] mr-1">
            <Palette className="h-3.5 w-3.5 text-[#6B7280]" />
            {lang === 'en' ? 'Ceiling Finish:' : 'छत फ़िनिश:'}
          </span>
          {(Object.keys(SOFFIT_FINISHES) as SoffitFinish[]).map((fk) => {
            const f = SOFFIT_FINISHES[fk];
            const active = finish === fk;
            return (
              <button
                key={fk}
                type="button"
                onClick={() => setFinish(fk)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium cursor-pointer transition-colors ${
                  active
                    ? 'border-[#141619] bg-[#141619] text-white'
                    : 'border-[#E2E6EC] bg-white text-[#374151] hover:bg-[#F3F4F6]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-xs border border-black/20 shrink-0"
                  style={{ backgroundColor: f.swatch }}
                />
                <span>{f.label[lang]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowZones((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
              showZones
                ? 'border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]'
                : 'border-[#E2E6EC] bg-white text-[#4B5563]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Keep-Out Zones' : 'नो-पॉट क्षेत्र'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLights((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
              showLights
                ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
                : 'border-[#E2E6EC] bg-white text-[#4B5563]'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Fans & Lights' : 'पंखे व लाइट'}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Reflected Ceiling Plan SVG + Looking-Up Preview & Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left: True-to-Scale Reflected Ceiling Plan (Looking UP from inside the house!) */}
        <div className="lg:col-span-7 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-[#ECEFF4] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#141619]">
              <Grid3X3 className="h-4 w-4 text-[#BB683D]" />
              <span>
                {lang === 'en'
                  ? `Plan View (Top Ceiling +20′) · ${meta.title.en}`
                  : `प्लान दृश्य (+20′ ऊपरी छत) · ${meta.title.hi}`}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#6B7280]">
              {lang === 'en' ? 'Scale: N ↑ · West ← · East →' : 'दिशा: उत्तर ↑ · पश्चिम ← · पूर्व →'}
            </span>
          </div>

          <div className="rounded-lg border border-[#E2E6EC] bg-[#F8FAFC] p-2 overflow-x-auto">
            <svg
              viewBox="0 0 560 580"
              className="w-full h-auto max-w-[540px] mx-auto block"
              role="img"
              aria-label={`Balpur House top ceiling filler slab plan - ${meta.title.en}`}
            >
              <defs>
                <pattern id="keepout-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#DC2626" strokeWidth="1.3" strokeOpacity="0.32" />
                </pattern>
                <pattern id="oh-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#64748B" strokeWidth="1" strokeOpacity="0.24" />
                </pattern>
                <radialGradient id="potGrad" cx="38%" cy="35%" r="65%">
                  <stop offset="0%" stopColor={fin.potInner} />
                  <stop offset="72%" stopColor={fin.potRim} />
                  <stop offset="100%" stopColor={fin.potShadow} />
                </radialGradient>
              </defs>

              {/* Compass */}
              <text x="530" y="24" textAnchor="end" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#64748B" fontWeight="600">
                N ↑
              </text>

              {/* 4' U-Overhang (Exterior Solid RCC — NO filler pots!) */}
              <path
                d={`
                  M ${px(-4.75)} ${pz(-0.75)}
                  L ${px(25.75)} ${pz(-0.75)}
                  L ${px(25.75)} ${pz(15)}
                  L ${px(16.75)} ${pz(15)}
                  L ${px(16.75)} ${pz(30.75)}
                  L ${px(16.75)} ${pz(34.75)}
                  L ${px(-4.75)} ${pz(34.75)}
                  Z
                `}
                fill={fin.beamFill}
                stroke={fin.slabBorder}
                strokeWidth="1.5"
              />
              {showZones && (
                <g opacity="0.9">
                  {/* West 4' overhang */}
                  <rect x={px(-4.75)} y={pz(-0.75)} width={4 * S} height={35.5 * S} fill="url(#oh-hatch)" />
                  {/* South 4' overhang */}
                  <rect x={px(-0.75)} y={pz(30.75)} width={17.5 * S} height={4 * S} fill="url(#oh-hatch)" />
                  {/* East 4' overhang along SW loft */}
                  <rect x={px(12.75)} y={pz(15)} width={4 * S} height={15.75 * S} fill="url(#oh-hatch)" />
                </g>
              )}

              {/* Open Sky / +11' Bedroom Roof (SE Quadrant — lower level!) */}
              <rect
                x={px(16.85)}
                y={pz(15.1)}
                width={8.9 * S}
                height={15.65 * S}
                fill="#EEF2F6"
                stroke="#CBD5E1"
                strokeDasharray="4 3"
              />
              <text
                x={px(21.3)}
                y={pz(22.2)}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill="#64748B"
              >
                +11′ Roof
              </text>
              <text
                x={px(21.3)}
                y={pz(23.5)}
                textAnchor="middle"
                fontSize="8.5"
                fill="#94A3B8"
              >
                (S5 Bedroom below)
              </text>

              {/* Main Inner Top Ceiling Bays (+19'7" Soffit) */}
              {/* Bay 1: Entrance 20' Hall */}
              <rect
                x={px(0)}
                y={pz(0)}
                width={12 * S}
                height={15 * S}
                fill={fin.slabFill}
                stroke={fin.slabBorder}
                strokeWidth="1.2"
              />
              {/* Bay 2: S3 Mezzanine Room */}
              <rect
                x={px(12)}
                y={pz(0)}
                width={13 * S}
                height={15 * S}
                fill={fin.slabFill}
                stroke={fin.slabBorder}
                strokeWidth="1.2"
              />
              {/* Bay 3: SW Kitchen Loft */}
              <rect
                x={px(0)}
                y={pz(15)}
                width={12 * S}
                height={15 * S}
                fill={fin.slabFill}
                stroke={fin.slabBorder}
                strokeWidth="1.2"
              />

              {/* Subtle dashed reference of Moon-Arch oak divider below S3 */}
              <line
                x1={px(18.0)}
                y1={pz(0)}
                x2={px(18.0)}
                y2={pz(8.5)}
                stroke="#9A6B40"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                opacity="0.65"
              />
              <text
                x={px(17.7)}
                y={pz(1.3)}
                textAnchor="end"
                fontSize="7.2"
                fontFamily="JetBrains Mono, monospace"
                fill="#8B5A2B"
              >
                Moon-Arch
              </text>

              {/* Thick Wall/Beam Centerlines */}
              <line x1={px(12)} y1={pz(0)} x2={px(12)} y2={pz(15)} stroke="#475569" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.5" />
              <line x1={px(0)} y1={pz(15)} x2={px(12)} y2={pz(15)} stroke="#475569" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.5" />

              {/* Keep-Out Zone: NE 1,000 L OHT Bearing Pad (Solid RCC!) */}
              {showZones && (
                <g>
                  <rect
                    x={px(20.1)}
                    y={pz(0.2)}
                    width={4.8 * S}
                    height={4.8 * S}
                    fill="url(#keepout-hatch)"
                    stroke="#DC2626"
                    strokeWidth="1.4"
                    rx="3"
                  />
                  <text
                    x={px(22.5)}
                    y={pz(2.3)}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="#991B1B"
                  >
                    OHT 1,000 L
                  </text>
                  <text
                    x={px(22.5)}
                    y={pz(3.4)}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#B91C1C"
                  >
                    SOLID RCC
                  </text>

                  {/* Column C1 Pad */}
                  <rect
                    x={px(11.1)}
                    y={pz(14.1)}
                    width={1.8 * S}
                    height={1.8 * S}
                    fill="#FCA5A5"
                    fillOpacity="0.45"
                    stroke="#DC2626"
                    strokeWidth="1.1"
                  />
                  <text
                    x={px(12)}
                    y={pz(15.25)}
                    textAnchor="middle"
                    fontSize="7"
                    fontWeight="700"
                    fill="#991B1B"
                  >
                    C1
                  </text>

                  {/* Overhang keep-out label */}
                  <text
                    x={px(-2.75)}
                    y={pz(17)}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#475569"
                    transform={`rotate(-90 ${px(-2.75)} ${pz(17)})`}
                  >
                    4′ OVERHANG · SOLID RCC ONLY
                  </text>
                </g>
              )}

              {/* Solid 2'×2' Fan Collar Pads (when keep-out shown) */}
              {showZones && (
                <g opacity="0.65">
                  <rect x={px(5.0)} y={pz(6.5)} width={2.0 * S} height={2.0 * S} fill="none" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 2" />
                  <rect x={px(17.5)} y={pz(optionId === 'halo' ? 7.6 : 6.6)} width={2.0 * S} height={2.0 * S} fill="none" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 2" />
                  <rect x={px(5.0)} y={pz(21.5)} width={2.0 * S} height={2.0 * S} fill="none" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 2" />
                </g>
              )}

              {/* Subtle rib guide lines for Option B (Aligned Grid) */}
              {optionId === 'grid' && (
                <g stroke={fin.slabBorder} strokeWidth="0.6" strokeDasharray="2 3" opacity="0.6">
                  {[2.2, 4.1, 6.0, 7.9, 9.8].map((x) => (
                    <line key={`gx-${x}`} x1={px(x)} y1={pz(0.9)} x2={px(x)} y2={pz(29.1)} />
                  ))}
                  {[14.3, 16.4, 18.5, 20.6, 22.7].map((x) => (
                    <line key={`sx-${x}`} x1={px(x)} y1={pz(0.9)} x2={px(x)} y2={pz(14.1)} />
                  ))}
                </g>
              )}

              {/* Subtle circle guide for Option C (Halo Ring) */}
              {optionId === 'halo' && (
                <g fill="none" stroke="#BB683D" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55">
                  <circle cx={px(6.0)} cy={pz(7.5)} r={3.1 * S} />
                  <circle cx={px(18.5)} cy={pz(8.6)} r={3.0 * S} />
                  <rect x={px(3.0)} y={pz(18.4)} width={6.0 * S} height={8.2 * S} rx="6" />
                </g>
              )}

              {/* Terracotta Clay Pots! */}
              {pots.map((p, idx) => (
                <g key={idx}>
                  <circle
                    cx={px(p.x)}
                    cy={pz(p.z)}
                    r={(p.d / 2) * S}
                    fill="url(#potGrad)"
                    stroke={fin.potShadow}
                    strokeWidth="0.8"
                  />
                  {/* Soft specular inner bowl highlight */}
                  <circle
                    cx={px(p.x) - 0.1 * S}
                    cy={pz(p.z) - 0.08 * S}
                    r={(p.d / 2) * S * 0.56}
                    fill="#D47B52"
                    opacity="0.28"
                  />
                </g>
              ))}

              {/* Bay Titles */}
              <g fontSize="8.8" fontWeight="700" fill={fin.labelText} opacity="0.9">
                <text x={px(6.0)} y={pz(14.3)} textAnchor="middle">
                  {lang === 'en' ? `20′ Hall (${counts.hall} pots)` : `20′ हॉल (${counts.hall} बर्तन)`}
                </text>
                <text x={px(18.5)} y={pz(14.3)} textAnchor="middle">
                  {lang === 'en' ? `S3 Room (${counts.s3} pots)` : `S3 कमरा (${counts.s3} बर्तन)`}
                </text>
                <text x={px(6.0)} y={pz(29.3)} textAnchor="middle">
                  {lang === 'en' ? `SW Loft (${counts.loft} pots)` : `SW लॉफ्ट (${counts.loft} बर्तन)`}
                </text>
              </g>

              {/* Fans, Lights & Solar Conduit Overlay */}
              {showLights && (
                <g>
                  {/* 3 Ceiling Fan Hooks */}
                  {[
                    { x: 6.0, z: 7.5, label: 'EN-F1' },
                    { x: 18.5, z: optionId === 'halo' ? 8.6 : 7.6, label: 'S3-F1' },
                    { x: 6.0, z: 22.5, label: 'LOFT' },
                  ].map((f) => (
                    <g key={f.label} transform={`translate(${px(f.x)}, ${pz(f.z)})`}>
                      <circle r="7.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
                      <line x1="-5" y1="0" x2="5" y2="0" stroke="#92400E" strokeWidth="1.4" />
                      <line x1="0" y1="-5" x2="0" y2="5" stroke="#92400E" strokeWidth="1.4" />
                      <text y="15.5" textAnchor="middle" fontSize="6.8" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#92400E">
                        {f.label}
                      </text>
                    </g>
                  ))}

                  {/* Interior recessed lights in solid perimeter bands */}
                  {[
                    [1.0, 1.0],
                    [10.9, 1.0],
                    [1.0, 13.8],
                    [13.3, 1.0],
                    [13.3, 13.8],
                    [23.8, 13.8],
                    [1.0, 16.3],
                    [10.9, 28.8],
                    // Exterior RF-L1..L4 under 4' U-overhang
                    [-2.75, 4.0],
                    [-2.75, 24.0],
                    [6.0, 32.75],
                    [14.75, 24.0],
                  ].map(([lx, lz], i) => (
                    <circle
                      key={`lt-${i}`}
                      cx={px(lx)}
                      cy={pz(lz)}
                      r="3.2"
                      fill="#FDE68A"
                      stroke="#B45309"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Solar conduit sleeve at S0 */}
                  <rect x={px(19.0)} y={pz(-0.4)} width="9" height="9" rx="2" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1" />
                  <text x={px(19.3)} y={pz(-0.95)} textAnchor="middle" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#0369A1" fontWeight="600">
                    SOLAR 32–40 mm
                  </text>
                </g>
              )}

              {/* Outer Dimensions */}
              <text x={px(12.5)} y={pz(-1.85)} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#475569">
                25′0″ Main Width (N Wall S0)
              </text>
              <text x={px(6)} y={pz(35.8)} textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#64748B">
                + 4′ West / South / East Overhangs (Solid RCC)
              </text>
            </svg>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#4B5563]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#B45333] border border-[#5C2615]" />
              {lang === 'en' ? 'Exposed terracotta pot (6″/8″/10″)' : 'टेराकोटा बर्तन (6″/8″/10″)'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs border border-[#DC2626] bg-[#FEE2E2]" />
              {lang === 'en' ? 'Solid RCC keep-out (OHT, C1, fan pads)' : 'ठोस कंक्रीट (OHT, C1, पंखा पैड)'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDE68A] border border-[#B45309]" />
              {lang === 'en' ? 'Recessed lights in solid border' : 'ठोस बॉर्डर में लाइट पॉइंट'}
            </span>
          </div>
        </div>

        {/* Right: Looking-Up Visual Mood Preview + Specs + Cross-Section */}
        <div className="lg:col-span-5 p-4 sm:p-5 space-y-5 bg-[#FAFBFD]/60">
          {/* Looking-Up Perspective Card */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#141619]">
                <Eye className="h-4 w-4 text-[#BB683D]" />
                <span>
                  {lang === 'en' ? 'Looking-Up Ceiling Feel (S3 / Hall)' : 'नीचे से ऊपर छत का लुक'}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#6B7280]">
                {counts.total} {lang === 'en' ? 'total pots' : 'कुल बर्तन'}
              </span>
            </div>

            <div
              className="relative h-[190px] w-full rounded-xl border border-[#D8DDE6] overflow-hidden shadow-inner"
              style={{ background: fin.previewBg }}
            >
              {/* Soft room wall cornice border at edges */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  boxShadow: 'inset 0 0 0 12px rgba(90, 74, 58, 0.14), inset 0 18px 34px rgba(0,0,0,0.08)',
                }}
              />
              {/* Render bay subset looking up directly into the 20' Hall bay */}
              <svg viewBox="0 0 360 190" className="w-full h-full">
                <defs>
                  <radialGradient id="domeLook" cx="38%" cy="32%" r="68%">
                    <stop offset="0%" stopColor="#D98258" />
                    <stop offset="68%" stopColor={fin.potInner} />
                    <stop offset="100%" stopColor={fin.potShadow} />
                  </radialGradient>
                </defs>
                {/* Perspective grid lines subtle */}
                {optionId === 'grid' && (
                  <g stroke="#000000" strokeOpacity="0.06" strokeWidth="1">
                    {[60, 120, 180, 240, 300].map((x) => (
                      <line key={x} x1={x} y1="14" x2={x} y2="176" />
                    ))}
                    {[52, 95, 138].map((y) => (
                      <line key={y} x1="14" y1={y} x2="346" y2={y} />
                    ))}
                  </g>
                )}
                {optionId === 'halo' && (
                  <circle
                    cx="180"
                    cy="95"
                    r="56"
                    fill="none"
                    stroke="#9A4A22"
                    strokeOpacity="0.22"
                    strokeDasharray="4 4"
                  />
                )}

                {pots
                  .filter((p) => p.bay === 'hall')
                  .map((p, i) => {
                    const cx = 24 + (p.x / 12) * 312;
                    const cy = 16 + (p.z / 15) * 158;
                    const r = p.d * 18.5;
                    return (
                      <g key={i}>
                        <ellipse
                          cx={cx}
                          cy={cy + 2}
                          rx={r + 1.5}
                          ry={r * 0.92 + 1}
                          fill="#000000"
                          opacity="0.14"
                        />
                        <circle cx={cx} cy={cy} r={r} fill="url(#domeLook)" stroke={fin.potShadow} strokeWidth="1.2" />
                        <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke="#F8D2B8" strokeOpacity="0.28" strokeWidth="0.9" />
                      </g>
                    );
                  })}

                {/* Central Matte-Black Ceiling Fan Silhouette */}
                <g transform="translate(180 95)">
                  <circle r="16" fill="#000" opacity="0.06" />
                  <line x1="-26" y1="-6" x2="26" y2="6" stroke="#1E2024" strokeWidth="4" strokeLinecap="round" />
                  <line x1="6" y1="-26" x2="-6" y2="26" stroke="#1E2024" strokeWidth="4" strokeLinecap="round" />
                  <circle r="6" fill="#2A2D32" stroke="#111315" strokeWidth="1" />
                </g>

                {/* Subtle warm perimeter downlight glows */}
                {[
                  [34, 24],
                  [326, 24],
                  [34, 166],
                  [326, 166],
                ].map(([lx, ly], i) => (
                  <g key={i}>
                    <circle cx={lx} cy={ly} r="10" fill="#FDE68A" opacity="0.35" />
                    <circle cx={lx} cy={ly} r="3.2" fill="#FFFBEB" stroke="#D97706" strokeWidth="0.8" />
                  </g>
                ))}
              </svg>
              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10.5px] font-mono text-[#374151]/85">
                <span className="bg-white/75 backdrop-blur-xs rounded px-1.5 py-0.5">
                  {fin.label[lang]}
                </span>
                <span className="bg-white/75 backdrop-blur-xs rounded px-1.5 py-0.5">
                  {meta.slabDepth}
                </span>
              </div>
            </div>
          </div>

          {/* Option Summary + Specs */}
          <div className="rounded-lg border border-[#E2E6EC] bg-white p-4 space-y-3">
            <p className="text-[13px] text-[#374151] leading-relaxed">{meta.summary[lang]}</p>
            <div className="grid grid-cols-2 gap-2.5 text-[12px]">
              <div className="rounded-md bg-[#F0FDF4] border border-[#BBF7D0] p-2.5">
                <div className="text-[#166534] font-medium">
                  {lang === 'en' ? 'Concrete Saved' : 'कंक्रीट की बचत'}
                </div>
                <div className="font-mono text-[14px] font-semibold text-[#14532D] mt-0.5">
                  {meta.concreteSaved}
                </div>
              </div>
              <div className="rounded-md bg-[#EFF6FF] border border-[#BFDBFE] p-2.5">
                <div className="text-[#1E40AF] font-medium flex items-center gap-1">
                  <ThermometerSnowflake className="h-3.5 w-3.5" />
                  {lang === 'en' ? 'Indoor Cooling' : 'गर्मी से राहत'}
                </div>
                <div className="font-mono text-[14px] font-semibold text-[#1E3A8A] mt-0.5">
                  {meta.coolingGain}
                </div>
              </div>
              <div className="rounded-md bg-[#FAFBFD] border border-[#E2E6EC] p-2.5">
                <div className="text-[#6B7280]">{lang === 'en' ? 'Mistri Effort' : 'कारीगर कार्य'}</div>
                <div className="font-semibold text-[#141619] mt-0.5">{meta.difficulty[lang]}</div>
              </div>
              <div className="rounded-md bg-[#FAFBFD] border border-[#E2E6EC] p-2.5">
                <div className="text-[#6B7280]">{lang === 'en' ? 'Pot Mix' : 'बर्तन साइज'}</div>
                <div className="font-semibold text-[#141619] mt-0.5 leading-tight">
                  {meta.potBreakdown[lang]}
                </div>
              </div>
            </div>
          </div>

          {/* Slab Cross-Section (How Mistri Casts It) */}
          <div className="rounded-lg border border-[#E2E6EC] bg-white p-3.5 space-y-2">
            <div className="text-[12px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Cross-Section: How the Clay-Pot Filler Slab Is Cast'
                : 'क्रॉस-सेक्शन: फिलर स्लैब ढलाई का सही तरीका'}
            </div>
            <svg viewBox="0 0 360 118" className="w-full h-auto" role="img" aria-label="Filler slab cross section">
              {/* Top RCC Concrete body (5.5"-6") */}
              <rect x="16" y="18" width="328" height="66" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
              {/* Top topping label */}
              <line x1="348" y1="18" x2="348" y2="44" stroke="#0F766E" strokeWidth="1.5" />
              <text x="342" y="34" textAnchor="end" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#0F766E" fontWeight="700">
                2″ RCC top cover
              </text>
              {/* Two inverted clay pots */}
              {[95, 225].map((cx) => (
                <g key={cx}>
                  <path
                    d={`M ${cx - 38} 84 C ${cx - 38} 44, ${cx + 38} 44, ${cx + 38} 84 Z`}
                    fill="#B45333"
                    stroke="#5C2615"
                    strokeWidth="1.4"
                  />
                  {/* Air pocket inside pot */}
                  <path
                    d={`M ${cx - 28} 84 C ${cx - 28} 54, ${cx + 28} 54, ${cx + 28} 84 Z`}
                    fill="#FEF3C7"
                    opacity="0.45"
                  />
                  <text x={cx} y="71" textAnchor="middle" fontSize="7.8" fill="#451A03" fontWeight="700">
                    Air gap (heat shield)
                  </text>
                  {/* Yellow tape seal at shuttering */}
                  <rect x={cx - 43} y="82" width="12" height="4" fill="#FACC15" />
                  <rect x={cx + 31} y="82" width="12" height="4" fill="#FACC15" />
                </g>
              ))}
              {/* Straight bottom rebar ribs */}
              {[38, 160, 290].map((bx) => (
                <g key={bx}>
                  <circle cx={bx} cy="75" r="3.4" fill="#1D4ED8" />
                  <circle cx={bx + 12} cy="75" r="3.4" fill="#1D4ED8" />
                </g>
              ))}
              {/* Top temperature steel */}
              <line x1="20" y1="30" x2="340" y2="30" stroke="#0F172A" strokeWidth="1.5" strokeDasharray="6 3" />
              {/* Electrical conduit in solid rib */}
              <circle cx="166" cy="54" r="4" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.6" />
              {/* Shuttering ply */}
              <rect x="16" y="84" width="328" height="10" fill="#8B5A2B" opacity="0.85" />
              <text x="180" y="108" textAnchor="middle" fontSize="8" fill="#4B5563">
                {lang === 'en'
                  ? 'PLY SHUTTERING · Yellow tape seals pot rims · Blue dots = straight rib bars · Orange = conduit'
                  : 'प्लाई शटरिंग · पीली टेप से किनारे सील · नीले डॉट = रिब सरिया · नारंगी = बिजली पाइप'}
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Site Execution Guardrails Footer */}
      <div className="border-t border-[#E2E6EC] bg-[#FAFBFD] px-5 py-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-3 text-[12.5px]">
        <div className="flex items-start gap-2.5 text-[#374151]">
          <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
          <p className="leading-snug">
            <strong className="text-[#141619]">
              {lang === 'en' ? 'Mistri rules before pouring:' : 'ढलाई से पहले ज़रूरी नियम:'}
            </strong>{' '}
            {lang === 'en'
              ? 'Soak clay pots in water 12 hrs before casting so they don’t suck moisture from wet concrete. Seal rims tightly to ply with slurry/masking tape (like the yellow tape in your photo) and tie down lightly so vibrators don’t float them.'
              : 'मिट्टी के बर्तनों को 12 घंटे पानी में भिगोएँ ताकि वे कंक्रीट का पानी न सोखें। प्लाई पर स्लरी/टेप से किनारे सील करें और हल्के से बाँधें ताकि वाइब्रेटर से वे तैर न जाएँ।'}
          </p>
        </div>
        <div className="flex items-start gap-2.5 text-[#7C2D12] bg-[#FFF7ED] border border-[#FED7AA] rounded-lg px-3 py-2">
          <AlertTriangle className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
          <p className="leading-snug">
            <strong>
              {lang === 'en' ? 'Engineer sign-off required:' : 'इंजीनियर से पुष्टि ज़रूरी:'}
            </strong>{' '}
            {lang === 'en'
              ? 'Confirm shallow pot height (3″–3.5″ max), minimum 2″ RCC topping, straight rib bar sizing, and 5.5″–6″ slab thickness for the +20′ roof before ordering pots.'
              : 'बर्तन खरीदने से पहले +20′ छत के लिए बर्तन की ऊँचाई (अधिकतम 3″–3.5″), ऊपर कम से कम 2″ ठोस कंक्रीट, रिब सरिया और 5.5″–6″ स्लैब मोटाई इंजीनियर से पास करा लें।'}
          </p>
        </div>
      </div>
    </section>
  );
}
