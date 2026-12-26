import { BiText } from './projectData';

export type SupportType = 'props' | 'wall' | 'cast-earlier';

export interface AsBuiltBeam {
  id: string;
  label: string;
  group: 'porch' | 'upstand' | 'wall';
  support: SupportType;
  lengthFt: number;
  lengthLabel: string;
  defaultDepthIn: number;
  widthIn: number;
  depthConfirmed?: boolean;
  note: BiText;
}

export interface AsBuiltSlabRow {
  id: string;
  name: BiText;
  topAreaSqFt: number;
  beamDeductionSqFt: number;
  beamDeductionNote: BiText;
  group: 'porch' | 'house' | 'strip';
}

export interface AsBuiltOverrides {
  ratePerSqFt: number;
  beamDepthsIn: Record<string, number>;
  s4IsWalkableSlab: boolean;
  b4HasWallUnder: boolean;
  proppedBottomFullDepth: boolean;
  includeRccStair: boolean;
  useS3MeasuredEast: boolean;
  walkwayLenFt: number;
  walkwayWidthFt: number;
}

export const AS_BUILT_BEAMS: AsBuiltBeam[] = [
  // Porch beams (all 9" wide, provisional 16" depth until 27 Dec heights arrive)
  {
    id: 'B1',
    label: 'B1 (P3–P2–P1)',
    group: 'porch',
    support: 'props',
    lengthFt: 27.5,
    lengthLabel: '27′6″',
    defaultDepthIn: 16,
    widthIn: 9,
    note: {
      en: 'Straight pillar line P3–P2–P1 (P3–P2 ≈ 12′6″, P2–P1 = 15′0″). 40 mm cover.',
      hi: 'सीधी खंभा लाइन P3–P2–P1 (P3–P2 ≈ 12′6″, P2–P1 = 15′0″)। 40 mm कवर।',
    },
  },
  {
    id: 'B2-N',
    label: 'B2-N (North)',
    group: 'porch',
    support: 'props',
    lengthFt: 18.6,
    lengthLabel: '18′7″ (18′6″ meas.)',
    defaultDepthIn: 16,
    widthIn: 9,
    note: {
      en: 'House NW corner to P3 along the slanted north line.',
      hi: 'घर के NW कोने से तिरछी उत्तरी रेखा पर P3 तक।',
    },
  },
  {
    id: 'B2-M',
    label: 'B2-M (Middle)',
    group: 'porch',
    support: 'props',
    lengthFt: 17.8,
    lengthLabel: '17′10″ (18′0″ meas.)',
    defaultDepthIn: 16,
    widthIn: 9,
    note: {
      en: 'On S15 line aligned straight with B3 and B5-SB to P2.',
      hi: 'S15 रेखा पर B3 और B5-SB की सीध में P2 तक।',
    },
  },
  {
    id: 'B2-S',
    label: 'B2-S (South)',
    group: 'porch',
    support: 'props',
    lengthFt: 17.1,
    lengthLabel: '17′1″ (17′0″ meas.)',
    defaultDepthIn: 16,
    widthIn: 9,
    note: {
      en: 'On S30 line aligned straight with B5-S to P1. Porch slab runs 3′ past B2-S.',
      hi: 'S30 रेखा पर B5-S की सीध में P1 तक। बरामदा स्लैब इससे 3′ दक्षिण तक जाता है।',
    },
  },
  {
    id: 'B5-W',
    label: 'B5-W (West Wall)',
    group: 'porch',
    support: 'wall',
    lengthFt: 30.0,
    lengthLabel: '30′0″',
    defaultDepthIn: 16,
    widthIn: 9,
    note: {
      en: 'Sits on house west wall (E0). East porch slab edge measures 33′0″ incl. 3′ strip.',
      hi: 'घर की पश्चिमी दीवार (E0) पर। पूर्व स्लैब लंबाई 33′0″ (3′ पट्टी सहित)।',
    },
  },

  // House upstand beams (on props, top +8′0″, soffit +7′0″ -> 12″ nominal)
  {
    id: 'B3',
    label: 'B3 (Hall / S2)',
    group: 'upstand',
    support: 'props',
    lengthFt: 12.5,
    lengthLabel: '12′6″',
    defaultDepthIn: 12,
    widthIn: 9,
    note: {
      en: 'S15 line between S4/Hall and S2/Stair (may match sketch 12′9″).',
      hi: 'S15 लाइन पर हॉल/S4 और S2/सीढ़ी के बीच (स्केच का 12′9″ संभव)।',
    },
  },
  {
    id: 'B4',
    label: 'B4 (Hall / S3)',
    group: 'upstand',
    support: 'props',
    lengthFt: 16.7,
    lengthLabel: '16′8″ (≈16′9″)',
    defaultDepthIn: 12,
    widthIn: 9,
    note: {
      en: 'Between 20′ Hall and S3 (likely sketch “17 Beam”). Toggle below if wall sits under B4.',
      hi: '20′ हॉल और S3 के बीच (संभवतः “17 Beam”)। नीचे दीवार हो तो टॉगल बदलें।',
    },
  },
  {
    id: 'T1',
    label: 'T1 (Stair Edge)',
    group: 'upstand',
    support: 'props',
    lengthFt: 15.0,
    lengthLabel: '15′0″',
    defaultDepthIn: 12,
    widthIn: 9,
    note: {
      en: 'Along stair edge (S2 west edge), soffit +7′0″, top +8′0″ (possibly sketch 15′5″).',
      hi: 'सीढ़ी के किनारे (S2 का पश्चिमी सिरा), बॉटम +7′0″, टॉप +8′0″।',
    },
  },

  // House wall bands (B5)
  {
    id: 'B5-N',
    label: 'B5-N (North Slant)',
    group: 'wall',
    support: 'wall',
    lengthFt: 25.7,
    lengthLabel: '25′9″ (slant)',
    defaultDepthIn: 9,
    widthIn: 9,
    note: {
      en: 'Follows single slanted north line across hall and store.',
      hi: 'हॉल और स्टोर के पार एक सीधी तिरछी उत्तरी रेखा पर।',
    },
  },
  {
    id: 'B5-E',
    label: 'B5-E (East Wall)',
    group: 'wall',
    support: 'wall',
    lengthFt: 18.5,
    lengthLabel: '18′6″ (19′3″ meas.)',
    defaultDepthIn: 9,
    widthIn: 9,
    note: {
      en: '9″ gap between straight-slant model (18′6″) and site measurement (19′3″) — to resolve.',
      hi: 'तिरछी लाइन मॉडल (18′6″) और साइट माप (19′3″) में 9″ का अंतर है — जांच बाकी।',
    },
  },
  {
    id: 'B5-KB',
    label: 'B5-KB (Kitchen/Bed)',
    group: 'wall',
    support: 'wall',
    lengthFt: 15.0,
    lengthLabel: '15′0″',
    defaultDepthIn: 9.5,
    widthIn: 9,
    depthConfirmed: true,
    note: {
      en: 'CONFIRMED as cast: 9½″ deep (26 Dec). Between kitchen loft S2 and bedroom.',
      hi: 'पक्का (26 दिसं.): ढलाई के बाद ऊँचाई 9½″। किचन S2 व बेडरूम के बीच।',
    },
  },
  {
    id: 'B5-S',
    label: 'B5-S (Kitchen South)',
    group: 'wall',
    support: 'wall',
    lengthFt: 12.5,
    lengthLabel: '12′6″',
    defaultDepthIn: 16,
    widthIn: 9,
    depthConfirmed: true,
    note: {
      en: 'CONFIRMED: same depth as porch beams (9″×16″, soffit 6′8″, top +8′0″), aligned w/ B2-S.',
      hi: 'पक्का: बरामदा बीम के बराबर गहरा (9″×16″, बॉटम 6′8″, टॉप +8′0″), B2-S की सीध में।',
    },
  },
  {
    id: 'B5-SB',
    label: 'B5-SB (S3/Bed Wall)',
    group: 'wall',
    support: 'cast-earlier',
    lengthFt: 13.0,
    lengthLabel: '13′0″',
    defaultDepthIn: 9,
    widthIn: 9,
    depthConfirmed: true,
    note: {
      en: 'EXCLUDED from this shuttering bill — already cast before the +8 ft pour (26 Dec).',
      hi: 'इस शटरिंग बिल में शामिल नहीं — यह पहले ही ढल चुका था (26 दिसं.)।',
    },
  },
];

