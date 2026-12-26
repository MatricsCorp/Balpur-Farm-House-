export type Lang = 'en' | 'hi';

export type PovId = 'home' | 'construction' | 'wiring' | 'interior' | 'garden' | 'water';

export type EmbeddedModuleId =
  | 'plus8-3d'
  | 'house-3d'
  | 'rebar-xray'
  | 's3-drawing'
  | 'guide-6'
  | 'guide-13'
  | 'wiring-walk'
  | 'elec-3d'
  | 'elec-plans'
  | 'inside-3d'
  | 'garden-3d'
  | 'water-walk';

export interface BiText {
  en: string;
  hi: string;
}

export interface PovMeta {
  id: Exclude<PovId, 'home'>;
  step: string;
  navLabel: BiText;
  title: BiText;
  audience: BiText;
  summary: BiText;
  status: BiText;
  keyMetric: BiText;
}

export interface DocumentModule {
  id: EmbeddedModuleId;
  filePath: string;
  shortTitle: BiText;
  title: BiText;
  subtitle: BiText;
  meta: BiText;
  printable?: boolean;
  supportsTours?: boolean;
}

export interface XrayTour {
  id: string;
  label: BiText;
  summary: BiText;
  featured?: boolean;
}

export interface RebarSpec {
  dia: string;
  color: string;
  kg: number;
  bars12m: number;
  lapMm: number;
  lapIn: string;
  uses: BiText;
}

export interface ElevationZone {
  id: string;
  level: string;
  label: BiText;
  detail: BiText;
  targetModule: EmbeddedModuleId;
  targetTour?: string;
}

export interface ChecklistItem {
  id: string;
  category: BiText;
  title: BiText;
  detail: BiText;
  linkModule?: EmbeddedModuleId;
  linkTour?: string;
}

export interface DeshutteringMilestone {
  day: number;
  title: BiText;
  detail: BiText;
  critical?: boolean;
}

export const PROJECT_INFO = {
  name: {
    en: 'Balpur House',
    hi: 'बालपुर घर',
  },
  owner: {
    en: 'Upendra Das · 25 × 30 ft House + 16 × 30 ft Porch + 30 × 29 ft East Garden',
    hi: 'उपेन्द्र दास जी · 25 × 30 फीट घर + 16 × 30 फीट बरामदा + 30 × 29 फीट पूर्वी बगीचा',
  },
  revision: {
    en: 'Master Plan · Rev. 26 Dec 2026 (+8 ft Measured)',
    hi: 'मास्टर प्लान · 26 दिसं. 2026 (+8 ft माप)',
  },
};

export const POV_LIST: PovMeta[] = [
  {
    id: 'construction',
    step: '01',
    navLabel: { en: 'Construction', hi: 'निर्माण' },
    title: { en: 'Construction & Structural RCC', hi: 'निर्माण व आरसीसी संरचना' },
    audience: { en: 'Contractor, Mistri & Structural Engineer', hi: 'ठेकेदार, मिस्त्री और स्ट्रक्चरल इंजीनियर' },
    summary: {
      en: '+8 ft as-built 3D check model (slanted north wall, 25–26 Dec site measurements), live carpet area (~973 sq ft) & shuttering bill (₹43/sq ft ≈ ₹68,500), Fe500 rebar X-ray, S3 sheet & Hindi guides.',
      hi: '+8 ft असली 3D मॉडल (तिरछी उत्तरी रेखा, 25–26 दिसं. माप), लाइव कारपेट एरिया (~973 sq ft) व शटरिंग बिल (₹43/sq ft ≈ ₹68,500), सरिया X-ray, S3 शीट व हिंदी गाइड।',
    },
    status: { en: 'Phase 1 · +8 ft As-Built (26 Dec)', hi: 'चरण 1 · +8 ft माप (26 दिसं.)' },
    keyMetric: { en: '≈973 sq ft carpet · ≈₹68,500 shuttering', hi: '≈973 sq ft कारपेट · ≈₹68,500 शटरिंग' },
  },
  {
    id: 'wiring',
    step: '02',
    navLabel: { en: 'Wiring', hi: 'वायरिंग' },
    title: { en: 'Electrical & Concealed Wiring', hi: 'बिजली व कंसील्ड वायरिंग' },
    audience: { en: 'Electrician & Pre-Slab Conduit Prep', hi: 'इलेक्ट्रीशियन और स्लैब पाइप तैयारी' },
    summary: {
      en: '5′4″ eye-height see-through X-Ray wiring walkthrough, 3D phase guide, printable E-01 to E-05 plans, 20 circuits (C01–C20), Boundary Meter → Store S0 MDB/ELDB (3 kVA), 1.5 HP borewell, 1.5T AC, and future solar pipe.',
      hi: '5′4″ ऊँचाई से पारदर्शी X-Ray वायरिंग वॉकथ्रू, 3D चरण गाइड, प्रिंट योग्य E-01 से E-05 प्लान, 20 सर्किट (C01–C20), बाउंड्री मीटर → स्टोर S0 MDB/ELDB (3 kVA), 1.5 HP बोरवेल, 1.5T AC और सोलर पाइप।',
    },
    status: { en: 'Phase 2 · 6-Stage Audited Plan', hi: 'चरण 2 · 6-स्टेज ऑडिटेड प्लान' },
    keyMetric: { en: '20 Circuits (C01–C20) · 3 kVA ELDB', hi: '20 सर्किट (C01–C20) · 3 kVA ELDB' },
  },
  {
    id: 'interior',
    step: '03',
    navLabel: { en: 'Interior', hi: 'इंटीरियर' },
    title: { en: 'Interior Walk & Finishes', hi: 'इंटीरियर व फिनिशिंग' },
    audience: { en: 'Homeowner, Carpenter & Mason', hi: 'गृहस्वामी, बढ़ई और फिनिशिंग मिस्त्री' },
    summary: {
      en: 'Walk the lime-washed rooms at 5′4″ eye height in 3D, test morning/noon/evening light through terracotta jali screens, inspect the kitchen fit-out, and compare outer brick-tile cladding.',
      hi: '5′4″ ऊँचाई से पूरे घर के अंदर 3D वॉक करें, टेराकोटा जाली से धूप देखें, किचन काउंटर व चिमनी की तुलना करें और बाहरी ईंट-टाइल विकल्प चुनें।',
    },
    status: { en: 'Phase 3 · Fit-Out & Cladding', hi: 'चरण 3 · फिट-आउट व टाइल्स' },
    keyMetric: { en: '4 Jali Zones · E17 Jali Locked', hi: '4 जाली क्षेत्र · E17 जाली तय' },
  },
  {
    id: 'garden',
    step: '04',
    navLabel: { en: 'Garden', hi: 'बगीचा' },
    title: { en: 'Garden & Outdoor Pavilion', hi: 'बगीचा व बाहरी बाथरूम' },
    audience: { en: 'Landscape, Masonry & Homestead Setup', hi: 'बगीचा, बाहरी निर्माण व लेआउट' },
    summary: {
      en: 'Explore the 30 × 29 ft east garden in 3D with Dec/June sun shadows, the curved-wall bathroom pavilion over the septic tank, mushroom shed on the round tank, and 9 planting zones.',
      hi: '30 × 29 फीट पूर्वी बगीचे का 3D मॉडल, दिसंबर/जून की धूप, सेप्टिक टैंक पर बाथरूम पवेलियन, गोल टंकी पर मशरूम शेड और 9 क्यारी योजना।',
    },
    status: { en: 'Phase 4 · Site & Landscape', hi: 'चरण 4 · साइट व बागवानी' },
    keyMetric: { en: '30 × 29 ft Plot · 9 Planting Zones', hi: '30 × 29 फीट प्लॉट · 9 बागवानी क्षेत्र' },
  },
  {
    id: 'water',
    step: '05',
    navLabel: { en: 'Water', hi: 'जल प्रबंधन' },
    title: { en: 'Water Management & Harvesting', hi: 'वर्षा जल व सिंचाई प्रबंधन' },
    audience: { en: 'Plumber, Waterproofing & Annual Operations', hi: 'प्लंबर, वॉटरप्रूफिंग व वार्षिक संचालन' },
    summary: {
      en: 'See-through 3D plumbing & rainwater walkthrough, 1,454 sq ft catchment, 20,000 L + 10,000 L tanks, 1 existing + 2 additional motor pumps, 5-layer brick filter ring, 109 drippers & valves V1–V8.',
      hi: 'पारदर्शी 3D प्लंबिंग व वर्षा जल वॉकथ्रू, 1,454 वर्ग फीट छत संचयन, 20,000 L + 10,000 L टैंक, 1 मौजूदा + 2 अतिरिक्त मोटर पंप, 5-परत फ़िल्टर रिंग, 109 ड्रिपर व V1–V8 वाल्व।',
    },
    status: { en: 'Cross-Cutting · Underground to Roof', hi: 'समग्र प्रणाली · भूमिगत से छत तक' },
    keyMetric: { en: '30,000 L Storage · 109 Drippers', hi: '30,000 L भंडारण · 109 ड्रिपर' },
  },
];

