import { BiText, EmbeddedModuleId } from './projectData';

export interface TyingStep {
  num: string;
  title: BiText;
  detail: BiText;
  warning?: BiText;
  linkModule?: EmbeddedModuleId;
  linkTour?: string;
}

export interface BeamTyingSpec {
  id: string;
  name: BiText;
  size: string;
  level: BiText;
  cover: string;
  coverColor: 'interior' | 'exposed';
  bottom: { text: string; color: string; note?: BiText };
  top: { text: string; color: string; note?: BiText };
  extra?: BiText;
  ring: {
    size: string;
    cut: string;
    count: string;
    spacing: BiText;
  };
  keyNote: BiText;
  tourId?: string;
  hold?: boolean;
}

export interface SlabTyingSpec {
  id: string;
  name: BiText;
  level: string;
  main10: {
    dir: BiText;
    crank: BiText;
    extend: BiText;
  };
  cross8: {
    dir: BiText;
    crank: BiText;
  };
  special?: BiText;
  rotated?: boolean;
  tourId: string;
}

export interface CantileverSpec {
  id: string;
  name: BiText;
  bars: BiText;
  backLength: BiText;
  note: BiText;
  tourId: string;
}

export interface JointOrderSpec {
  id: string;
  title: BiText;
  location: BiText;
  layers: { label: BiText; color: string; text: BiText }[];
  mustCheck: BiText;
  tourId: string;
  critical?: boolean;
}

export interface MistriDoDont {
  do: BiText;
  dont: BiText;
}