export const DEFAULT_AS_BUILT_OVERRIDES: AsBuiltOverrides = {
  ratePerSqFt: 43,
  beamDepthsIn: Object.fromEntries(AS_BUILT_BEAMS.map((b) => [b.id, b.defaultDepthIn])),
  s4IsWalkableSlab: false,
  b4HasWallUnder: false,
  proppedBottomFullDepth: false,
  includeRccStair: false,
  useS3MeasuredEast: false,
  walkwayLenFt: 6.5,
  walkwayWidthFt: 3.0,
};

export interface AsBuiltTotals {
  // Carpet
  carpetRows: Array<{
    id: string;
    name: BiText;
    topArea: number;
    lessBeam: number;
    lessNote: BiText;
    carpet: number;
    isPorch?: boolean;
  }>;
  totalCarpet: number;
  houseCarpet: number;
  porchCarpet: number;
  // Shuttering
  slabShutterTotal: number;
  proppedBeamsShutter: number;
  wallBeamsShutter: number;
  stairShutter: number;
  totalShutter: number;
  totalBill: number;
  beamBreakdown: Array<{
    beam: AsBuiltBeam;
    depthIn: number;
    effectiveSupport: SupportType;
    sidesSqFt: number;
    bottomSqFt: number;
    totalSqFt: number;
  }>;
}