export const MODULES: Record<EmbeddedModuleId, DocumentModule> = {
  'plus8-3d': {
    id: 'plus8-3d',
    filePath: '/assets/aistudio/Balpur_plus8_asbuilt_3D.html',
    shortTitle: { en: '+8 As-Built 3D', hi: '+8 असली 3D' },
    title: { en: 'As-Built +8 ft Site Check Model (25–26 Dec 2026)', hi: 'असली +8 ft साइट माप 3D मॉडल (25–26 दिसं. 2026)' },
    subtitle: {
      en: 'Slanted north wall, straight P3–P2–P1 line, 9″ beams, live arrowed dimensions & editable 27 Dec beam depths',
      hi: 'तिरछी उत्तरी रेखा, सीधी P3–P2–P1 लाइन, 9″ बीम, तीर वाले माप व 27 दिसं. की लाइव बीम ऊँचाइयाँ',
    },
    meta: { en: '3D Check · Live Sync', hi: '3D जांच · लाइव सिंक' },
  },
  'house-3d': {
    id: 'house-3d',
    filePath: '/assets/aistudio/House_3D_Preview___25___30_ft_with_16___30_porch_0e059477.html',
    shortTitle: { en: 'House 3D', hi: 'घर 3D मॉडल' },
    title: { en: 'House 3D Preview (25×30 ft + Porch)', hi: 'घर का 3D मॉडल (25×30 + बरामदा)' },
    subtitle: {
      en: 'Full shell, cutaway, structure, exploded floor levels, back stair, old house & underground tanks',
      hi: 'कटअवे, स्ट्रक्चर, अलग-अलग तल, पीछे की सीढ़ी, पुराना घर व भूमिगत टैंक',
    },
    meta: { en: '3D WebGL · 9 Camera Modes', hi: '3D मॉडल · 9 कैमरा मोड' },
  },
  'rebar-xray': {
    id: 'rebar-xray',
    filePath: '/assets/aistudio/Beam___Slab_X-ray_058d77f2.html',
    shortTitle: { en: 'Rebar X-ray 3D', hi: 'सरिया X-ray 3D' },
    title: { en: 'Beam & Slab Reinforcement X-ray', hi: 'बीम और स्लैब सरिया X-ray 3D' },
    subtitle: {
      en: 'Every Fe500 bar by diameter color, live section slicer, tap-to-inspect & 15 joint tours',
      hi: 'व्यास के रंग अनुसार हर छड़, लाइव स्लाइस कटर और 15 जॉइंट टूर',
    },
    meta: { en: '3D X-ray · 15 Guided Tours', hi: '3D X-ray · 15 गाइडेड टूर' },
    supportsTours: true,
  },
  's3-drawing': {
    id: 's3-drawing',
    filePath: '/assets/aistudio/S3_Slab__Beams__Walls___Heights_a0144578.html',
    shortTitle: { en: 'S3 Mezzanine Plan', hi: 'S3 मेज़ानाइन प्लान' },
    title: { en: 'S3 Slab, Beams, Walls & Heights Sheet', hi: 'S3 स्लैब, बीम, दीवार और ऊँचाई शीट' },
    subtitle: {
      en: 'Interactive engineering plan & W→E / N→S sections for Grid E12–E25, S0–S15',
      hi: 'ग्रिड E12–E25, S0–S15 का इंटरैक्टिव प्लान, सेक्शन और ऊँचाई तालिका',
    },
    meta: { en: 'Interactive SVG · Printable', hi: 'इंटरैक्टिव SVG · प्रिंट योग्य' },
    printable: true,
  },
  'guide-6': {
    id: 'guide-6',
    filePath: '/assets/aistudio/_______________________________6______12________2026__d0adfd92.html',
    shortTitle: { en: '6-Sheet Joint Guide (HI)', hi: 'बीम जोड़ व सीढ़ी (6 शीट)' },
    title: { en: 'Beam Joint & Stair Detailing Guide (6 Sheets · Hindi)', hi: 'बीम जोड़ और सीढ़ी विवरण गाइड (6 शीट)' },
    subtitle: {
      en: 'Color-coded A4 sheets for P2, P3, C1, T1–B3, S4, kitchen stair & outside roof stair',
      hi: 'P2, P3, C1, T1–B3, S4, किचन व बाहरी सीढ़ी के लिए 6 प्रिंट तैयार शीट',
    },
    meta: { en: '6 A4 Sheets · Hindi · Print / PDF', hi: '6 A4 शीट · हिंदी · प्रिंट / PDF' },
    printable: true,
  },
  'guide-13': {
    id: 'guide-13',
    filePath: '/assets/aistudio/_____________________13______12________2026__60467485.html',
    shortTitle: { en: '13-Sheet Site Guide (HI)', hi: 'सरिया व ढलाई गाइड (13 शीट)' },
    title: { en: 'Master Rebar & Concreting Site Guide (13 Sheets · Hindi)', hi: 'सरिया और ढलाई मास्टर गाइड (13 शीट)' },
    subtitle: {
      en: 'Complete contractor handbook: BBS, cutting plans, 648 stirrups, M25/M20 mix & curing',
      hi: 'संपूर्ण ठेकेदार पुस्तिका: BBS, कटिंग प्लान, 648 रिंग, मसाला और तराई',
    },
    meta: { en: '13 A4 Sheets · Hindi · Print / PDF', hi: '13 A4 शीट · हिंदी · प्रिंट / PDF' },
    printable: true,
  },
  'wiring-walk': {
    id: 'wiring-walk',
    filePath: '/assets/aistudio/Balpur_wiring_walkthrough_3D.html',
    shortTitle: { en: 'Wiring Walk 3D', hi: 'वायरिंग वॉक 3D' },
    title: { en: 'Whole-House Wiring Walkthrough 3D (See-Through X-Ray)', hi: 'पूरे घर का पारदर्शी वायरिंग वॉकथ्रू 3D (X-Ray)' },
    subtitle: {
      en: 'Walk at 5′4″ eye height through every room, slide wall opacity, and tap any board or conduit to trace C01–C20',
      hi: '5′4″ ऊँचाई से हर कमरे में घूमकर पारदर्शी दीवारों के आर-पार पाइप, स्विचबोर्ड और सर्किट C01–C20 जांचें',
    },
    meta: { en: 'Eye-Height 3D · X-Ray Walls · Circuit Tracer', hi: 'आँख की ऊँचाई 3D · पारदर्शी दीवार · सर्किट ट्रेसर' },
  },
  'elec-3d': {
    id: 'elec-3d',
    filePath: '/assets/aistudio/Electrical_3D___Phase_Guide___Balpur_House_579aa4af.html',
    shortTitle: { en: 'Electrical 3D', hi: 'इलेक्ट्रिकल 3D' },
    title: { en: 'Electrical 3D & 6-Stage Phase Guide', hi: 'इलेक्ट्रिकल 3D व 6-चरण गाइड' },
    subtitle: {
      en: 'Interactive X-Ray 3D points, conduits, No-Go beams/steel & Stage 1–6 filter (synced with E17 jali & V7 pump)',
      hi: 'इंटरैक्टिव X-Ray 3D पॉइंट्स, पाइप रूट, नो-गो बीम और स्टेज 1–6 फ़िल्टर (E17 जाली व V7 पंप सहित)',
    },
    meta: { en: '3D WebGL · 6 Build Stages · Tap Points', hi: '3D मॉडल · 6 निर्माण चरण · पॉइंट्स' },
  },
  'elec-plans': {
    id: 'elec-plans',
    filePath: '/assets/aistudio/Simple_Electrical_Plans___Schedule___E-01_to_E-05_0245acc3.html',
    shortTitle: { en: 'Plans E-01 to E-05', hi: 'प्लान E-01 से E-05' },
    title: { en: 'Simple Electrical Plans & Schedule (E-01 to E-05)', hi: 'सरल इलेक्ट्रिकल प्लान व सारणी (E-01 से E-05)' },
    subtitle: {
      en: 'Printable 5-sheet package: Ground & Porch, Lofts & Garden, Elevation & No-Go, SLD & C01–C20, Borewell & Point Finder',
      hi: 'प्रिंट योग्य 5 शीट पैकेज: ग्राउंड फ्लोर, लॉफ्ट व बगीचा, ऊँचाई, SLD व C01–C20, बोरवेल व मास्टर सूची',
    },
    meta: { en: '5 Printable Sheets · SLD · Master Schedule', hi: '5 प्रिंट शीट · SLD · मास्टर सूची' },
    printable: true,
  },
  'inside-3d': {
    id: 'inside-3d',
    filePath: '/assets/aistudio/Balpur_house_inside_view_6f6d2344.html',
    shortTitle: { en: 'Inside Walkthrough 3D', hi: 'इंटीरियर वॉकथ्रू 3D' },
    title: { en: 'Balpur House — Inside & Out Eye-Height 3D Walk', hi: 'बालपुर घर — 5′4″ ऊँचाई से 3D वॉकथ्रू' },
    subtitle: {
      en: 'Walk inside & out, toggle terracotta jali, test sun angles, stove corner & outer brick cladding',
      hi: 'अंदर-बाहर घूमकर देखें, जाली व धूप बदलें, किचन स्टोव और बाहरी टाइल पैटर्न जांचें',
    },
    meta: { en: 'First-Person 3D · Sun, Jali & Tile Lab', hi: 'फर्स्ट-पर्सन 3D · धूप, जाली व टाइल' },
  },
  'garden-3d': {
    id: 'garden-3d',
    filePath: '/assets/aistudio/Balpur_House__Garden_and_Bathroom_3D_e1cb372f.html',
    shortTitle: { en: 'Garden & Bath 3D', hi: 'बगीचा व बाथरूम 3D' },
    title: { en: 'Garden, Site Strata & Bathroom Pavilion 3D', hi: 'बगीचा, साइट और बाथरूम पवेलियन 3D' },
    subtitle: {
      en: 'Synced with 12 Dec outside roof stair & rear walkway · east garden, sun path, old & round tanks, bathroom styles',
      hi: '12 दिसंबर बाहरी सीढ़ी व पीछे के रास्ते सहित · पूर्वी बगीचा, धूप, पुराना व गोल टैंक और बाथरूम विकल्प',
    },
    meta: { en: '3D Diorama · Synced 12 Dec House', hi: '3D डायोरामा · 12 दिसंबर सिंक' },
  },
  'water-walk': {
    id: 'water-walk',
    filePath: '/assets/aistudio/Balpur_water_walkthrough_3D.html',
    shortTitle: { en: 'Water & RWH 3D', hi: 'जल व RWH 3D' },
    title: { en: 'Water, Plumbing, Pumps & Rainwater Harvesting 3D (X-Ray)', hi: 'जल, प्लंबिंग, पंप व वर्षा जल संचयन 3D (X-Ray)' },
    subtitle: {
      en: 'See-through X-Ray pipes from roof down-pipes → 20k L & 10k L tanks → 3 pumps → +20′ NE OHT → kitchen, bath, 109 drippers & borewell recharge',
      hi: 'छत के पाइप → 20,000 L व 10,000 L टैंक → 3 मोटर पंप → +20′ NE टंकी → किचन, बाथरूम, 109 ड्रिपर व बोरवेल रिचार्ज का 3D X-Ray',
    },
    meta: { en: 'Eye-Height 3D · 12 Pipe Loops · 3 Pumps · V1–V8', hi: 'आँख की ऊँचाई 3D · 12 पाइप लूप · 3 पंप · V1–V8' },
  },
};