export const TYING_SEQUENCE: TyingStep[] = [
  {
    num: '01',
    title: {
      en: 'Check Pillar Side & Cut One Sample Ring First',
      hi: 'पिलर की दिशा नापें और पहले 1 नमूना रिंग बनाएं',
    },
    detail: {
      en: 'Confirm which side of P1, P2, P3 is 12″ before cutting bars. Bend 1 test ring of each size (8 mm, 135° hook = 80 mm / 3¼″) and test-fit in the mold before cutting all 648 rings.',
      hi: 'सरिया काटने से पहले नापें कि P1, P2, P3 की 12″ वाली साइड किधर है। सभी 648 रिंग काटने से पहले हर साइज़ (9×9, 9×12, 9×16) का 1 नमूना रिंग बनाकर साँचे में जांच लें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'p2-joint',
  },
  {
    num: '02',
    title: {
      en: 'Tie Wall Bands & Beams with Exact Laps',
      hi: 'बीम और वॉल बैंड सही दूरी व 50d लैप के साथ बांधें',
    },
    detail: {
      en: 'First ring 50 mm (2″) from support face. Keep 100 mm ring spacing within 2.5 ft of columns/supports, alternating hook corners left/right. Laps (50d) must stay ≥ 2.5 ft clear of columns and never over doors/windows; stagger laps by 1 m.',
      hi: 'पहली रिंग कॉलम/दीवार से 50 mm (2″) पर रखें। दोनों सिरों से 2.5 फीट तक 100 mm पर रिंग और हर अगली रिंग का हुक कोना बदलें। लैप (50d) कॉलम से कम से कम 2.5 फीट दूर और दरवाज़े/खिड़की के ऊपर कभी न करें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'b5-door',
  },
  {
    num: '03',
    title: {
      en: 'Set Beam Cover Blocks & Join Heavy Crossings',
      hi: 'कवर ब्लॉक लगाएं और भारी जोड़ सही क्रम में रखें',
    },
    detail: {
      en: 'Use 40 mm (1½″) concrete cover on exposed porch beams B1/B2 & columns, and 25 mm (1″) on interior beams B3/B4/T1/B5/B6 (bottom AND both sides). Stack C1, P2 and T1–B3 layers strictly as shown below.',
      hi: 'बाहरी बरामदा बीम (B1, B2) व कॉलम में 40 mm (1½″) तथा अंदरूनी बीम (B3, B4, T1, B5, B6) में 25 mm (1″) कवर ब्लॉक तले और दोनों साइड लगाएं। C1, P2 व T1–B3 जोड़ का क्रम नीचे दिए अनुसार रखें।',
    },
    warning: {
      en: 'Keep C1 column vertical bars straight up for the +20′ floor with column ties at 100 mm inside the beam joint.',
      hi: 'C1 कॉलम के खड़े सरिये +20′ के लिए सीधे ऊपर जाएं और जोड़ के भीतर भी कॉलम की रिंग 100 mm पर बांधें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'c1-joint',
  },
  {
    num: '04',
    title: {
      en: 'Tie Slab Mesh: Bottom Layer, Alternate 45° Cranks',
      hi: 'स्लैब जाली बांधें: निचली परत व एक-छोड़-एक 45° क्रैंक',
    },
    detail: {
      en: 'Place 20 mm (¾″) cover blocks under slabs (1 per m²). Lay 10 mm main bars (short span) lowest at bottom and highest at top; 8 mm bars stay inside both layers. Crank every alternate bar at 45° (~3″ rise) — leave the bar between straight at bottom. Rotate S3c main 10 mm to N–S!',
      hi: 'स्लैब के नीचे 20 mm (¾″) कवर ब्लॉक रखें। 10 mm मेन सरिया नीचे सबसे नीचे और ऊपर सबसे ऊपर रखें; 8 mm सरिया दोनों जगह अंदर रहेगा। एक छोड़कर एक सरिया 45° (~3″ ऊँचा) क्रैंक करें; बीच वाला सीधा नीचे रहे। S3c में 10 mm मेन N–S घुमाएं!',
    },
    linkModule: 'rebar-xray',
    linkTour: 'slab-mesh',
  },
  {
    num: '05',
    title: {
      en: 'Fix Cantilevers, Stair Bend Cross & Chairs Before Pour',
      hi: 'कैंटीलीवर, सीढ़ी क्रॉस और चेयर लगाकर तख़्ते बिछाएं',
    },
    detail: {
      en: 'Tie S4, PX-T, SX-T cantilever main 10 mm bars strictly ON TOP (no crank!) on 8 mm steel chairs (83 Lot 1). At E7 stair foot, cross RA-S (top→down) and RA-K (bottom→up). Lay wooden planks to walk — never crush top steel.',
      hi: 'S4, PX-T व SX-T कैंटीलीवर के 10 mm सरिये बिना क्रैंक किए पूरी तरह ऊपर (TOP) 8 mm चेयर (83 नग) पर टिकाएं। E7 सीढ़ी के पैर पर RA-S (ऊपर→नीचे) और RA-K (नीचे→ऊपर) क्रॉस करें। चलने के लिए तख़्ते बिछाएं।',
    },
    warning: {
      en: 'MANDATORY HOLD before pour: Engineer must confirm E17 hidden beam / S8 pier, C1 joint, T1 9×12″ depth, S4 steel & S1 slab thickness (5″ vs 6″/7″).',
      hi: 'ढलाई से पहले अनिवार्य रोक: इंजीनियर से E17 हिडन बीम / S8 पिलर, C1 जोड़, T1 9×12″, S4 सरिया व S1 मोटाई (5″ बनाम 6″/7″) की मंजूरी ज़रूर लें।',
    },
    linkModule: 'rebar-xray',
    linkTour: 'stair-foot',
  },
];

export const BEAM_TYING_SPECS: BeamTyingSpec[] = [
  {
    id: 'B1',
    name: { en: 'B1 · Porch Front Beam (P3–P2–P1)', hi: 'B1 · बरामदा सामने की बीम (P3–P2–P1)' },
    size: '9 × 16″',
    level: { en: 'Drops below +8′0″ porch roof', hi: '+8′0″ छत से नीचे लटकी' },
    cover: '40 mm (1½″)',
    coverColor: 'exposed',
    bottom: { text: '3 × 12 mm', color: '#D68910', note: { en: 'Continuous P3→P1', hi: 'P3 से P1 आर-पार' } },
    top: { text: '2 × 12 mm', color: '#D68910', note: { en: 'Full-depth bend down at P3/P1', hi: 'P3/P1 पर पूरी गहराई नीचे मोड़ें' } },
    extra: {
      en: 'Over P2: +3 × 16 mm (Red) top, 5 ft each side · At P3 & P1 ends: +2 × 12 mm top (4 pcs total)',
      hi: 'P2 पर ऊपर: +3 × 16 mm (लाल) 5 फीट दोनों तरफ़ · P3 व P1 सिरों पर: +2 × 12 mm (कुल 4 नग)',
    },
    ring: {
      size: '6 × 11″',
      cut: '1.11 m',
      count: '77 nos',
      spacing: { en: '100 mm ends / 150 mm mid', hi: 'किनारे 100 mm / बीच 150 mm' },
    },
    keyNote: {
      en: 'B1 runs continuously over P2. B1 bottom 12 mm sits ON TOP of B2 bottom 16 mm bars.',
      hi: 'B1 खंभा P2 के आर-पार सीधी निकलती है। इसके नीचे के 12 mm सरिये B2 के 16 mm के ऊपर बैठते हैं।',
    },
    tourId: 'p2-joint',
  },
  {
    id: 'B2',
    name: { en: 'B2 × 3 · Porch Cross Beams (P1/P2/P3 → E0)', hi: 'B2 (3 नग) · बरामदा आड़ी बीम (खंभे से E0 दीवार)' },
    size: '9 × 16″',
    level: { en: 'Drops below +8′0″ porch roof', hi: '+8′0″ छत से नीचे लटकी' },
    cover: '40 mm (1½″)',
    coverColor: 'exposed',
    bottom: { text: '4 × 16 mm / beam', color: '#C0392B', note: { en: '12 pcs total across 3 beams (turn up 12d at ends)', hi: 'तीनों में कुल 12 नग (सिरे पर 12d ऊपर मोड़ें)' } },
    top: { text: '2 × 12 mm / beam', color: '#D68910', note: { en: '6 pcs total', hi: 'कुल 6 नग' } },
    extra: {
      en: 'Each end (pillar & E0 wall): +2 × 12 mm top (5 ft long, 12 pcs total across 3 beams)',
      hi: 'दोनों सिरों पर ऊपर: +2 × 12 mm (5 फीट, तीनों बीम मिलाकर कुल 12 नग)',
    },
    ring: {
      size: '6 × 11″',
      cut: '1.11 m',
      count: '126 nos (42×3)',
      spacing: { en: '100 mm for 4 ft ends / 150 mm mid', hi: '4 फीट सिरों तक 100 mm / बीच 150 mm' },
    },
    keyNote: {
      en: 'B2 4×16 mm bottom bars are the LOWEST layer at P1/P2/P3. Bend pillar starter bars inside under top bars.',
      hi: 'P1/P2/P3 पर B2 के 4×16 mm सबसे नीचे रहेंगे। पिलर से निकले सरिये टॉप बार के नीचे बीम में मोड़ें।',
    },
    tourId: 'p2-joint',
  },
  {
    id: 'B3',
    name: { en: 'B3 · Entrance Upstand (E0 → C1)', hi: 'B3 · प्रवेश अपस्टैंड बीम (E0 से C1)' },
    size: '9 × 12″',
    level: { en: 'Soffit +7′0″ → Top +8′0″ (upstand)', hi: 'तला +7′0″ → ऊपर +8′0″ (उठी हुई)' },
    cover: '25 mm (1″)',
    coverColor: 'interior',
    bottom: { text: '3 × 16 mm', color: '#C0392B', note: { en: 'LOWEST layer at C1 crossing', hi: 'C1 जोड़ पर सबसे नीचे' } },
    top: { text: '2 × 12 mm', color: '#D68910', note: { en: 'HIGHEST top layer at C1 crossing', hi: 'C1 जोड़ पर सबसे ऊपर' } },
    extra: {
      en: 'Carries T1 beam + S4 gallery! Place 4 EXTRA closed hanger rings in B3 (2 each side of T1).',
      hi: 'यह T1 और S4 बालकनी को उठाती है! T1 जोड़ के दोनों तरफ़ 2–2 (कुल 4) अतिरिक्त बंद रिंग डालें।',
    },
    ring: {
      size: '7 × 10″',
      cut: '1.03 m',
      count: '39 nos',
      spacing: { en: '100 mm ends / 150 mm mid (+4 hanger rings)', hi: 'किनारे 100 mm / बीच 150 mm (+4 हैंगर रिंग)' },
    },
    keyNote: {
      en: 'Soffit sits flush at +7′0″ with S2/S3 (flat ceiling); top rises 7″ above loft floor to carry S4 gallery.',
      hi: 'तला S2/S3 के साथ +7′0″ पर सीधा है; ऊपरी 7″ हिस्सा S2 से ऊपर उठकर S4 गैलरी पकड़ता है।',
    },
    tourId: 'c1-joint',
  },
  {
    id: 'B4',
    name: { en: 'B4 · Mezzanine Edge Upstand (S0 → C1)', hi: 'B4 · मेज़ानाइन किनारा अपस्टैंड (S0 से C1)' },
    size: '9 × 12″',
    level: { en: 'Soffit +7′0″ → Top +8′0″ (upstand)', hi: 'तला +7′0″ → ऊपर +8′0″ (उठी हुई)' },
    cover: '25 mm (1″)',
    coverColor: 'interior',
    bottom: { text: '2 × 16 mm', color: '#C0392B', note: { en: 'Sits ON TOP of B3 bottom bars at C1', hi: 'C1 पर B3 बॉटम के ऊपर रखें' } },
    top: { text: '2 × 12 mm', color: '#D68910', note: { en: 'Passes UNDER B3 top bars at C1', hi: 'C1 पर B3 टॉप के ठीक नीचे रखें' } },
    ring: {
      size: '7 × 10″',
      cut: '1.03 m',
      count: '43 nos',
      spacing: { en: '100 mm ends / 150 mm mid', hi: 'किनारे 100 mm / बीच 150 mm' },
    },
    keyNote: {
      en: 'No wall underneath (spans 15′ S0 to C1). Rises 7″ above S3 top as kerb edge facing entrance hall.',
      hi: 'इसके नीचे दीवार नहीं है (15′ खुला स्पैन)। S3 से 7″ ऊपर उठकर प्रवेश हॉल की तरफ़ किनारा बनाती है।',
    },
    tourId: 'c1-joint',
  },
  {
    id: 'T1',
    name: { en: 'T1 · Stair-Edge Upstand (Rev. 12 Dec)', hi: 'T1 · सीढ़ी किनारा अपस्टैंड (12 दिस. बदलाव)' },
    size: '9 × 12″',
    level: { en: 'Soffit +7′0″ → Top +8′0″ (upstand)', hi: 'तला +7′0″ → ऊपर +8′0″ (उठी हुई)' },
    cover: '25 mm (1″)',
    coverColor: 'interior',
    bottom: { text: '3 × 16 mm', color: '#C0392B', note: { en: 'Enter B3 just above B3 bottom & turn up', hi: 'B3 बॉटम के ठीक ऊपर घुसकर ऊपर मोड़ें' } },
    top: { text: '2 × 12 mm', color: '#D68910', note: { en: 'Turn down into B3 & S30 wall', hi: 'दोनों सिरों पर नीचे मोड़ें' } },
    extra: {
      en: 'At S30 back wall end: +2 × 12 mm top (4 ft). S2 slab top bars must turn UP into T1!',
      hi: 'S30 पिछली दीवार पर ऊपर: +2 × 12 mm। S2 के टॉप सरिये T1 के अंदर ऊपर मोड़ें!',
    },
    ring: {
      size: '7 × 10″',
      cut: '1.03 m',
      count: '41 nos',
      spacing: { en: '100 mm ends / 150 mm mid', hi: 'किनारे 100 mm / बीच 150 mm' },
    },
    keyNote: {
      en: 'Changed 12 Dec from hanging beam to 9×12″ upstand for flat kitchen ceiling. Engineer confirmation required.',
      hi: 'किचन की छत सीधी रखने हेतु 12 दिस. को अपस्टैंड किया गया। इंजीनियर से 12″ गहराई पक्की कराएं।',
    },
    tourId: 't1-b3',
  },
  {
    id: 'B5P',
    name: { en: 'B5 · Porch-Side (E0) & Raised S30 Landing Band', hi: 'B5 · बरामदा दीवार (E0) व उठी S30 लैंडिंग बैंड' },
    size: '9 × 16″',
    level: { en: '+6′8″ → +8′0″ (flush w/ porch roof)', hi: '+6′8″ से +8′0″ (बरामदा छत के बराबर)' },
    cover: '25 mm (1″)',
    coverColor: 'interior',
    bottom: { text: '2 × 12 mm', color: '#D68910', note: { en: 'L-bend into end columns', hi: 'सिरों पर कॉलम में L-मोड़' } },
    top: { text: '2 × 10 mm', color: '#2E7D5B' },
    extra: {
      en: 'Also acts as lintel over Main Door D1 & supports raised 8′0″ stair landing (first 7 SX-T bars crank up inside S30).',
      hi: 'D1 दरवाज़े पर लिंटेल का काम भी करता है और 8′0″ लैंडिंग उठाता है (पहली 7 SX-T सरिये इसमें ऊपर मुड़ें)।',
    },
    ring: {
      size: '7 × 14″',
      cut: '1.23 m',
      count: '48 + 5 nos',
      spacing: { en: '200 mm wall / 150 mm over D1 & S30 landing', hi: 'दीवार पर 200 mm / D1 व S30 लैंडिंग पर 150 mm' },
    },
    keyNote: {
      en: 'Never lap bars over Main Door D1 or within 2.5 ft of columns.',
      hi: 'मुख्य दरवाज़ा D1 के ऊपर या कॉलम से 2.5 फीट भीतर लैप कभी न करें।',
    },
    tourId: 'b5-door',
  },
  {
    id: 'B5M',
    name: { en: 'B5 · Mezzanine Wall Band (103 ft run)', hi: 'B5 · मेज़ानाइन दीवार बैंड (103 फीट)' },
    size: '9 × 9″',
    level: { en: '+6′8″ → +7′5″ (on 6′8″ walls)', hi: '+6′8″ से +7′5″ (सीधे दीवार पर)' },
    cover: '25 mm (1″)',
    coverColor: 'interior',
    bottom: { text: '2 × 10 mm', color: '#2E7D5B' },
    top: { text: '2 × 10 mm', color: '#2E7D5B' },
    ring: {
      size: '7 × 7″',
      cut: '0.87 m',
      count: '155 nos',
      spacing: { en: '200 mm wall / 150 mm over doors D2–D4', hi: 'दीवार पर 200 mm / दरवाज़ों (D2–D4) पर 150 mm' },
    },
    keyNote: {
      en: 'Slab sits inside top 5″. Stagger 500 mm (20″) laps on straight wall — never over openings or joints.',
      hi: 'स्लैब ऊपरी 5″ में बैठता है। 20″ (500 mm) लैप दीवार पर आगे-पीछे रखें — दरवाज़ों पर नहीं।',
    },
    tourId: 'mezz-band',
  },
  {
    id: 'B6',
    name: { en: 'B6 · Bedroom Roof Beams (Lot 2 · +11′0″)', hi: 'B6 · बेडरूम छत बीम (लॉट 2 · +11′0″)' },
    size: '9 × 12″',
    level: { en: '+10′0″ → +11′0″ on all 4 walls', hi: 'चारों दीवारों पर +10′0″ से +11′0″' },
    cover: '25 mm (1″)',
    coverColor: 'interior',
    bottom: { text: '3 × 12 mm', color: '#D68910' },
    top: { text: '2 × 12 mm', color: '#D68910' },
    ring: {
      size: '7 × 10″',
      cut: '1.03 m',
      count: '114 nos',
      spacing: { en: '150 mm everywhere', hi: 'हर जगह 150 mm पर' },
    },
    keyNote: {
      en: 'Second pour (Lot 2). Stagger 600 mm (24″) laps clear of corners and openings.',
      hi: 'दूसरी ढलाई (लॉट 2)। 24″ (600 mm) लैप कोनों व खिड़कियों से दूर रखें।',
    },
    tourId: 'b6-roof',
  },
  {
    id: 'E17',
    name: { en: 'E17 Concealed Beam (Under S3 · HOLD)', hi: 'E17 हिडन बीम (S3 के नीचे · अभी रोक)' },
    size: 'TBD',
    level: { en: 'Flush inside +7′0″–+7′5″ S3 slab', hi: 'S3 स्लैब के अंदर (सीधी छत +7′0″)' },
    cover: '20–25 mm',
    coverColor: 'interior',
    bottom: { text: 'Engineer TBD', color: '#6B7280' },
    top: { text: 'Engineer TBD', color: '#6B7280' },
    ring: {
      size: 'TBD',
      cut: 'TBD',
      count: 'TBD',
      spacing: { en: 'Pending S8 pier decision (8′ vs 15′ span)', hi: 'S8 पिलर निर्णय (8′ बनाम 15′) लंबित' },
    },
    keyNote: {
      en: 'Terracotta jali is planned under S3, so NO 9″ brick wall carries S3 if open. Do NOT tie or pour E17 concealed beam until engineer issues exact bar schedule!',
      hi: 'E17 में जाली लगनी है, इसलिए अभी इंजीनियर से हिडन बीम के सरिये और S8 पिलर का निर्णय लिए बिना E17 की बंधाई या ढलाई न करें।',
    },
    hold: true,
  },
];

export const SLAB_TYING_SPECS: SlabTyingSpec[] = [
  {
    id: 'S1',
    name: {
      en: 'S1a & S1b · Porch Roof (33′/32′/30′6″ · S1a 249 / S1b 313 sf, slanted N)',
      hi: 'S1a व S1b · बरामदा छत (33′/32′/30′6″ · S1a 249 / S1b 313 sf, तिरछी उत्तर रेखा)',
    },
    level: '+8′0″',
    main10: {
      dir: { en: 'N–S (along P3–P2–P1)', hi: 'N–S (उत्तर–दक्षिण, B1 के समानांतर)' },
      crank: { en: 'Outer edge: 2′2″ · Middle B2: 3′9″', hi: 'बाहरी सिरा: 2′2″ · बीच B2 से: 3′9″' },
      extend: { en: 'Top crosses B2 by 4′6″ into next panel', hi: 'B2 के पार 4′6″ दूसरे पैनल में जाए' },
    },
    cross8: {
      dir: { en: 'E–W (pillar to house wall)', hi: 'E–W (पूर्व–पश्चिम)' },
      crank: { en: '2′3″ from both support centres', hi: 'दोनों सिरों से 2′3″' },
    },
    special: {
      en: 'Confirm 5″ vs 6″/7″ thickness with engineer. Check if optional 3×3′ top corner mesh (SUG-C, 37 kg) is added at 4 outer corners.',
      hi: 'इंजीनियर से 5″ बनाम 6″/7″ मोटाई पक्की करें। चारों बाहरी कोनों पर 3×3′ जाली (SUG-C, 37 kg) लगाने की पुष्टि करें।',
    },
    tourId: 'slab-mesh',
  },
  {
    id: 'S2',
    name: { en: 'S2 · Kitchen Loft (T1 → E12)', hi: 'S2 · किचन मचान (T1 से E12)' },
    level: '+7′5″',
    main10: {
      dir: { en: 'E–W (short span)', hi: 'E–W (पूर्व–पश्चिम, छोटी दिशा)' },
      crank: { en: '1′3″ from both support centres', hi: 'दोनों सिरों से 1′3″' },
      extend: { en: 'Turns UP into T1 upstand top layer', hi: 'T1 अपस्टैंड में ऊपर मुड़ता है' },
    },
    cross8: {
      dir: { en: 'N–S', hi: 'N–S (उत्तर–दक्षिण)' },
      crank: { en: '2′2″ from both support centres', hi: 'दोनों सिरों से 2′2″' },
    },
    special: {
      en: 'S4-A anchor bars (16×10 mm) sit in S2 top layer running 4′7″ back from B3.',
      hi: 'S4-A (16×10 mm) सरिये B3 से 4′7″ अंदर S2 की ऊपरी परत में जाते हैं।',
    },
    tourId: 't1-b3',
  },
  {
    id: 'S3a',
    name: { en: 'S3a · Passage West (B4 → E17)', hi: 'S3a · पैसेज पश्चिमी भाग (B4 से E17)' },
    level: '+7′5″',
    main10: {
      dir: { en: 'E–W', hi: 'E–W (पूर्व–पश्चिम)' },
      crank: { en: 'B4 edge: 1′0″ · E17 edge: 1′3″', hi: 'B4 से: 1′0″ · E17 से: 1′3″' },
      extend: { en: 'Top crosses E17 by 1′6″ into S3b/S3c', hi: 'E17 के पार 1′6″ आगे जाए' },
    },
    cross8: {
      dir: { en: 'N–S', hi: 'N–S (उत्तर–दक्षिण)' },
      crank: { en: '2′2″ from both ends', hi: 'दोनों सिरों से 2′2″' },
    },
    special: {
      en: '26 Dec site note: S3 is poured as ONE single slab (229.1 sq ft, 13′ wide; B5-SB cast earlier, B5-KB 9½″ deep). Sub-panel bar directions kept for engineer reference.',
      hi: '26 दिसम्बर साइट नोट: S3 को एक ही स्लैब (229.1 sq ft, 13′ चौड़ा; B5-SB पहले ढला, B5-KB 9½″) के रूप में ढाला गया है। ये दिशाएँ इंजीनियर संदर्भ हेतु रखी हैं।',
    },
    tourId: 'mezz-band',
  },
  {
    id: 'S3b',
    name: { en: 'S3b · Store Room Loft (E17 → E25)', hi: 'S3b · स्टोर रूम मचान (E17 से E25)' },
    level: '+7′5″',
    main10: {
      dir: { en: 'E–W', hi: 'E–W (पूर्व–पश्चिम)' },
      crank: { en: 'E17 edge: 2′0″ · E25 wall: 1′2″', hi: 'E17 से: 2′0″ · E25 दीवार से: 1′2″' },
      extend: { en: 'Crosses E17 by 2′5″ into S3a', hi: 'E17 के पार 2′5″ S3a में जाए' },
    },
    cross8: {
      dir: { en: 'N–S', hi: 'N–S (उत्तर–दक्षिण)' },
      crank: { en: 'S0 wall: 1′2″ · S8 wall: 2′0″ (crosses 2′5″ into S3c)', hi: 'S0 से: 1′2″ · S8 से: 2′0″ (S3c में 2′5″ पार)' },
    },
    special: {
      en: '26 Dec site note: Part of the single S3 slab (not split on site). Store measured 10′11″ deep; east side 19′3″ meas. vs 18′6″ on straight slant.',
      hi: '26 दिसम्बर साइट नोट: यह एक ही S3 स्लैब का हिस्सा है। स्टोर गहराई 10′11″ मापी गई; पूर्वी सिरा 19′3″ बनाम 18′6″ तिरछी रेखा।',
    },
    tourId: 'mezz-band',
  },
  {
    id: 'S3c',
    name: { en: 'S3c · Passage East (S8 → S15) — ROTATED!', hi: 'S3c · पैसेज पूर्वी भाग (S8 से S15) — दिशा घूमी!' },
    level: '+7′5″',
    main10: {
      dir: { en: 'N–S (short 7′ span — NOT E–W!)', hi: 'N–S (छोटी 7′ दिशा — E–W नहीं!)' },
      crank: { en: 'S8 edge: 1′9″ · S15 wall: 1′0″', hi: 'S8 से: 1′9″ · S15 दीवार से: 1′0″' },
      extend: { en: 'Crosses S8 by 2′1″ into S3b', hi: 'S8 के पार 2′1″ S3b में जाए' },
    },
    cross8: {
      dir: { en: 'E–W', hi: 'E–W (पूर्व–पश्चिम)' },
      crank: { en: 'E17 edge: 2′0″ · E25 wall: 1′2″ (crosses 2′5″ into S3a)', hi: 'E17 से: 2′0″ · E25 से: 1′2″ (S3a में 2′5″ पार)' },
    },
    special: {
      en: 'Watch closely! S3c is the only S3 zone where 10 mm main steel runs North–South instead of East–West. 26 Dec site note: S3 is poured as ONE continuous slab (229.1 sq ft).',
      hi: 'ध्यान रखें! S3c अकेला हिस्सा है जहाँ 10 mm मेन सरिया उत्तर–दक्षिण (N–S) बिछेगा। 26 दिसम्बर नोट: साइट पर S3 एक ही लगातार स्लैब (229.1 sq ft) है।',
    },
    rotated: true,
    tourId: 'mezz-band',
  },
  {
    id: 'S5',
    name: { en: 'S5 · Bedroom Roof (Lot 2 · 13′ span)', hi: 'S5 · बेडरूम छत (लॉट 2 · 13′ स्पैन)' },
    level: '+11′0″',
    main10: {
      dir: { en: 'E–W', hi: 'E–W (पूर्व–पश्चिम)' },
      crank: { en: '1′10″ from both support centres', hi: 'दोनों सिरों से 1′10″' },
      extend: { en: 'All 4 edges outer: turn top leg down into B6', hi: 'चारों किनारे बाहरी: टॉप सिरा B6 में नीचे मोड़ें' },
    },
    cross8: {
      dir: { en: 'N–S', hi: 'N–S (उत्तर–दक्षिण)' },
      crank: { en: '2′2″ from both ends', hi: 'दोनों सिरों से 2′2″' },
    },
    tourId: 'b6-roof',
  },
];

export const CANTILEVER_SPECS: CantileverSpec[] = [
  {
    id: 'S4',
    name: { en: 'S4 Gallery (+8′0″ · 2′7″ projection)', hi: 'S4 गैलरी (+8′0″ · 2′7″ बाहर)' },
    bars: { en: '25 × 10 mm @ 6″ TOP (S4-T)', hi: '25 नग × 10 mm @ 6″ ऊपर (S4-T)' },
    backLength: { en: 'Crosses B3 & bends down S2 side', hi: 'B3 पार कर S2 तरफ़ नीचे मुड़े' },
    note: {
      en: 'Lap with S4-A (16×10 mm from S2 top layer) inside B3 rings so S2 balances the gallery. Bottom 8 mm @ 200 is nominal.',
      hi: 'B3 रिंग के भीतर S4-A (S2 के टॉप से 16 नग) के साथ लैप करें ताकि S2 वजन संतुलित रखे।',
    },
    tourId: 's4-gallery',
  },
  {
    id: 'PX',
    name: { en: 'Porch Rear 4′ Extension (PX-T · +8′0″)', hi: 'बरामदे के पीछे 4′ छज्जा (PX-T · +8′0″)' },
    bars: { en: '34 × 10 mm @ 6″ TOP', hi: '34 नग × 10 mm @ 6″ ऊपर' },
    backLength: { en: '4′6″ back into S1b slab', hi: '4′6″ पीछे S1b स्लैब के अंदर' },
    note: {
      en: 'Hook down at outer edge. Props stay FULL 28 DAYS!',
      hi: 'बाहरी किनारे पर नीचे हुक मोड़ें। बल्लियां पूरे 28 दिन लगी रहें!',
    },
    tourId: 'roof-a',
  },
  {
    id: 'SX',
    name: { en: 'S2 Rear 4′ Walkway (SX-T · +7′5″)', hi: 'S2 के पीछे 4′ रास्ता (SX-T · +7′5″)' },
    bars: { en: '17 × 10 mm @ 6″ TOP', hi: '17 नग × 10 mm @ 6″ ऊपर' },
    backLength: { en: '4′6″ back into S2 slab', hi: '4′6″ पीछे S2 स्लैब के अंदर' },
    note: {
      en: 'First 7 bars (E0–E3⅛) crank UP inside raised S30 9×16″ band into the 8′0″ landing top layer! Leave RA-S (10 mm) & RA-K (8 mm) crossed at E7.',
      hi: 'पहली 7 सरिये (E0–E3⅛) S30 की उठी पट्टी में ऊपर क्रैंक होकर 8′0″ लैंडिंग के टॉप में जुड़ें! E7 पर RA-S व RA-K क्रॉस कर बाहर छोड़ें।',
    },
    tourId: 'stair-foot',
  },
  {
    id: 'S5L',
    name: { en: 'Bedroom Roof Landing (S5L-T · Lot 2 · +11′0″)', hi: 'बेडरूम छत लैंडिंग (S5L-T · लॉट 2 · +11′0″)' },
    bars: { en: '9 × 10 mm @ 6″ TOP', hi: '9 नग × 10 mm @ 6″ ऊपर' },
    backLength: { en: '4′6″ back into S5 slab', hi: '4′6″ पीछे S5 स्लैब के अंदर' },
    note: {
      en: 'Second pour. RA-1 from outside stair continues straight into S5L top layer.',
      hi: 'दूसरी ढलाई। बाहरी सीढ़ी की RA-1 सीधी लैंडिंग की ऊपरी परत में जाती है।',
    },
    tourId: 'roof-a',
  },
];

export const JOINT_ORDER_SPECS: JointOrderSpec[] = [
  {
    id: 'C1',
    title: { en: 'C1 Column Crossing (E12, S15) — 4 Beams', hi: 'C1 कॉलम जोड़ (E12, S15) — 4 बीम' },
    location: { en: 'Heaviest joint · Show to engineer', hi: 'सबसे भारी जोड़ · इंजीनियर को दिखाएं' },
    layers: [
      { label: { en: 'Bottom-most', hi: 'सबसे नीचे' }, color: '#C0392B', text: { en: 'B3 bottom (3 × 16 mm)', hi: 'B3 बॉटम (3 × 16 mm)' } },
      { label: { en: 'Above B3', hi: 'उसके ऊपर' }, color: '#C0392B', text: { en: 'B4 bottom (2 × 16 mm)', hi: 'B4 बॉटम (2 × 16 mm)' } },
      { label: { en: 'Below Top', hi: 'टॉप से नीचे' }, color: '#D68910', text: { en: 'B4 top (2 × 12 mm)', hi: 'B4 टॉप (2 × 12 mm)' } },
      { label: { en: 'Top-most', hi: 'सबसे ऊपर' }, color: '#D68910', text: { en: 'B3 top (2 × 12 mm)', hi: 'B3 टॉप (2 × 12 mm)' } },
    ],
    mustCheck: {
      en: '9×9″ band bars pass LOWER (at 6′8″). Run C1 vertical bars straight up for +20′ roof with column ties @ 100 mm inside the joint.',
      hi: '9×9″ बैंड की सरिया नीचे से निकलती है। C1 के खड़े सरिये +20′ के लिए सीधे ऊपर छोड़ें और जोड़ के भीतर रिंग 100 mm पर बांधें।',
    },
    tourId: 'c1-joint',
    critical: true,
  },
  {
    id: 'P2',
    title: { en: 'P2 Porch Pillar (B1 continuous, B2 stops)', hi: 'P2 बरामदा खंभा (B1 आर-पार, B2 समाप्त)' },
    location: { en: 'Outer porch front · 40 mm cover', hi: 'बाहरी बरामदा · 40 mm कवर' },
    layers: [
      { label: { en: 'Bottom-most', hi: 'सबसे नीचे' }, color: '#C0392B', text: { en: 'B2 bottom (4 × 16 mm)', hi: 'B2 बॉटम (4 × 16 mm)' } },
      { label: { en: 'Above B2', hi: 'उसके ऊपर' }, color: '#D68910', text: { en: 'B1 bottom (3 × 12 mm)', hi: 'B1 बॉटम (3 × 12 mm)' } },
      { label: { en: 'Extra Top', hi: 'ऊपरी एक्स्ट्रा' }, color: '#C0392B', text: { en: 'B1-3 (3 × 16 mm, 5′ each side)', hi: 'B1-3 (3 × 16 mm, 5′ दोनों तरफ़)' } },
    ],
    mustCheck: {
      en: 'Bend pillar starter bars into beam just below top bars. Keep pillar ties running through the joint depth.',
      hi: 'पिलर के सरिये टॉप बार के ठीक नीचे बीम में मोड़ें और पिलर की रिंग जोड़ के भीतर जारी रखें।',
    },
    tourId: 'p2-joint',
  },
  {
    id: 'T1-B3',
    title: { en: 'T1 meets B3 (Both 9×12″ Upstand)', hi: 'T1 का B3 से मिलन (दोनों 9×12″ अपस्टैंड)' },
    location: { en: 'Kitchen stair edge · 12 Dec revision', hi: 'किचन सीढ़ी किनारा · 12 दिस. बदलाव' },
    layers: [
      { label: { en: 'Inside B3', hi: 'B3 के अंदर' }, color: '#C0392B', text: { en: 'T1 bottom (3 × 16 mm) rides ABOVE B3 bottom & turns up', hi: 'T1 बॉटम (3 × 16) B3 बॉटम के ऊपर घुसकर ऊपर मुड़ें' } },
      { label: { en: 'Hanger rings', hi: 'हैंगर रिंग' }, color: '#2E86AB', text: { en: '4 EXTRA closed rings in B3 (2 each side of T1)', hi: 'B3 में 4 अतिरिक्त बंद रिंग (T1 के दोनों ओर 2–2)' } },
      { label: { en: 'S2 Slab', hi: 'S2 स्लैब' }, color: '#2E7D5B', text: { en: 'S2 cranked top bars turn UP into T1', hi: 'S2 के टॉप सरिये T1 के अंदर ऊपर मुड़ें' } },
    ],
    mustCheck: {
      en: 'Both beam soffits stay flush at +7′0″ for a flat kitchen ceiling.',
      hi: 'किचन सीलिंग सपाट रखने के लिए दोनों का तला +7′0″ पर बराबर रखें।',
    },
    tourId: 't1-b3',
    critical: true,
  },
  {
    id: 'E7',
    title: { en: 'E7 Outside Stair Foot — Crossing Bend', hi: 'E7 बाहरी सीढ़ी पैर — क्रॉस मोड़' },
    location: { en: 'Rear 4′ walkway stops at E7', hi: 'पीछे का 4′ रास्ता E7 पर रुकता है' },
    layers: [
      { label: { en: 'Top → Down', hi: 'ऊपर → नीचे' }, color: '#2E7D5B', text: { en: 'RA-S (7 × 10 mm): walkway TOP → stair SOFFIT (2′ out)', hi: 'RA-S (7 × 10): रास्ते के ऊपर → सीढ़ी के तले में (2′ बाहर)' } },
      { label: { en: 'Bottom → Up', hi: 'नीचे → ऊपर' }, color: '#2E86AB', text: { en: 'RA-K (7 × 8 mm): walkway BOTTOM → stair TOP', hi: 'RA-K (7 × 8): रास्ते के नीचे → सीढ़ी के ऊपर' } },
    ],
    mustCheck: {
      en: 'NEVER bend a continuous bar around an inside corner — under load it straightens and bursts the concrete!',
      hi: 'अंदरूनी कोने के साथ-साथ एक ही सरिया कभी न मोड़ें — लोड आने पर वह सीधा होकर कंक्रीट फाड़ देगा!',
    },
    tourId: 'stair-foot',
    critical: true,
  },
];

export const MISTRI_DO_DONTS: MistriDoDont[] = [
  {
    do: { en: '135° closed ring hooks (80 mm / 3¼″ tail), alternating corners', hi: '135° बंद रिंग हुक (80 mm / 3¼″ पूँछ), हर रिंग का कोना बदलें' },
    dont: { en: '90° short hooks — they pop open in earthquakes & upstands', hi: '90° छोटे हुक — भूकंप व अपस्टैंड लोड में खुल जाते हैं' },
  },
  {
    do: { en: 'Crank every OTHER slab bar (straight bar left at bottom)', hi: 'एक छोड़कर एक स्लैब सरिया क्रैंक करें (बीच में सीधा नीचे रहे)' },
    dont: { en: 'Cranking ALL bars — leaves zero bottom steel near beams', hi: 'सारे सरिये क्रैंक कर देना — बीम के पास नीचे कोई सरिया नहीं बचता' },
  },
  {
    do: { en: 'Keep cantilever bars (S4, PX-T, SX-T) strictly ON TOP on steel chairs', hi: 'कैंटीलीवर सरिये (S4, PX-T, SX-T) चेयर पर पूरी तरह ऊपर रखें' },
    dont: { en: 'Stepping on top steel or cranking cantilevers down', hi: 'टॉप सरिये पर पैर रखकर दबा देना या कैंटीलीवर को क्रैंक करना' },
  },
  {
    do: { en: 'Keep 50d laps ≥ 2.5 ft from columns, staggered by 1 m', hi: '50d लैप कॉलम से ≥ 2.5 फीट दूर व 1 मी आगे-पीछे रखें' },
    dont: { en: 'Lapping inside column joints or directly over doors/windows', hi: 'कॉलम जोड़ के भीतर या दरवाज़े/खिड़की के ठीक ऊपर लैप जोड़ना' },
  },
  {
    do: { en: 'Proper mortar cover blocks: 20 mm slab · 25 mm interior beam · 40 mm B1/B2/col', hi: 'असली कवर ब्लॉक: स्लैब 20mm · अंदरूनी बीम 25mm · B1/B2/कॉलम 40mm' },
    dont: { en: 'Using brick pieces, flat stones, or marble chips as spacers', hi: 'ईंट के टुकड़े, पत्थर या गिट्टी को कवर ब्लॉक बनाकर रखना' },
  },
  {
    do: { en: 'Cross starter bars at inside stair bends (kitchen & E7 outside stair)', hi: 'सीढ़ी के अंदरूनी मोड़ पर सरिये हमेशा क्रॉस करके डालें' },
    dont: { en: 'Continuous U/L-bent bar hugging the inside corner of a stair', hi: 'सीढ़ी के अंदरूनी कोने से चिपकाकर एक ही सरिया मोड़ देना' },
  },
];