export function computeAsBuiltTotals(o: AsBuiltOverrides): AsBuiltTotals {
  const walkwayArea = +(o.walkwayLenFt * o.walkwayWidthFt).toFixed(1);
  const s3Top = o.useS3MeasuredEast ? 234.0 : 229.1; // +~5 sq ft if east side is 19′3″
  const s4Top = 37.5;
  const s4Less = o.s4IsWalkableSlab ? 5.5 : 37.5; // +~32 sq ft if walkable slab

  const carpetRows = [
    {
      id: 'S1a',
      name: { en: 'S1a · Porch north', hi: 'S1a · बरामदा उत्तर' },
      topArea: 249.3,
      lessBeam: 0,
      lessNote: { en: '—', hi: '—' },
      carpet: 249.3,
      isPorch: true,
    },
    {
      id: 'S1b',
      name: { en: 'S1b · Porch south (incl. 3′ strip ≈51)', hi: 'S1b · बरामदा दक्षिण (3′ पट्टी ≈51 सहित)' },
      topArea: 312.8,
      lessBeam: 0,
      lessNote: { en: '—', hi: '—' },
      carpet: 312.8,
      isPorch: true,
    },
    {
      id: 'S2',
      name: { en: 'S2 · Kitchen loft (9′×15′)', hi: 'S2 · किचन मचान (9′×15′)' },
      topArea: 135.0,
      lessBeam: 12.1,
      lessNote: { en: 'T1 + B3 + B5-S (raised)', hi: 'T1 + B3 + B5-S (उठे बीम)' },
      carpet: 122.9,
    },
    {
      id: 'S3',
      name: {
        en: o.useS3MeasuredEast
          ? 'S3 · Store + bath (single · 19′3″ E)'
          : 'S3 · Store + bath (single slab)',
        hi: o.useS3MeasuredEast
          ? 'S3 · स्टोर + बाथ (एकल · 19′3″ पूर्व)'
          : 'S3 · स्टोर + बाथ (एकल स्लैब)',
      },
      topArea: s3Top,
      lessBeam: 6.3,
      lessNote: { en: 'B4 upstand', hi: 'B4 अपस्टैंड' },
      carpet: +(s3Top - 6.3).toFixed(1),
    },
    {
      id: 'Stair',
      name: { en: 'Stair (3′6″ × ≈12′7″ to landing)', hi: 'सीढ़ी (3′6″ × ≈12′7″ लैंडिंग तक)' },
      topArea: 44.1,
      lessBeam: 5.9,
      lessNote: { en: 'T1 + B3', hi: 'T1 + B3' },
      carpet: 38.2,
    },
    {
      id: 'Landing',
      name: { en: 'Stair landing (+8′0″)', hi: 'सीढ़ी लैंडिंग (+8′0″)' },
      topArea: 8.4,
      lessBeam: 0.9,
      lessNote: { en: 'T1', hi: 'T1' },
      carpet: 7.5,
    },
    {
      id: 'Walkway',
      name: {
        en: `Walkway piece (${o.walkwayLenFt.toFixed(1)}′×${o.walkwayWidthFt.toFixed(1)}′ · +8′0″)`,
        hi: `पीछे वॉकवे (${o.walkwayLenFt.toFixed(1)}′×${o.walkwayWidthFt.toFixed(1)}′ · +8′0″)`,
      },
      topArea: walkwayArea,
      lessBeam: 0,
      lessNote: { en: '—', hi: '—' },
      carpet: walkwayArea,
    },
    {
      id: 'S4',
      name: {
        en: o.s4IsWalkableSlab
          ? 'XXXX strip (S4 · walkable slab)'
          : 'XXXX strip (S4 · as beam strip)',
        hi: o.s4IsWalkableSlab
          ? 'XXXX पट्टी (S4 · चलने योग्य स्लैब)'
          : 'XXXX पट्टी (S4 · बीम पट्टी मानकर)',
      },
      topArea: s4Top,
      lessBeam: s4Less,
      lessNote: o.s4IsWalkableSlab
        ? { en: 'B3 face only', hi: 'केवल B3 किनारा' }
        : { en: 'Whole strip (as beam)', hi: 'पूरी पट्टी (बीम)' },
      carpet: +(s4Top - s4Less).toFixed(1),
    },
  ];

  const porchCarpet = +carpetRows
    .filter((r) => r.isPorch)
    .reduce((a, b) => a + b.carpet, 0)
    .toFixed(1);
  const houseCarpet = +carpetRows
    .filter((r) => !r.isPorch)
    .reduce((a, b) => a + b.carpet, 0)
    .toFixed(1);
  const totalCarpet = +(porchCarpet + houseCarpet).toFixed(1);

  // Shuttering: slabs (×1)
  const slabShutterTotal = +(562.1 + 135.0 + s3Top + s4Top + 8.4 + walkwayArea).toFixed(1);

  const beamBreakdown = AS_BUILT_BEAMS.map((beam) => {
    const depthIn =
      typeof o.beamDepthsIn[beam.id] === 'number' && !Number.isNaN(o.beamDepthsIn[beam.id])
        ? Math.max(0, o.beamDepthsIn[beam.id])
        : beam.defaultDepthIn;
    const effectiveSupport: SupportType =
      beam.id === 'B4' && o.b4HasWallUnder ? 'wall' : beam.support;

    if (effectiveSupport === 'cast-earlier') {
      return { beam, depthIn, effectiveSupport, sidesSqFt: 0, bottomSqFt: 0, totalSqFt: 0 };
    }
    const sidesSqFt = beam.lengthFt * (depthIn / 12) * 2;
    const bottomSqFt =
      effectiveSupport === 'props'
        ? beam.lengthFt * ((o.proppedBottomFullDepth ? depthIn : beam.widthIn) / 12)
        : 0;
    return {
      beam,
      depthIn,
      effectiveSupport,
      sidesSqFt: +sidesSqFt.toFixed(1),
      bottomSqFt: +bottomSqFt.toFixed(1),
      totalSqFt: +(sidesSqFt + bottomSqFt).toFixed(1),
    };
  });

  const proppedBeamsShutter = +beamBreakdown
    .filter((r) => r.effectiveSupport === 'props')
    .reduce((a, b) => a + b.totalSqFt, 0)
    .toFixed(1);
  const wallBeamsShutter = +beamBreakdown
    .filter((r) => r.effectiveSupport === 'wall')
    .reduce((a, b) => a + b.totalSqFt, 0)
    .toFixed(1);
  const stairShutter = o.includeRccStair ? 74.0 : 0;
  const totalShutter = +(slabShutterTotal + proppedBeamsShutter + wallBeamsShutter + stairShutter).toFixed(1);
  const totalBill = Math.round(totalShutter * o.ratePerSqFt);

  return {
    carpetRows,
    totalCarpet,
    houseCarpet,
    porchCarpet,
    slabShutterTotal,
    proppedBeamsShutter,
    wallBeamsShutter,
    stairShutter,
    totalShutter,
    totalBill,
    beamBreakdown,
  };
}