export const XRAY_TOURS: XrayTour[] = [
  { id: 'whole', label: { en: 'Whole Frame', hi: 'पूरा ढांचा' }, summary: { en: 'All three slab levels & every bar', hi: 'तीनों स्लैब तल और हर सरिया' } },
  { id: 'levels', label: { en: '3 Levels', hi: '3 ऊँचाई तल' }, summary: { en: '8′0″ porch vs 7′5″ mezz vs 11′0″ roof', hi: '8′0″ बरामदा, 7′5″ मेज़ानाइन, 11′0″ छत' } },
  { id: 'c1-joint', label: { en: 'C1 Joint', hi: 'C1 कॉलम जोड़' }, summary: { en: '4 beams crossing at E12, S15 (8 layers)', hi: 'E12, S15 पर 4 बीम का मिलन (8 लेयर)' }, featured: true },
  { id: 't1-b3', label: { en: 'T1–B3 Upstand', hi: 'T1–B3 अपस्टैंड' }, summary: { en: '12 Dec change: 9×12″ upstand & 4 extra rings', hi: '12 दिसंबर बदलाव: 9×12″ अपस्टैंड व 4 रिंग' }, featured: true },
  { id: 's4-gallery', label: { en: 'S4 Gallery', hi: 'S4 बालकनी' }, summary: { en: '2′7″ cantilever at 8′0″ + S4-A tie-back', hi: '8′0″ पर 2′7″ कैंटीलीवर और S4-A टाई-बैक' }, featured: true },
  { id: 'p2-joint', label: { en: 'P2 Porch Joint', hi: 'P2 बरामदा जोड़' }, summary: { en: 'B1 continuous, B2 stops, 3×16mm top extra', hi: 'B1 आर-पार, B2 समाप्त, ऊपर 3×16mm अतिरिक्त' }, featured: true },
  { id: 'p3-corner', label: { en: 'P3 Corner', hi: 'P3 कोना' }, summary: { en: 'End support full-depth top bends & B1-4', hi: 'अंतिम सहारे पर टॉप बार मोड़ व B1-4' } },
  { id: 'slab-mesh', label: { en: 'Cranked Slab', hi: 'स्लैब क्रैंक' }, summary: { en: '1-ft slice showing 45° cranked porch steel', hi: '45° क्रैंक सरिये का 1 फीट सेक्शन' }, featured: true },
  { id: 'mezz-band', label: { en: '9×9 Band', hi: '9×9 बैंड' }, summary: { en: 'B5 mezzanine wall band on 6′8″ walls', hi: '6′8″ दीवार पर 9×9 B5 बैंड' } },
  { id: 'stair', label: { en: 'Kitchen Stair', hi: 'किचन सीढ़ी' }, summary: { en: '13 risers to 8′0″ landing + S30 raised band', hi: '8′0″ लैंडिंग तक 13 स्टेप व S30 बैंड' }, featured: true },
  { id: 'roof-a', label: { en: 'Outside Roof Stair', hi: 'बाहरी छत सीढ़ी' }, summary: { en: 'Rear 4′ cantilever walkway & 6-step stair', hi: 'पीछे 4′ कैंटीलीवर रास्ता व 6 स्टेप सीढ़ी' }, featured: true },
  { id: 'stair-foot', label: { en: 'Stair Foot Cross', hi: 'सीढ़ी पैर क्रॉस' }, summary: { en: 'RA-S (10mm) & RA-K (8mm) bend crossing', hi: 'RA-S व RA-K सरिये का अंदरूनी क्रॉस मोड़' }, featured: true },
  { id: 'almirah', label: { en: 'Shelf Wall', hi: 'अलमारी जगह' }, summary: { en: 'Two 4′6″ bedroom–loft openings under B6', hi: 'B6 के नीचे दो 4′6″ खुलने वाली जगह' } },
  { id: 'b5-door', label: { en: 'B5 Over Door', hi: 'दरवाज़े पर B5' }, summary: { en: '9×16″ porch-side band & 150 mm door rings', hi: '9×16″ बरामदा बैंड व 150mm रिंग' } },
  { id: 'b6-roof', label: { en: 'B6 & S5 (+11′)', hi: 'B6 व S5 (+11′)' }, summary: { en: 'Lot 2 bedroom roof beams & 13′ span slab', hi: 'लॉट 2 बेडरूम छत बीम व 13′ स्लैब' } },
];

export const REBAR_SPECS: RebarSpec[] = [
  {
    dia: '8 mm',
    color: '#2E86AB',
    kg: 710,
    bars12m: 150,
    lapMm: 400,
    lapIn: '16″',
    uses: {
      en: '648 beam stirrups (135° hooks), slab distribution steel, RA-K / RA-L stair ties',
      hi: '648 बीम रिंग (135° हुक), स्लैब डिस्ट्रीब्यूशन सरिया, RA-K / RA-L टाई',
    },
  },
  {
    dia: '10 mm',
    color: '#2E7D5B',
    kg: 810,
    bars12m: 109,
    lapMm: 500,
    lapIn: '20″',
    uses: {
      en: 'Slab main cranked bars, S4/PX-T/SX-T cantilever top bars, B5 9×9 bands, stairs',
      hi: 'स्लैब मुख्य क्रैंक सरिया, S4/PX-T/SX-T कैंटीलीवर टॉप, B5 बैंड, सीढ़ी',
    },
  },
  {
    dia: '12 mm',
    color: '#D68910',
    kg: 240,
    bars12m: 22,
    lapMm: 600,
    lapIn: '24″',
    uses: {
      en: 'B1 main bars, B3/B4/T1 top bars, B5 9×16″ porch-side beam, Lot 2 B6 roof beams',
      hi: 'B1 मुख्य सरिया, B3/B4/T1 टॉप, B5 9×16″ बैंड, लॉट 2 B6 बेडरूम बीम',
    },
  },
  {
    dia: '16 mm',
    color: '#C0392B',
    kg: 210,
    bars12m: 11,
    lapMm: 800,
    lapIn: '32″',
    uses: {
      en: 'B2 bottom (4 bars), P2 top extra (B1-3), B3/B4/T1 heavy bottom tension bars',
      hi: 'B2 बॉटम (4 छड़), P2 टॉप एक्स्ट्रा (B1-3), B3/B4/T1 मुख्य बॉटम सरिया',
    },
  },
];