export interface OpenQuestion {
  id: string;
  priority: '27-dec' | 'confirm' | 'sketch';
  text: BiText;
}

export const OPEN_QUESTIONS_26DEC: OpenQuestion[] = [
  {
    id: 'oq-depths',
    priority: '27-dec',
    text: {
      en: 'As-cast depth of each beam (coming 27 Dec): B1, B2-N, B2-M, B2-S, B5-W, B3, B4, T1, B5-N, B5-E (B5-KB = 9½″ & B5-S = 16″ already noted).',
      hi: 'हर बीम की ढलाई के बाद असली ऊँचाई (27 दिसं.): B1, B2-N, B2-M, B2-S, B5-W, B3, B4, T1, B5-N, B5-E (B5-KB = 9½″ व B5-S = 16″ दर्ज)।',
    },
  },
  {
    id: 'oq-s4',
    priority: 'confirm',
    text: {
      en: 'Is the XXXX strip (S4, 37.5 sq ft) a wide beam strip (0 carpet) or a walkable slab (+≈32 sq ft carpet), and its exact width?',
      hi: 'क्या XXXX पट्टी (S4, 37.5 sq ft) चौड़ा बीम है (0 कारपेट) या चलने योग्य स्लैब (+≈32 sq ft), और असली चौड़ाई क्या है?',
    },
  },
  {
    id: 'oq-b4-wall',
    priority: 'confirm',
    text: {
      en: 'Is there a wall under B4 (store/bath west side)? If yes, shuttering drops from ×3 to ×2 (≈ −13 sq ft ≈ −₹560).',
      hi: 'क्या B4 (स्टोर/बाथ पश्चिमी सिरा) के नीचे दीवार है? हाँ हो तो शटरिंग ×3 से ×2 हो जाएगी (≈ −13 sq ft ≈ −₹560)।',
    },
  },
  {
    id: 'oq-stair',
    priority: 'confirm',
    text: {
      en: 'Was the 13-riser kitchen stair cast in RCC in this pour (+≈74 sq ft ≈ +₹3,200 shuttering)?',
      hi: 'क्या 13-स्टेप किचन सीढ़ी इसी ढलाई में RCC से ढली थी (+≈74 sq ft ≈ +₹3,200 शटरिंग)?',
    },
  },
  {
    id: 'oq-walkway',
    priority: 'confirm',
    text: {
      en: 'Exact size of the walkway piece south of kitchen at +8′0″ (currently estimated 6′6″ × 3′ = 19.5 sq ft).',
      hi: 'किचन के दक्षिण वाले +8′0″ वॉकवे टुकड़े का सही माप (अभी अनुमानित 6′6″ × 3′ = 19.5 sq ft)।',
    },
  },
  {
    id: 'oq-landing',
    priority: 'confirm',
    text: {
      en: 'Stair landing length (drawn 2′5″) and confirm stair rises southward from the hall side.',
      hi: 'सीढ़ी लैंडिंग की लंबाई (2′5″ बनी है) और पुष्टि करें कि सीढ़ी हॉल की तरफ से दक्षिण की ओर चढ़ती है।',
    },
  },
  {
    id: 'oq-b5e',
    priority: 'confirm',
    text: {
      en: 'S3 east side (B5-E): measured 19′3″ vs 18′6″ from the straight slanted north line (9″ gap to resolve).',
      hi: 'S3 पूर्वी किनारा (B5-E): मापा गया 19′3″ बनाम सीधी तिरछी लाइन पर 18′6″ (9″ का अंतर जांचना बाकी)।',
    },
  },
  {
    id: 'oq-17in',
    priority: 'sketch',
    text: {
      en: 'Verify “17 inch” written on the hall’s east side (B4 line) and unplaced items from first sketch: 15′, 22′11″, “11”, and B1–B5 list (17′, 17′6″, 18′, 30′6″, 30′6″).',
      hi: 'हॉल के पूर्व (B4 लाइन) पर लिखा “17 inch” और पहले स्केच के अनसुलझे माप (15′, 22′11″, “11”) की पुष्टि करें।',
    },
  },
];