export const ELEVATION_ZONES: ElevationZone[] = [
  {
    id: 'upper-roof',
    level: '+20′0″',
    label: { en: 'Future Upper Roof + 4′ U-Overhang', hi: 'भविष्य की ऊपरी छत + 4′ छज्जा' },
    detail: {
      en: 'Cast later over loft walls; C1 column bars extend straight up for the lift.',
      hi: 'बाद की ढलाई के लिए; C1 कॉलम के सरिये सीधे ऊपर निकलेंगे।',
    },
    targetModule: 'house-3d',
  },
  {
    id: 'bedroom-roof',
    level: '+11′0″',
    label: { en: 'S5 Bedroom Roof & B6 Beams (Lot 2)', hi: 'S5 बेडरूम छत व B6 बीम (लॉट 2)' },
    detail: {
      en: '13′ span east–west slab, 37 bags cement, open terrace slab reached via outside stair (no overhead tank).',
      hi: '13′ स्पैन स्लैब, 37 बोरी सीमेंट, खुली छत जिस पर बाहरी सीढ़ी से रास्ता है (बिना टंकी)।',
    },
    targetModule: 'rebar-xray',
    targetTour: 'b6-roof',
  },
  {
    id: 'porch-level',
    level: '+8′0″',
    label: { en: 'S1a/b Porch, S4 Strip, T1 Top, Landing & Walkway', hi: 'S1a/b बरामदा, S4, T1 टॉप, लैंडिंग व वॉकवे' },
    detail: {
      en: 'Confirmed 26 Dec: Porch 562.1 sq ft (33′ E / 32′ M / 30′6″ W, incl. 3′ strip), walkway south of kitchen, stair landing & B5-S (9″×16″) all flush at +8′0″.',
      hi: '26 दिसं. पुष्ट: बरामदा 562.1 sq ft (33′ पूर्व / 32′ मध्य / 30′6″ पश्चिम, 3′ पट्टी सहित), वॉकवे, लैंडिंग व B5-S (9″×16″) सभी +8′0″ पर समतल।',
    },
    targetModule: 'plus8-3d',
  },
  {
    id: 'mezz-level',
    level: '+7′5″',
    label: { en: 'S2 Kitchen Loft & Single S3 Slab', hi: 'S2 किचन मचान व एकल S3 स्लैब' },
    detail: {
      en: 'S2 is 9′×15′ (135 sq ft, B5-S stands 7″ above south edge). S3 is ONE single slab (not S3b/S3c): 13′ wide, store 10′11″, 229.1 sq ft (east 18′6″ slant vs 19′3″ meas.).',
      hi: 'S2 = 9′×15′ (135 sq ft, दक्षिण में B5-S 7″ ऊपर)। S3 एकल स्लैब है (S3b/S3c नहीं): 13′ चौड़ा, स्टोर 10′11″, 229.1 sq ft (पूर्व 18′6″ बनाम 19′3″ माप)।',
    },
    targetModule: 'plus8-3d',
  },
  {
    id: 'band-soffit',
    level: '+6′8″',
    label: { en: 'B5 Wall Bands (B5-KB 9½″ · B5-S 16″ · B5-SB earlier)', hi: 'B5 वॉल बैंड (B5-KB 9½″ · B5-S 16″ · B5-SB पुराना)' },
    detail: {
      en: '26 Dec site check: all beams 9″ wide. B5-KB cast at 9½″; B5-S matches porch depth (16″); B5-SB was cast earlier (excluded from shuttering bill). Remaining depths due 27 Dec.',
      hi: '26 दिसं. जांच: सभी बीम 9″ चौड़े। B5-KB = 9½″; B5-S = 16″ (बरामदे बराबर); B5-SB पहले ढला था। बाकी बीम की ऊँचाइयाँ 27 दिसं. को मिलेंगी।',
    },
    targetModule: 'plus8-3d',
  },
  {
    id: 'plinth-level',
    level: '+0′0″ / −2′0″',
    label: { en: 'House Plinth (+0′0″) & Open Porch / Garden (−2′0″)', hi: 'घर प्लिंथ (+0′0″) और बरामदा / बगीचा (−2′0″)' },
    detail: {
      en: 'Terrazzo house floor, old tank under passage, borewell under porch, garden at −2′5″.',
      hi: 'टेराज़ो फ़र्श, पैसेज के नीचे पुराना टैंक, बरामदे के नीचे बोरवेल, बगीचा −2′5″ पर।',
    },
    targetModule: 'house-3d',
  },
];

export const PRE_POUR_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-1',
    category: { en: '12 Dec Revision', hi: '12 दिसंबर बदलाव' },
    title: {
      en: 'Verify T1 is cast as a 9 × 12″ upstand (soffit 7′0″, top 8′0″)',
      hi: 'T1 बीम 9 × 12″ अपस्टैंड में बंधा है (बॉटम 7′0″, टॉप 8′0″)',
    },
    detail: {
      en: '3 × 16 mm bottom bars enter B3 just over B3 bottom steel and turn up; 4 extra closed rings placed in B3 around T1.',
      hi: 'T1 के 3×16mm बॉटम सरिये B3 के बॉटम के ठीक ऊपर घुसकर ऊपर मुड़ें; B3 में जोड़ के दोनों तरफ 4 अतिरिक्त बंद रिंग हों।',
    },
    linkModule: 'rebar-xray',
    linkTour: 't1-b3',
  },
  {
    id: 'chk-2',
    category: { en: '12 Dec Revision', hi: '12 दिसंबर बदलाव' },
    title: {
      en: 'Kitchen stair landing raised to +8′0″ with S30 9 × 16″ band',
      hi: 'किचन सीढ़ी की लैंडिंग +8′0″ पर और S30 पर 9 × 16″ उठा बैंड',
    },
    detail: {
      en: '13 risers of ~7.4″; 7 SX-T cantilever top bars crank up inside S30 into the 8′0″ landing top layer; 3′3″ E0 roof door flush at 8′0″.',
      hi: '13 राइज़र (~7.4″); 7 SX-T सरिये S30 बैंड के अंदर क्रैंक होकर लैंडिंग के टॉप में जुड़ें; E0 दरवाज़ा 8′0″ पर समतल।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'stair',
  },
  {
    id: 'chk-3',
    category: { en: '12 Dec Revision', hi: '12 दिसंबर बदलाव' },
    title: {
      en: 'Outside roof stair starter bars (RA-S & RA-K) left protruding at E7',
      hi: 'बाहरी छत सीढ़ी के RA-S (10mm) व RA-K (8mm) सरिये E7 से बाहर निकले हों',
    },
    detail: {
      en: 'Rear 4′ walkway stops at E7. RA-S (top layer → down) and RA-K (bottom layer → up) must cross at the bend, never follow the inside corner.',
      hi: 'पीछे का 4′ रास्ता E7 पर रुकता है। RA-S (टॉप→नीचे) और RA-K (बॉटम→ऊपर) मोड़ पर क्रॉस करें, अंदरूनी कोना न पकड़ें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'stair-foot',
  },
  {
    id: 'chk-4',
    category: { en: 'Joints & Steel', hi: 'जोड़ व सरिया' },
    title: {
      en: 'C1 column joint bar stacking & 100 mm confining ties',
      hi: 'C1 कॉलम जोड़ पर 8-लेयर क्रम और 100 mm पर रिंग',
    },
    detail: {
      en: 'B3 bottom (16 mm) lowest, B4 bottom on top; B3 top uppermost. Column vertical bars run straight up for +20′ lift with ties at 100 mm inside joint.',
      hi: 'B3 बॉटम (16mm) सबसे नीचे, उस पर B4; टॉप में B3 सबसे ऊपर। कॉलम के सरिये सीधे ऊपर जाएं और जोड़ के भीतर 100mm पर रिंग रहें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'c1-joint',
  },
  {
    id: 'chk-5',
    category: { en: 'Joints & Steel', hi: 'जोड़ व सरिया' },
    title: {
      en: 'All 648 beam stirrups have 135° hooks (80 mm tail) & tight end spacing',
      hi: 'सभी 648 बीम रिंग में 135° हुक (80 mm पूँछ) और किनारों पर घनी दूरी',
    },
    detail: {
      en: 'First ring 50 mm from support face; 100 mm (90 mm strict IS 13920) within 2.5 ft of supports, alternating hook corners.',
      hi: 'पहली रिंग सहारे से 50 mm पर; सहारे से 2.5 फीट तक 100 mm पर रिंग और हुक के कोने बारी-बारी से बदलें।',
    },
    linkModule: 'guide-13',
  },
  {
    id: 'chk-6',
    category: { en: 'Cantilevers', hi: 'कैंटीलीवर सुरक्षा' },
    title: {
      en: 'S4 gallery & rear 4′ cantilever bars (PX-T, SX-T) held strictly on TOP',
      hi: 'S4 बालकनी व पीछे 4′ कैंटीलीवर (PX-T, SX-T) के सरिये पूरी तरह ऊपर (TOP) रहें',
    },
    detail: {
      en: 'Main 10 mm @ 150 mm runs 4′6″ back into interior slab on sturdy steel chairs (83 Lot 1 chairs). Never let workers step down top steel.',
      hi: 'मुख्य 10mm @ 150mm सरिये अंदरूनी स्लैब में 4′6″ अंदर तक मजबूत चेयर पर टिकें। ढलाई में इन पर पैर रखकर नीचे न दबाएं।',
    },
    linkModule: 'rebar-xray',
    linkTour: 's4-gallery',
  },
  {
    id: 'chk-7',
    category: { en: 'Slabs & Cranks', hi: 'स्लैब व क्रैंक' },
    title: {
      en: 'Porch & mezzanine 45° slab cranks + SUG-C porch corner top mesh',
      hi: 'बरामदा व मेज़ानाइन स्लैब में 45° क्रैंक + बरामदे के कोनों में SUG-C जाली',
    },
    detail: {
      en: 'Alternate bars crank at span/7 (outer) and span/4 (over B2, extending 4′6″). Confirm if optional 37 kg 10 mm corner mesh (SUG-C) is added.',
      hi: 'एक छोड़कर एक सरिया span/7 (बाहरी) और span/4 (B2 पर 4′6″ आगे) पर क्रैंक हो। चारों बाहरी कोनों पर SUG-C जाली की पुष्टि करें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'slab-mesh',
  },
  {
    id: 'chk-8',
    category: { en: 'Joints & Steel', hi: 'जोड़ व सरिया' },
    title: {
      en: '50d staggered laps clear of columns (≥ 2.5 ft) & never over openings',
      hi: '50d लैप कॉलम से कम से कम 2.5 फीट दूर और दरवाज़े/खिड़की के ऊपर नहीं',
    },
    detail: {
      en: '8 mm: 400 mm (16″), 10 mm: 500 mm (20″), 12 mm: 600 mm (24″), 16 mm: 800 mm (32″). Close rings to 150 mm along every lap.',
      hi: '8mm: 16″, 10mm: 20″, 12mm: 24″, 16mm: 32″। लैप की पूरी लंबाई पर रिंग 150mm की दूरी पर बांधें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'b5-door',
  },
  {
    id: 'chk-9',
    category: { en: 'Cover & Levels', hi: 'कवर व लेवल' },
    title: {
      en: 'Cover blocks fixed: 20 mm slabs, 25 mm interior beams (B3–B6, T1), 40 mm porch beams (B1, B2) & columns',
      hi: 'कवर ब्लॉक लगे हों: स्लैब 20mm, अंदरूनी बीम (B3–B6, T1) 25mm, बरामदा बीम (B1, B2) व कॉलम 40mm',
    },
    detail: {
      en: 'Per 13-sheet guide (Sheets 8, 10, 12): exposed porch beams B1/B2 & columns need 40 mm cover. Also verify with engineer whether 15 × 16 ft porch slab S1 stays 5″ or increases to 6″/7″ before pour; never use brickbats or stone chips.',
      hi: '13-शीट गाइड (शीट 8, 10, 12) के अनुसार बाहरी बरामदा बीम B1/B2 व कॉलम में 40mm कवर ज़रूरी है। ढलाई से पहले इंजीनियर से S1 बरामदा स्लैब (15×16 फीट) की 5″ बनाम 6″/7″ मोटाई भी पक्की करें; ईंट या गिट्टी न लगाएं।',
    },
    linkModule: 'guide-13',
  },
  {
    id: 'chk-10',
    category: { en: 'Shuttering & Conduit', hi: 'शटरिंग व बिजली पाइप' },
    title: {
      en: '7″ step shuttered cleanly + E17/S8 check & slab conduits fixed',
      hi: '+8′0″ व +7′5″ 7″ स्टेप जांच + E17/S8 पुष्टि व स्लैब बिजली पाइप फिट हों',
    },
    detail: {
      en: 'Check water-level across B1/B2/B5 (+8′0″) and S2/S3 soffit (+7′0″). OPEN engineer check: S3 drawing & Rebar X-ray still show the 9″ E17 brick wall baseline (no concealed-beam rebar size/count yet) and the S8 pier (8′+7′ vs 15′ span) is unresolved — obtain engineer bar detail before casting S3 or removing props.',
      hi: 'वॉटर लेवल से +8′0″ व +7′0″ जांचें। खुली इंजीनियर जांच: S3 शीट व X-ray में अभी 9″ E17 ईंट दीवार वाला मॉडल है (हिडन बीम का सरिया आकार/संख्या तय नहीं) और S8 पिलर (8′+7′ बनाम 15′ स्पैन) अनिर्णीत है — S3 ढलाई या बल्ली खोलने से पहले इंजीनियर से विवरण लें।',
    },
    linkModule: 's3-drawing',
  },
  {
    id: 'chk-11',
    category: { en: 'Concrete Mix', hi: 'मसाला व माप' },
    title: {
      en: '1′ × 1′ × 15″ (35 L) batching box ready for M25 & M20 mixes',
      hi: '1′ × 1′ × 15″ (35 लीटर) माप बक्सा M25 व M20 मसाले के लिए तैयार',
    },
    detail: {
      en: 'M25 (columns/beams): 1 bag cement : 1 box sand : 2 boxes aggregate (~22–24 L water). M20 (slabs): 1 : 1.5 : 3 (~25–27 L water).',
      hi: 'M25 (कॉलम/बीम): 1 बोरी सीमेंट : 1 बक्सा रेत : 2 बक्सा गिट्टी। M20 (स्लैब): 1 : 1.5 : 3। पानी सीमित रखें।',
    },
    linkModule: 'guide-13',
  },
  {
    id: 'chk-12',
    category: { en: 'Pour Execution', hi: 'ढलाई तैयारी' },
    title: {
      en: 'Needle vibrator (+ spare), wet clean formwork & continuous pour plan',
      hi: 'नीडल वाइब्रेटर (+ बैकअप), साफ गीली शटरिंग और लगातार ढलाई योजना',
    },
    detail: {
      en: 'Pour beams first (especially C1, P2, T1–B3 joints) with 40 mm needle vibrator, then monolithic slab. Do not create cold joints at mid-span.',
      hi: 'पहले बीम (विशेषकर C1, P2, T1–B3) में वाइब्रेटर चलाएं, फिर साथ में स्लैब डालें। बीच स्पैन में ढलाई कभी न रोकें।',
    },
    linkModule: 'guide-13',
  },
  {
    id: 'chk-13',
    category: { en: 'Engineer Sign-Off', hi: 'इंजीनियर स्वीकृति' },
    title: {
      en: 'Mandatory structural engineer check: C1 joint, T1 upstand, S4 cantilever, E17/S8 & S1 thickness',
      hi: 'स्ट्रक्चरल इंजीनियर से अनिवार्य जांच: C1 जोड़, T1 अपस्टैंड, S4 बालकनी, E17/S8 व S1 मोटाई',
    },
    detail: {
      en: 'Per 13-sheet guide (Sheets 11–12): obtain engineer sign-off on C1 4-beam crossing, T1 9×12″ upstand into B3, S4 top cantilever bars, E17 hidden-beam steel / S8 pier (keep E17 props intact if already cast), and S1 porch slab thickness (5″ vs 6″/7″) prior to pour.',
      hi: '13-शीट गाइड (शीट 11–12) के अनुसार ढलाई से पहले C1 कॉलम जोड़, T1 9×12″ अपस्टैंड, S4 कैंटीलीवर टॉप सरिया, E17 हिडन बीम / S8 पिलर (यदि ढलाई हो चुकी हो तो बल्लियां न खोलें) और S1 मोटाई (5″ बनाम 6″/7″) इंजीनियर से पास कराएं।',
    },
    linkModule: 'guide-13',
  },
];

export const DESHUTTERING_MILESTONES: DeshutteringMilestone[] = [
  {
    day: 2,
    title: { en: 'Beam Side Shutters & Step Risers', hi: 'बीम के साइड पल्ले और सीढ़ी राइज़र' },
    detail: {
      en: 'Remove vertical side boards gently without jarring green concrete; begin ponding water on slabs.',
      hi: 'बीम के बगल के पल्ले सावधानी से खोलें और स्लैब पर क्यारियां बनाकर पानी भरना शुरू करें।',
    },
  },
  {
    day: 5,
    title: { en: 'Slab Soffit Plates (Keep Props Tight)', hi: 'स्लैब प्लेट खोलें (बल्लियां लगी रहें)' },
    detail: {
      en: 'Only if re-propping immediately without disturbing load paths; safest to keep props undisturbed in Dec winter.',
      hi: 'दिसंबर की ठंड में सुरक्षित यही है कि बल्लियां बिल्कुल न हिलाएं।',
    },
  },
  {
    day: 10,
    title: { en: 'S2 & S3 Mezzanine Slab Props', hi: 'S2 और S3 मेज़ानाइन स्लैब की बल्लियां' },
    detail: {
      en: 'Shorter interior spans (S2/S3) props may be eased if PPC curing has been continuous.',
      hi: 'लगातार तराई के बाद अंदरूनी छोटे स्पैन (S2/S3) की बल्लियां खोली जा सकती हैं।',
    },
  },
  {
    day: 14,
    title: { en: 'Minimum Curing Checkpoint', hi: 'न्यूनतम 14 दिन तराई पूरी' },
    detail: {
      en: 'Standard OPC minimum; continue to Day 21 for December cold temperatures & PPC cement.',
      hi: 'सामान्य न्यूनतम सीमा; दिसंबर की ठंड और PPC सीमेंट में 21 दिन तक तराई जारी रखें।',
    },
  },
  {
    day: 21,
    title: { en: 'S1 Porch Slab, B1–B4, T1 Props & Full Winter Curing', hi: 'S1 बरामदा स्लैब, B1–B4, T1 बल्ली व 21 दिन तराई पूर्ण' },
    detail: {
      en: 'Mandatory 21-day wait for slender 5″ porch slab (15×16 ft) and main beams in December/PPC.',
      hi: 'दिसंबर/PPC में 5″ पतले S1 बरामदा स्लैब (15×16 फीट) और मुख्य बीम के लिए पूरे 21 दिन रुकना अनिवार्य है।',
    },
    critical: true,
  },
  {
    day: 28,
    title: { en: 'S4 Gallery & Rear 4′ Cantilever Props (PX-T / SX-T)', hi: 'S4 बालकनी व पीछे 4′ कैंटीलीवर की बल्लियां' },
    detail: {
      en: 'Never remove cantilever props early! Wait full 28 days for S4 gallery and rear 4 ft porch/walkway extensions.',
      hi: 'कैंटीलीवर की बल्लियां जल्दी बिल्कुल न खोलें! S4 बालकनी और पीछे के 4′ छज्जे के लिए पूरे 28 दिन प्रतीक्षा करें।',
    },
    critical: true,
  },
];

export const CONCRETE_MIX_GUIDE = [
  {
    grade: 'M25',
    ratio: '1 : 1 : 2',
    where: { en: 'Columns, B1–B6 Beams, T1 Upstand, Cantilevers', hi: 'कॉलम, B1–B6 बीम, T1 अपस्टैंड, कैंटीलीवर' },
    cement: { en: '1 bag (50 kg)', hi: '1 बोरी (50 kg)' },
    sand: { en: '1 box (35 L)', hi: '1 बक्सा (35 L)' },
    agg: { en: '2 boxes (70 L)', hi: '2 बक्सा (70 L)' },
    water: '22–24 L',
  },
  {
    grade: 'M20',
    ratio: '1 : 1.5 : 3',
    where: { en: 'S1, S2, S3, S5 Slabs & Stair Waist', hi: 'S1, S2, S3, S5 स्लैब व सीढ़ी वेस्ट' },
    cement: { en: '1 bag (50 kg)', hi: '1 बोरी (50 kg)' },
    sand: { en: '1.5 boxes (52.5 L)', hi: '1.5 बक्सा (52.5 L)' },
    agg: { en: '3 boxes (105 L)', hi: '3 बक्सा (105 L)' },
    water: '25–27 L',
  },
];

export const COVER_SPECS = [
  { member: { en: 'Slabs & Stairs (S1–S5)', hi: 'स्लैब व सीढ़ी (S1–S5)' }, cover: '20 mm', inch: '¾″' },
  { member: { en: 'Interior Beams & Bands (B3–B6, T1)', hi: 'अंदरूनी बीम व बैंड (B3–B6, T1)' }, cover: '25 mm', inch: '1″' },
  { member: { en: 'Exposed Porch Beams (B1, B2)', hi: 'बाहरी बरामदा बीम (B1, B2)' }, cover: '40 mm', inch: '1½″' },
  { member: { en: 'Columns & Pillars (C1, P1–P3)', hi: 'कॉलम व पिलर (C1, P1–P3)' }, cover: '40 mm', inch: '1½″' },
];
