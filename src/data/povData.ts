import { BiText } from './projectData';

/* ==================== WIRING & ELECTRICAL POV (Audited Basis) ==================== */
export interface WiringZone {
  id: string;
  zone: BiText;
  ceiling: string;
  timing: 'pre-slab' | 'wall-chase' | 'outdoor';
  preSlabConduit: BiText;
  circuitsAndPoints: BiText;
  caution: BiText;
}

export interface ElectricalStage {
  stage: number;
  color: string;
  title: BiText;
  timing: BiText;
  summary: BiText;
}

export interface ElectricalCircuit {
  id: string;
  desc: BiText;
  board: 'ELDB' | 'MDB' | 'Boundary';
  cable: string;
  protection: string;
  inverter: 'Yes' | 'No' | 'Optional';
}

export const ELECTRICAL_STAGES: ElectricalStage[] = [
  {
    stage: 1,
    color: '#2563EB',
    title: { en: 'Pour 1 Slabs (S1–S4)', hi: 'पोर 1 स्लैब (S1–S4)' },
    timing: { en: 'Before Lot 1 concrete', hi: 'लॉट 1 ढलाई से पहले' },
    summary: {
      en: '20 mm FRLS ceiling boxes in Porch S1a/b, Kitchen S2, Entrance/Store/Passage S3, Gallery S4 + vertical sleeves in S3b (Store S0), E25 & S15. Photo before pour!',
      hi: 'S1a/b बरामदा, S2 किचन, S3 स्टोर/पैसेज और S4 में 20 mm बॉक्स + स्टोर S0 (S3b), E25 व S15 में वर्टिकल स्लीव। ढलाई से पहले फोटो लें!',
    },
  },
  {
    stage: 2,
    color: '#D97706',
    title: { en: 'Brick Wall Chasing', hi: 'ईंट दीवार कटिंग (झिरी)' },
    timing: { en: 'Before plastering', hi: 'प्लास्टर से पहले' },
    summary: {
      en: 'Mount 36M MDB + 12W ELDB + 3 kVA Inverter on Store North Wall S0 (X=19.2–20.7, west of Store NE door DS); add Guest Wash Basin mirror light (PS-WB1) on solid S8; mount ST-SW1/PS-SW1 on solid S0/S15 clear of E17 jali; core 1.5T AC sleeve on South Wall S30 at Y=+8′9″.',
      hi: 'स्टोर की उत्तरी दीवार S0 (X=19.2–20.7, उत्तरी-पूर्वी दरवाज़े DS के पश्चिम) पर 36M MDB + 12W ELDB + इन्वर्टर; ठोस S8 दीवार पर गेस्ट वॉश बेसिन मिरर लाइट (PS-WB1); E17 जाली से दूर S0/S15 पर स्विचबोर्ड; दक्षिणी दीवार S30 में +8′9″ पर 1.5T AC स्लीव।',
    },
  },
  {
    stage: 3,
    color: '#0D9488',
    title: { en: 'Pour 2 Bedroom Roof (S5)', hi: 'पोर 2 बेडरूम छत (S5)' },
    timing: { en: 'Before Lot 2 (+11′)', hi: 'लॉट 2 (+11′) से पहले' },
    summary: {
      en: 'Cast centered BR-F1 fan box & 4-corner # crisscross recessed profile feeds (BR-PL1/PL2) in S5 middle core, dropping into Stage 2 vertical sleeves. Keep slab conduits clear of 3×3 ft SUG-C2 corners & outside stair waist.',
      hi: 'S5 के मध्य भाग में सेंटर्ड BR-F1 पंखा बॉक्स व 4-कोनों की # क्रिसक्रॉस प्रोफ़ाइल लाइट फीड (BR-PL1/PL2) डालें। स्लैब पाइप 3×3′ SUG-C2 कोनों और बाहरी सीढ़ी वेस्ट से दूर रखें।',
    },
  },
  {
    stage: 4,
    color: '#7C3AED',
    title: { en: '+20′ Upper Roof & Lofts', hi: '+20′ ऊपरी छत व लॉफ्ट' },
    timing: { en: 'Before +20′ slab pour', hi: '+20′ छत ढलाई से पहले' },
    summary: {
      en: 'Entrance 20′ lights/fan hook, S2/S3 loft drops, 4 overhang lights (RF-L1–L4) under +19′7″ soffit, and empty 32–40 mm Solar conduit straight down S0 to Store Inverter.',
      hi: '20′ हॉल लाइट/पंखा हुक, S2/S3 लॉफ्ट, +19′7″ छज्जे में 4 लाइटें (RF-L1–L4) और +20′ छत से स्टोर इन्वर्टर तक 32–40 mm खाली सोलर पाइप।',
    },
  },
  {
    stage: 5,
    color: '#16A34A',
    title: { en: 'Boundary, 1.5HP Bore & Garden', hi: 'बाउंड्री, 1.5HP बोरवेल व बगीचा' },
    timing: { en: 'After backfill & site walls', hi: 'भराव व बाहरी दीवार के बाद' },
    summary: {
      en: 'IP65 Boundary Meter (63A DP + SPD) → armoured trench to MDB (2C×16 mm² if ≤5 kW 1-Ph; 4-core if >5 kW 3-Ph); 1.5 HP Borewell DOL starter (4 mm²); Covered Path, Fired Brick Bath (no geyser), Tank Sump & Mushroom Shed.',
      hi: 'IP65 बाउंड्री मीटर → आर्मर्ड ट्रेंच (≤5 kW 1-फेज पर 2C×16 mm²; >5 kW 3-फेज पर 4-कोर); 1.5 HP बोरवेल स्टार्टर (4 mm²); कवर्ड पाथ, बाथरूम (बिना गीज़र), संप पंप व मशरूम शेड।',
    },
  },
  {
    stage: 6,
    color: '#475569',
    title: { en: 'Wire Pull, DBs & Testing', hi: 'तार खींचना, DB व जांच' },
    timing: { en: 'Before handover', hi: 'हैंडओवर से पहले' },
    summary: {
      en: 'Pull FRLSH Cu (Brown=P, Blue=N, Green/Yellow=E); terminate MDB/ELDB/3 kVA Inverter with anti-backfeed; verify IR, earth pits, 30 mA RCBO trip, 1.5 HP borewell & 1.5T AC.',
      hi: 'FRLSH कॉपर वायर खींचें (ब्राउन/ब्लू/ग्रीन); MDB/ELDB/इन्वर्टर जोड़ें; अर्थिंग, 30 mA RCBO ट्रिप, 1.5 HP बोरवेल व 1.5T AC टेस्ट करें।',
    },
  },
];

export const ELECTRICAL_CIRCUITS: ElectricalCircuit[] = [
  { id: 'C01', desc: { en: 'Entrance 20′ Lights, Under-S3a/S4 & Fan', hi: 'प्रवेश 20′ लाइट, S3a/S4 व पंखा' }, board: 'ELDB', cable: '1.5 mm² (+1.5E)', protection: '10A MCB/RCBO', inverter: 'Yes' },
  { id: 'C02', desc: { en: 'Kitchen S2 Cast-in Profile Lights, 4 COB Spots & 2 Table Projectors (No Fan / No Pendant)', hi: 'किचन S2 प्रोफ़ाइल लाइट, 4 COB स्पॉट व 2 टेबल प्रोजेक्टर (बिना पंखा/पेंडेंट)' }, board: 'ELDB', cable: '1.5 mm² (+1.5E)', protection: '10A MCB/RCBO', inverter: 'Yes' },
  { id: 'C03', desc: { en: 'Bedroom Lights, Bedside Sconces & Ceiling Fan', hi: 'बेडरूम लाइट, बेडसाइड व सीलिंग फैन' }, board: 'ELDB', cable: '1.5 mm² (+1.5E)', protection: '10A MCB/RCBO', inverter: 'Yes' },
  { id: 'C04', desc: { en: 'Store, Passage & Guest Wash Basin Lights (ST-L1, PS-L1/L2, PS-WB1)', hi: 'स्टोर, पैसेज व गेस्ट वॉश बेसिन लाइट (ST-L1, PS-L1/L2, PS-WB1)' }, board: 'ELDB', cable: '1.5 mm² (+1.5E)', protection: '10A MCB/RCBO', inverter: 'Yes' },
  { id: 'C05', desc: { en: 'Porch 8 Ceiling Lights, 3 Pillar Lights & 2 Fans', hi: 'बरामदा 8 लाइट, 3 पिलर लाइट व 2 पंखे' }, board: 'ELDB', cable: '1.5 mm² (+1.5E)', protection: '10A MCB/RCBO', inverter: 'Yes' },
  { id: 'C06', desc: { en: 'S2/S3 Lofts, S4 Gallery & Internal Stair Lights', hi: 'S2/S3 लॉफ्ट, S4 बालकनी व सीढ़ी लाइट' }, board: 'ELDB', cable: '1.5 mm² (+1.5E)', protection: '10A MCB/RCBO', inverter: 'Yes' },
  { id: 'C07', desc: { en: 'Essential Sockets (Wi-Fi Router, CCTV, Store/Pass)', hi: 'आवश्यक सॉकेट (वाई-फाई, CCTV, स्टोर/पैसेज)' }, board: 'ELDB', cable: '2.5 mm² (+1.5E)', protection: '16A MCB/RCBO', inverter: 'Yes' },
  { id: 'C08', desc: { en: 'Bedroom Bedside/TV & Loft S2/S3 Utility Sockets', hi: 'बेडरूम बेडसाइड/TV व लॉफ्ट सॉकेट' }, board: 'ELDB', cable: '2.5 mm² (+1.5E)', protection: '16A MCB/RCBO', inverter: 'Yes' },
  { id: 'C09', desc: { en: 'Kitchen Countertop 6A/16A (KT-S1–S3, Purifier)', hi: 'किचन काउंटर 6A/16A सॉकेट (KT-S1–S3)' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '16A 30mA RCBO', inverter: 'No' },
  { id: 'C10', desc: { en: 'Refrigerator Dedicated Point on E12 (KT-R1)', hi: 'फ्रिज समर्पित पॉइंट E12 पर (KT-R1)' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '16A 30mA RCBO', inverter: 'Optional' },
  { id: 'C11', desc: { en: 'Microwave / OTG Dedicated Point (KT-MW1)', hi: 'माइक्रोवेव / OTG समर्पित पॉइंट' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '16A 30mA RCBO', inverter: 'No' },
  { id: 'C12', desc: { en: 'Induction Cooktop Dedicated 20A (KT-IN1)', hi: 'इंडक्शन कुकटॉप 20A समर्पित (KT-IN1)' }, board: 'MDB', cable: '4.0 mm² (+2.5E)', protection: '20A DP RCBO', inverter: 'No' },
  { id: 'C13', desc: { en: 'Kitchen Chimney / Exhaust Point (KT-CH1)', hi: 'किचन चिमनी / एग्जॉस्ट पॉइंट' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '10A/16A RCBO', inverter: 'No' },
  { id: 'C14', desc: { en: 'Bedroom 1.5 Ton Split AC @ South Wall S30 +8′9″ (BR-AC1)', hi: 'बेडरूम 1.5 टन AC (दक्षिणी दीवार S30 +8′9″ पर)' }, board: 'MDB', cable: '4.0 mm² (+2.5E)', protection: '20A Type-C DP RCBO', inverter: 'No' },
  { id: 'C15', desc: { en: '1.5 HP Borewell Motor + DOL Starter (PW-BW1)', hi: '1.5 HP बोरवेल मोटर + DOL स्टार्टर' }, board: 'MDB', cable: '4.0 mm² (+2.5E)', protection: '20A Type-C RCBO', inverter: 'No' },
  { id: 'C16', desc: { en: 'Old-Tank Garden Pump via V7 · 0.5 HP (PS-P1)', hi: 'पुरानी टंकी V7 गार्डन पंप · 0.5 HP' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '16A Type-C RCBO*', inverter: 'No' },
  { id: 'C17', desc: { en: 'Covered Path, Garden Lights & Bath Pavilion (No Geyser)', hi: 'कवर्ड पाथ, बगीचा व बाथरूम (बिना गीज़र)' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '16A 30mA RCBO', inverter: 'No' },
  { id: 'C18', desc: { en: 'Porch IP55 Sockets & +20′ U-Overhang Roof Lights', hi: 'बरामदा IP55 सॉकेट व +20′ छज्जा लाइटें' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '16A 30mA RCBO', inverter: 'No' },
  { id: 'C19', desc: { en: 'Round Tank Sump Pump (GD-P1) & Mushroom Shed (GD-MS1)', hi: 'गोल टंकी संप पंप व मशरूम शेड' }, board: 'MDB', cable: '2.5 mm² (+1.5E)', protection: '16A Type-C RCBO', inverter: 'No' },
  { id: 'C20', desc: { en: 'Future Gate Motor / Boundary Light Reserve', hi: 'भविष्य का गेट मोटर / बाउंड्री रिज़र्व' }, board: 'Boundary', cable: '2.5 mm² Armoured', protection: '16A 30mA RCBO', inverter: 'No' },
];

export const WIRING_ZONES: WiringZone[] = [
  {
    id: 'w-porch',
    zone: { en: 'Open Porch (16 × 30 ft) & 1.5 HP Borewell', hi: 'खुला बरामदा (16 × 30 फीट) व 1.5 HP बोरवेल' },
    ceiling: '+8′0″ (9′7″ clear)',
    timing: 'pre-slab',
    preSlabConduit: {
      en: 'Stage 1: Cast 8 bay lights (PC-L1–L8) + 2 fan boxes (PC-F1/F2) in S1a/S1b middle core; loop inside slab so conduit never crosses B2 beam (Z=15) or SUG-C 3×3′ corners.',
      hi: 'स्टेज 1: S1a/S1b स्लैब में 8 लाइटें व 2 फैन बॉक्स; B2 बीम (Z=15) व SUG-C 3×3′ कोनों से पूरी तरह बचाएं।',
    },
    circuitsAndPoints: {
      en: 'C05 (ELDB): Porch lights, 2 fans, 3 pillar lights (surface clip on P1–P3); C18 (MDB): 2 IP55 sockets; C15 (MDB): 1.5 HP Borewell (4 mm², 20A Type-C RCBO, dry DOL starter on E0); P3 CCTV.',
      hi: 'C05: बरामदा लाइट, 2 पंखे, 3 पिलर लाइट (बिना कटिंग); C18: 2 IP55 सॉकेट; C15: 1.5 HP बोरवेल (4 mm², 20A C-RCBO, E0 पर सूखा DOL स्टार्टर)।',
    },
    caution: {
      en: 'Porch floor is −2′0″ (9′7″ clear under S1). NEVER chase RCC pillars P1–P3 or drill B1/B2 beams; mount borewell DOL starter dry above splash zone.',
      hi: 'बरामदा फर्श −2′0″ (9′7″ क्लियर) है। RCC पिलर P1–P3 या B1/B2 बीम को कभी न काटें।',
    },
  },
  {
    id: 'w-hall',
    zone: { en: 'Entrance Hall (+20′ Void) & Under-S3a / S4', hi: 'प्रवेश हॉल (+20′ ऊँचाई) व S3a / S4 के नीचे' },
    ceiling: '+20′0″ / +7′0″',
    timing: 'wall-chase',
    preSlabConduit: {
      en: 'Stage 1: EN-L3/L4 in S3a soffit (≥1.5′ east of B4) & EN-L5 under S4 (clear of top bars S4-T). Stage 4: EN-L1/L2 & EN-F1 structural GI drop hook in +20′0″ roof.',
      hi: 'स्टेज 1: S3a में EN-L3/L4 व S4 के नीचे EN-L5। स्टेज 4: +20′0″ छत में EN-L1/L2 व पंखे का मजबूत GI रॉड हुक।',
    },
    circuitsAndPoints: {
      en: 'C01 (ELDB): EN-SW1 (12M) at D1 latch side (Z=8.8), accent sconce EN-D1 at +10′6″ on S0; C07 (ELDB): Elevated Wi-Fi router socket (+7′0″ on S0) + Indoor CCTV (separate 20 mm Cat6 pipe).',
      hi: 'C01: D1 के पास EN-SW1 (12M), S0 पर +10′6″ वॉल लाइट; C07: S0 पर +7′0″ वाई-फाई राउटर पॉइंट व इंडोर CCTV (अलग 20 mm Cat6 पाइप)।',
    },
    caution: {
      en: 'Main DBs are relocated to Store North wall S0 (not Entrance). Keep all vertical chases clear of C1 column (E12, S15) and 9×16″ porch B5 band.',
      hi: 'मेन DB अब स्टोर की S0 दीवार पर शिफ्ट कर दी गई है। कॉलम C1 और 9×16″ B5 बैंड को न काटें।',
    },
  },
  {
    id: 'w-kitchen',
    zone: { en: 'Kitchen & Counter (Under S2 · Flat +7′0″)', hi: 'किचन व काउंटर (S2 के नीचे · सीधा +7′0″)' },
    ceiling: '+7′0″ (Flat)',
    timing: 'pre-slab',
    preSlabConduit: {
      en: 'Stage 1: Cast 18 mm shuttering profile-light grooves (4 clean outer L-corners 6′5″ × 12′7″ + 4 floating inner bars 4′1″ × 9′6″) + 4 COB spot boxes (N, S, W twin) & 2 east ceiling projector points above the breakfast table in S2 slab before Pour 1 (clear of T1 & B3). NO fan and NO hanging lamp in kitchen!',
      hi: 'स्टेज 1: ढलाई से पहले S2 शटरिंग में 18 mm प्रोफ़ाइल लाइट खांचे (4 बाहरी L-कोने 6′5″ × 12′7″ + 4 भीतरी पट्टियाँ 4′1″ × 9′6″), 4 COB स्पॉट व ब्रेकफ़ास्ट टेबल के ऊपर पूर्वी डॉट्स पर 2 प्रोजेक्टर पॉइंट (T1 व B3 से दूर) डालें। किचन में कोई पंखा या लटकता लैंप नहीं!',
    },
    circuitsAndPoints: {
      en: 'C02 (ELDB): S2 recessed profile lights + 4 COB spots + 2 small directional projector lamps at the east profile dots above the breakfast table + 24V SMPS driver (KT-DRV1 on E12) — no fan, no hanging pendant; C09: counter & bar sockets; C10: SE corner fridge; C11: microwave; C12: 20A hob/induction (4 mm²); C13: chimney.',
      hi: 'C02: S2 प्रोफ़ाइल लाइट + 4 COB स्पॉट + ब्रेकफ़ास्ट टेबल के ऊपर पूर्वी प्रोफ़ाइल डॉट्स पर 2 छोटे प्रोजेक्टर लैंप + 24V ड्राइवर (KT-DRV1) — बिना पंखा व बिना पेंडेंट; C09: काउंटर सॉकेट; C10: SE कोना फ्रिज; C11: माइक्रोवेव; C12: 20A हॉब/इंडक्शन (4 mm²); C13: चिमनी।',
    },
    caution: {
      en: 'Stagger KT-SW1 and Bedroom BR-SW1 by ≥6″ on opposite faces of E12 wall. Keep Chimney point (KT-CH1) below +6′8″ B5 band.',
      hi: 'E12 दीवार पर KT-SW1 और BR-SW1 को कम से कम 6″ आगे-पीछे रखें। चिमनी पॉइंट +6′8″ B5 बैंड के नीचे रखें।',
    },
  },
  {
    id: 'w-store-pass',
    zone: { en: 'Store (NE Door DS + S0 DB Hub), Guest Wash Basin & Passage', hi: 'स्टोर (उत्तरी-पूर्वी दरवाज़ा DS + S0 DB हब), गेस्ट वॉश बेसिन व पैसेज' },
    ceiling: '+7′0″ (S3)',
    timing: 'pre-slab',
    preSlabConduit: {
      en: 'Stage 1: ST-L1 & PS-L1/L2 in S3b/S3c (run S3c conduit N–S parallel to 10 mm main steel, branching to PS-WB1 mirror light on solid S8) + pre-cast vertical sleeves in S3b along S0 (X=19.2–20.7, west of Store NE door DS) for MDB risers & 32–40 mm Solar pipe.',
      hi: 'स्टेज 1: S3b/S3c में लाइटें (S3c में पाइप उत्तर–दक्षिण रखकर ठोस S8 वॉश बेसिन लाइट PS-WB1 तक ले जाएं) + S0 (X=19.2–20.7, DS दरवाज़े के पश्चिम) के साथ MDB व 32–40 mm सोलर पाइप स्लीव।',
    },
    circuitsAndPoints: {
      en: 'Store North Wall S0 (west of NE exterior door DS at X=21.75–24.75): 36M MDB (X=19.2) + 12W ELDB + 3 kVA Inverter (X=20.7, LiFePO4 battery or vent above WS). Solid S8 south face: Guest Wash Basin vanity + mirror light (PS-WB1, C04). C16: 0.5 HP Old-Tank Garden Pump via V7 (PS-P1).',
      hi: 'स्टोर S0 दीवार (उत्तरी-पूर्वी दरवाज़े DS के पश्चिम): 36M MDB (X=19.2) + 12W ELDB + 3 kVA इन्वर्टर (X=20.7)। ठोस S8 दीवार (दक्षिण): गेस्ट वॉश बेसिन व मिरर लाइट (PS-WB1, C04)। C16: 0.5 HP V7 पंप।',
    },
    caution: {
      en: 'S8 is a solid wall (no direct store-to-passage door) hosting the Guest Wash Basin; Store has its own NE exterior door DS. Keep incomer trench north of DS steps, mount ST-SW1 (S0 X=18.0) & PS-SW1 (S15 X=18.2) clear of continuous E17 jali, and leave 3 ft clear floor in front of MDB/ELDB.',
      hi: 'S8 एक ठोस दीवार है (स्टोर से पैसेज का सीधा रास्ता नहीं) जिस पर गेस्ट वॉश बेसिन है; स्टोर का अलग बाहरी दरवाज़ा DS उत्तर-पूर्व कोने में है। इनकमर ट्रेंच DS सीढ़ियों के उत्तर रखें और ST-SW1/PS-SW1 को E17 जाली से दूर लगाएं।',
    },
  },
  {
    id: 'w-bedroom',
    zone: { en: 'Bedroom (East Wardrobe/Window Seat, S5 Pour 2 & S30 1.5T AC)', hi: 'बेडरूम (पूर्वी अलमारी/विंडो सीट, S5 पोर 2 व S30 1.5T AC)' },
    ceiling: '+10′7″ (S5)',
    timing: 'pre-slab',
    preSlabConduit: {
      en: 'Stage 2: Core BR-AC1 (1.5T AC) outdoor sleeve through South Wall S30 brick at X=17.8, Y=+8′9″ (strictly below B6 soffit at +10′0″, leaving full east wall free for continuous wardrobe, window sitting bench & SE open library). Stage 3: Cast centered BR-F1 fan (X=17.88, Z=22.88) & 4-corner # crisscross recessed LED profile feeds (BR-PL1/PL2, aligned clear of east wardrobe; shallow 12mm cover grooves, slab conduits clear of SUG-C2).',
      hi: 'स्टेज 2: दक्षिणी दीवार S30 (X=17.8, +8′9″) में 1.5T AC स्लीव (B6 +10′0″ के नीचे, जिससे पूरी पूर्वी दीवार अलमारी, विंडो सीट व SE लाइब्रेरी के लिए खाली रहे)। स्टेज 3: S5 छत में सेंटर्ड BR-F1 पंखा व 4 कोनों की # क्रिसक्रॉस रिसेस्ड प्रोफ़ाइल लाइटें (पूर्वी अलमारी से साफ)।',
    },
    circuitsAndPoints: {
      en: 'C03 (ELDB): 4-corner # crisscross recessed ceiling profile lights (NW/NE & SW/SE pairs + 24V driver in north wardrobe loft) & central matte-black fan (BR-F1); C08 (ELDB): Bedside 2-way boards (BR-S1 @ X=13.7, BR-S2 @ X=21.05), window-seat nook outlet (BR-S3), TV + Cat6 on S15 (X=17.5); C14 (MDB): 1.5T Split AC on S30 (4 mm² Cu + 20A Type-C DP RCBO).',
      hi: 'C03: 4 कोनों की # क्रिसक्रॉस सीलिंग प्रोफ़ाइल लाइटें (24V ड्राइवर लॉफ्ट में) व सेंट्रल पंखा (BR-F1); C08: बेडसाइड बोर्ड (X=13.7 व 21.05), विंडो सीट सॉकेट, S15 पर TV+Cat6; C14: S30 पर 1.5T AC (4 mm² + 20A C-DP RCBO)।',
    },
    caution: {
      en: 'Never cut B6 ring beam (+10′0″–+11′0″) for S30 AC piping; keep S30 sleeve east of S5L landing (X=12–16) and E12 wall above +7′5″ clear of the two 4′6″ shelf openings (Z=16–20.5 & 21.5–26).',
      hi: 'S30 AC पाइप के लिए B6 बीम (+10′0″) कभी न काटें; स्लीव S5L लैंडिंग (X=12–16) के पूर्व रखें और E12 पर +7′5″ के ऊपर दो 4′6″ अलमारी खुलने वाली जगहें खाली रखें।',
    },
  },
  {
    id: 'w-mezz',
    zone: { en: 'S2/S3 Lofts, S4 Gallery, +20′ Overhang & Solar', hi: 'S2/S3 लॉफ्ट, S4 बालकनी, +20′ छज्जा व सोलर' },
    ceiling: '+19′7″ (+20′)',
    timing: 'wall-chase',
    preSlabConduit: {
      en: 'Stage 4: Cast S3/S2 loft lights & S3 fan (36–48″ rod), S4 gallery lights, 4 exterior lights (RF-L1–L4) under +20′ 4′ U-overhang, and empty 32–40 mm Solar conduit down S0 to Store Inverter.',
      hi: 'स्टेज 4: S2/S3 लॉफ्ट व S4 लाइटें, +20′ 4′ छज्जे के नीचे 4 बाहरी लाइटें (RF-L1–L4) और S0 से स्टोर इन्वर्टर तक 32–40 mm खाली सोलर पाइप।',
    },
    circuitsAndPoints: {
      en: 'C06 (ELDB): Independent MZ3-SW1 & MZ2-SW1 loft lights + internal stair 2-way; C08 (ELDB): Loft sockets & S3 TV/Cat6; C18 (MDB): RF-L1–L4 overhang lights & RF-S1 IP66 roof socket; 32A Solar Reserve.',
      hi: 'C06: अलग लॉफ्ट स्विचबोर्ड व सीढ़ी लाइट; C08: लॉफ्ट सॉकेट/TV; C18: छज्जा लाइटें व IP66 छत सॉकेट; 32A सोलर रिज़र्व।',
    },
    caution: {
      en: 'Keep MZ2-SW1 south of Z=26.5 (clear of E12 shelf openings). Zero floor chasing in PX/SX/S5L cantilevers or outside stair waist — light them from +20′ overhang.',
      hi: 'MZ2-SW1 को Z=26.5 के दक्षिण रखें। PX/SX/S5L कैंटीलीवर या बाहरी सीढ़ी में कभी झिरी न काटें — रोशनी +20′ छज्जे से दें।',
    },
  },
  {
    id: 'w-bath',
    zone: { en: 'Outdoor Bathroom Pavilion (Fired Brick · No Geyser)', hi: 'बाहरी बाथरूम पवेलियन (पक्की ईंट · बिना गीज़र)' },
    ceiling: 'Sal-wood roof',
    timing: 'outdoor',
    preSlabConduit: {
      en: 'Stage 5: Route C17 (2.5 mm² Cu) via Covered Path canopy to IP55 exterior switchboard BP-SW1; inside pavilion, clip conduits along sal-wood timber wall plates with shallow lime-plaster drops.',
      hi: 'स्टेज 5: कवर्ड पाथ से IP55 स्विचबोर्ड BP-SW1 तक C17 लाइन; अंदर साल-लकड़ी की वॉल प्लेट से पाइप व चूना प्लास्टर में हल्के ड्रॉप।',
    },
    circuitsAndPoints: {
      en: 'C17 (MDB, 16A 30 mA RCBO): Covered path canopy lights (GD-CP1–CP3), basin vanity light + IP44 socket (≥600 mm from shower), WC light + exhaust, IP65 curved shower light, 4 garden bollards. NO GEYSER.',
      hi: 'C17 (16A 30 mA RCBO): कवर्ड पाथ लाइटें, बेसिन लाइट व IP44 सॉकेट, WC लाइट व एग्जॉस्ट, IP65 शावर लाइट, 4 बगीचा लाइटें। गीज़र की आवश्यकता नहीं।',
    },
    caution: {
      en: 'Locked in Fired Brick + Lime Plaster (Layout 4 half-size) with NO geyser circuit. Keep all buried garden cables clear of septic covers and soak pit.',
      hi: 'पक्की ईंट + चूना प्लास्टर में तय (बिना गीज़र)। सभी भूमिगत केबल सेप्टिक टैंक व सोक पिट से दूर रखें।',
    },
  },
  {
    id: 'w-pumps',
    zone: { en: 'Boundary Meter, Round Tank Sump & Mushroom Shed', hi: 'बाउंड्री मीटर, गोल टंकी संप व मशरूम शेड' },
    ceiling: 'Site / Trench',
    timing: 'outdoor',
    preSlabConduit: {
      en: 'Stage 5: Trench 16 mm² Cu XLPE armoured incomer (2C for 1-Ph ≤5 kW or 4C for 3-Ph >5 kW) in 40 mm HDPE duct (≥600 mm deep) from IP65 Boundary Meter to Store MDB; route C19 along house east edge (X=26.5) to Tank Sump & Mushroom Shed.',
      hi: 'स्टेज 5: बाउंड्री मीटर से स्टोर MDB तक 40 mm HDPE डक्ट में 16 mm² आर्मर्ड केबल (≤5 kW 1-फेज में 2C, >5 kW 3-फेज में 4C); पूर्वी किनारे (X=26.5) से टंकी पंप व मशरूम शेड तक C19।',
    },
    circuitsAndPoints: {
      en: 'Boundary Box: CSPDCL meter (confirm 1-Ph ≤5 kW vs 3-Ph for ~9.6 kW load) + 63A DP/4P MCB + Type 2 SPD + Earth Pit + C20 future gate reserve. C19 (16A Type-C RCBO): Round tank sump isolator (GD-P1) + Mushroom Shed IP65 lights & IP55 mist/fan socket (GD-MS1).',
      hi: 'बाउंड्री बॉक्स: CSPDCL मीटर (~9.6 kW के लिए 1-फेज ≤5 kW या 3-फेज तय करें) + 63A MCB + SPD + अर्थ पिट + C20 गेट रिज़र्व। C19: गोल टंकी संप आइसोलेटर + मशरूम शेड लाइट व सॉकेट।',
    },
    caution: {
      en: 'CSPDCL Chhattisgarh domestic single-phase limit is 5 kW (CSERC 2026–27 tariff); ~9.6 kW connected load requires 3-phase (400/415 V, 4-core cable) unless sanctioned load is reduced ≤5 kW. Settle phase, sanction & boundary pillar spot before trenching; bond earth pits per IS 3043.',
      hi: 'CSPDCL छत्तीसगढ़ (CSERC 2026–27) में 1-फेज घरेलू सीमा केवल 5 kW है; ~9.6 kW कुल लोड के लिए 3-फेज (4-कोर केबल) या ≤5 kW स्वीकृति ज़रूरी है। ट्रेंचिंग से पहले फेज, लोड व बाउंड्री पिलर पक्का करें; IS 3043 अर्थिंग जोड़ें।',
    },
  },
];

/* ==================== INTERIOR & FINISHES POV ==================== */
export interface JaliZone {
  name: BiText;
  location: BiText;
  size: string;
  purpose: BiText;
}

export const JALI_ZONES: JaliZone[] = [
  {
    name: { en: 'S3 Room East Wall', hi: 'S3 कमरे की पूर्वी दीवार' },
    location: { en: 'East face, +11′4″ to +18′8″ (with 1′6″ chajja)', hi: 'पूर्वी दीवार, +11′4″ से +18′8″ (1′6″ छज्जे सहित)' },
    size: '10′8″ × 7′4″ (16×11 blocks)',
    purpose: {
      en: 'Morning sun & breeze into the 20 ft hall; compare One Continuous Field vs Four Panels in the 3D view.',
      hi: '20 फीट हॉल में सुबह की धूप व हवा; 3D में एक बड़े पैनल या चार पैनल की तुलना करें।',
    },
  },
  {
    name: { en: 'Under-S3 Screen (E17 · Engineer Check Open)', hi: 'S3 के नीचे जाली स्क्रीन (E17 · इंजीनियर जांच बाकी)' },
    location: { en: 'Facing main door, 1′0″ base to flush 7′0″ soffit — S8 pier (8′+7′ spans) vs clear 15′ span with hidden beam', hi: 'मुख्य दरवाज़े के सामने, 1′0″ बेस से 7′0″ छत तक — S8 पिलर (8′+7′ स्पैन) बनाम 15′ स्पष्ट स्पैन व हिडन बीम' },
    size: '8′1″ opening · Structural detail pending',
    purpose: {
      en: 'Intended as an uninterrupted terracotta jali screen keeping Store & Passage entries open. Note: S3 drawing & Rebar X-ray still model the 9″ brick wall + B5 band (no hidden-beam rebar schedule yet)—confirm S8 pier & concealed-beam steel with structural engineer before casting S3 or removing props.',
      hi: 'स्टोर व पैसेज के रास्ते खुले रखकर बिना रुकावट टेराकोटा जाली लगाने की योजना। ध्यान दें: S3 ड्राइंग व X-ray में अभी भी 9″ ईंट दीवार व B5 बैंड है (हिडन बीम सरिया विवरण नहीं)—ढलाई या बल्ली खोलने से पहले इंजीनियर से S8 पिलर व सरिया तय कराएं।',
    },
  },
  {
    name: { en: 'Kitchen Stair Side & Divider (S2 Guard: Glass)', hi: 'किचन सीढ़ी व डिवाइडर जाली (S2 ऊपर: ग्लास पैनल)' },
    location: { en: 'Lower stair steps to 7′0″ ceiling + S15 divider (2′0″/2′8″); S2 loft guard above kitchen uses framed glass panels', hi: 'निचली सीढ़ी से 7′0″ छत तक + S15 डिवाइडर; किचन के ऊपर S2 लॉफ्ट गार्ड में फ्रेम्ड ग्लास पैनल' },
    size: 'Lower jali · S2 glass panels',
    purpose: {
      en: 'Softly screens the kitchen counter below while keeping S2 above the kitchen bright and open with tempered glass panels.',
      hi: 'नीचे किचन काउंटर को सलीके से आड़ देता है और किचन के ऊपर S2 को टेम्पर्ड ग्लास पैनल से खुला व रोशन रखता है।',
    },
  },
  {
    name: { en: 'Porch Front Full Height (West Edge P3–P2–P1)', hi: 'बरामदा फ्रंट पूरी ऊंचाई जाली (पश्चिमी किनारी P3–P2–P1)' },
    location: { en: 'Continuous west edge P3–P2–P1 up to B1 soffit (+6′8″): 12″ base + 5 courses + 4″ RCC tie band + 6 courses (8′8″ exact)', hi: 'P3–P2–P1 के बीच B1 बीम (+6′8″) तक पूरी 8′8″ जाली: 12″ बेस + 5 रद्दे + 4″ RCC टाई बैंड + 6 रद्दे' },
    size: 'Two full bays · 14′ × 8′8″ each',
    purpose: {
      en: 'Screens low afternoon west sun and driving monsoon rain across the entire 8′8″ porch height while entry flows openly from the south.',
      hi: 'पूरी 8′8″ ऊंचाई तक तेज पश्चिमी धूप व बारिश से सुरक्षा देता है जबकि दक्षिण प्रवेश पूरी तरह खुला रहता है।',
    },
  },
  {
    name: { en: 'Porch Roof Terrace Sitting (+8′0″ S1 · 2 Switch Options)', hi: 'बरामदा छत सिटिंग लाउंज (+8′0″ S1 · 2 स्विच विकल्प)' },
    location: { en: 'NE Corner (E0 + North edge): floating cement L-bench, recessed planters, wood slat deck, LEDs, trough & 8′3″ black steel pergola', hi: 'उत्तर-पूर्व कोना (E0 + उत्तर किनारा): सीमेंट L-बेंच, पीछे प्लान्टर, लकड़ी डेक, LED व काला स्टील पर्गोला' },
    size: 'NE Lounge 9′×10′6″ · East 7′×34′ Jali',
    purpose: {
      en: 'Option 1 (Recommended NE Lounge 9′×10′6″): black louvered pergola over the NE corner. Option 2 (East 7′ S→N Frame): full 34′ black steel frame covered mostly with pierced terracotta jali to shade the PRD door too, keeping the sitting lounge tucked cleanly in the NE corner.',
      hi: 'विकल्प 1 (NE लाउंज 9′×10′6″): उत्तर-पूर्व कोने में लूवर वाला काला स्टील पर्गोला। विकल्प 2 (पूर्वी 7′ S→N जाली): दक्षिण से उत्तर तक पूरा 7′ फ्रेम और ऊपर टेराकोटा जाली ताकि PRD प्रवेश पर भी छाया रहे और सिटिंग कोना केवल NE में रहे।',
    },
  },
];

export interface CladdingOption {
  id: string;
  name: BiText;
  area: string;
  scope: BiText;
}

export const CLADDING_OPTIONS: CladdingOption[] = [
  {
    id: 'plaster',
    name: { en: 'Lime Plaster (Baseline)', hi: 'चूना प्लास्टर (सामान्य)' },
    area: '0 sq ft',
    scope: { en: 'Full warm lime-washed plaster across every exterior wall.', hi: 'सभी बाहरी दीवारों पर सादा चूना प्लास्टर।' },
  },
  {
    id: 'cover',
    name: { en: 'Under Roofs Only', hi: 'केवल छत के नीचे (सुरक्षित)' },
    area: '~235 sq ft',
    scope: { en: 'Main-door wall inside porch + kitchen wall under back walkway — completely rain-sheltered.', hi: 'बरामदे के अंदर मुख्य दीवार और पीछे रास्ते के नीचे किचन दीवार — बारिश से पूरी तरह सुरक्षित।' },
  },
  {
    id: 'base',
    name: { en: '1 · Base Band (0–6′8″ · West & South Only)', hi: '1 · निचला भाग (0–6′8″ · केवल पश्चिम व दक्षिण)' },
    area: '~320 sq ft',
    scope: { en: 'Active across all 3D models: brick tiles only on West (around D1) & South (kitchen & bedroom base) walls up to 6′8″; warm lime plaster above and on North/East.', hi: 'सभी 3D मॉडल में लागू: केवल पश्चिम (D1 के पास) व दक्षिण (किचन व बेडरूम) दीवार के निचले 6′8″ भाग पर ईंट-टाइल; ऊपर और उत्तर/पूर्व पर चूना प्लास्टर।' },
  },
  {
    id: 'wall',
    name: { en: '2 · Single Feature Wall', hi: '2 · एक मुख्य ऊपरी दीवार' },
    area: '~340 sq ft',
    scope: { en: 'Tall west wall above the porch roof under the 4 ft overhang; everything else plaster.', hi: 'बरामदे की छत के ऊपर 4′ छज्जे के नीचे की ऊँची पश्चिमी दीवार।' },
  },
  {
    id: 'upper',
    name: { en: '3 · Upper Block', hi: '3 · पूरा ऊपरी ब्लॉक' },
    area: '~620 sq ft',
    scope: { en: 'All west & south walls above porch roof and walkway, resting on a crisp white base.', hi: 'पश्चिम व दक्षिण की सभी ऊपरी दीवारें ईंट-टाइल में, निचला हिस्सा सफेद।' },
  },
  {
    id: 'full',
    name: { en: 'Full West & South Walls', hi: 'पूरी पश्चिम व दक्षिण दीवार' },
    area: '~1,030 sq ft',
    scope: { en: 'Complete brick-tile cladding with soldier courses at 6′8″ and roof edges (reference comparison).', hi: '6′8″ और छत पर सोल्जर बैंड के साथ पूरी पश्चिम व दक्षिण दीवारें।' },
  },
];

/* ==================== GARDEN & WATER POV (from Balpur_water_plan_3D_f6011fdd.md) ==================== */
export interface GardenBedSpec {
  bed: BiText;
  crops: BiText;
  drippers: number;
  ratedLph: number;
  note?: BiText;
}

export const GARDEN_BEDS: GardenBedSpec[] = [
  {
    bed: { en: 'Bed 1 (Relocated)', hi: 'क्यारी 1 (स्थानांतरित)' },
    crops: { en: 'Under new bathroom pavilion — move tomatoes to Bed 5', hi: 'नए बाथरूम के नीचे — टमाटर क्यारी 5 में लगाएं' },
    drippers: 0,
    ratedLph: 0,
  },
  {
    bed: { en: 'Bed 2 (10 ft)', hi: 'क्यारी 2 (10 फीट)' },
    crops: { en: 'Potato trial', hi: 'आलू परीक्षण' },
    drippers: 20,
    ratedLph: 40,
  },
  {
    bed: { en: 'Bed 3 (10 ft)', hi: 'क्यारी 3 (10 फीट)' },
    crops: { en: 'Peas, cauliflower', hi: 'मटर, फूलगोभी' },
    drippers: 20,
    ratedLph: 40,
  },
  {
    bed: { en: 'Bed 4', hi: 'क्यारी 4' },
    crops: { en: 'Onion, garlic, greens', hi: 'प्याज, लहसुन, साग' },
    drippers: 20,
    ratedLph: 40,
  },
  {
    bed: { en: 'Greens Bed', hi: 'हरी सब्ज़ी क्यारी' },
    crops: { en: 'Palak, methi & leafy greens', hi: 'पालक, मेथी और अन्य पत्तेदार साग' },
    drippers: 12,
    ratedLph: 24,
  },
  {
    bed: { en: 'Perennial Strip', hi: 'बारहमासी पट्टी' },
    crops: { en: 'Chilli, brinjal, curry leaf (4 L/h + kitchen greywater trench)', hi: 'मिर्च, बैंगन, करी पत्ता (4 L/h + किचन ग्रेवॉटर ट्रेंच)' },
    drippers: 14,
    ratedLph: 56,
  },
  {
    bed: { en: 'Grow Bags (18)', hi: 'ग्रो बैग (18)' },
    crops: { en: '18 bags, one micro-tube each (keep off east tank apron)', hi: '18 बैग, प्रत्येक में माइक्रो-ट्यूब (पूर्वी एप्रन से दूर रखें)' },
    drippers: 18,
    ratedLph: 36,
  },
  {
    bed: { en: 'Trellis', hi: 'लता मचान (ट्रेलिस)' },
    crops: { en: 'Gourds (lauki, tori, karela)', hi: 'लौकी, तोरी, करेला' },
    drippers: 5,
    ratedLph: 10,
  },
  {
    bed: { en: 'Bed 5 (New East Space)', hi: 'क्यारी 5 (टंकी के पूर्व नई जगह)' },
    crops: { en: 'New space east of 14′ round tank — ideal for tomatoes', hi: '14′ गोल टंकी के पूर्व में नई जगह — टमाटर के लिए उपयुक्त' },
    drippers: 0,
    ratedLph: 0,
  },
];

export type OldTankPlan = 'garden' | 'house';

export interface MonthlyWaterPoint {
  month: string;
  monthHi: string;
  // Percentages 0-100 for mid-month tank levels
  roundGardenPlan: number;
  oldGardenPlan: number;
  roundHousePlan: number;
  oldHousePlan: number;
  flowsGarden: string[];
  flowsHouse: string[];
  noteGarden: BiText;
  noteHouse: BiText;
}

export const WATER_MONTHS: MonthlyWaterPoint[] = [
  {
    month: 'Jan',
    monthHi: 'जन',
    roundGardenPlan: 100,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 100,
    flowsGarden: ['borewell-house', 'drip'],
    flowsHouse: ['borewell-house', 'drip'],
    noteGarden: { en: 'Borewell carries house (V2 open) & winter drip (alternate days). Both underground tanks stay full.', hi: 'बोरवेल घर (V2 खुला) व सर्दी की ड्रिप चलाता है। दोनों भूमिगत टैंक 100% भरे रहते हैं।' },
    noteHouse: { en: 'Borewell carries house (V2 open) & winter drip. All 30,000 L stored untouched for summer.', hi: 'बोरवेल घर व ड्रिप चलाता है। पूरा 30,000 लीटर भंडार गर्मी के लिए सुरक्षित रहता है।' },
  },
  {
    month: 'Feb',
    monthHi: 'फर',
    roundGardenPlan: 90,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 78,
    flowsGarden: ['round-house', 'drip'],
    flowsHouse: ['old-house', 'drip'],
    noteGarden: { en: 'House switches to Round Tank (V1 open, V2 shut) at ~150 L/day. Old tank waits for April garden.', hi: 'घर गोल टंकी (V1 खुला, V2 बंद) से 150 L/दिन लेता है। पुराना टैंक अप्रैल बागवानी के लिए सुरक्षित।' },
    noteHouse: { en: 'Old tank drawn first via V7 → Overhead Tank (~150 L/day). Round tank remains 100% full.', hi: 'पहले पुराना टैंक V7 द्वारा ऊपरी टंकी में जाता है। गोल टंकी 100% भरी रहती है।' },
  },
  {
    month: 'Mar',
    monthHi: 'मार्च',
    roundGardenPlan: 68,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 33,
    flowsGarden: ['round-house', 'drip'],
    flowsHouse: ['old-house', 'drip'],
    noteGarden: { en: 'Summer drip ramps up (30–40 min daily from borewell). Round tank steadily supplies house.', hi: 'गर्मी की ड्रिप बढ़कर रोज़ 30–40 मिनट होती है। गोल टंकी घर की आपूर्ति करती है।' },
    noteHouse: { en: 'Old tank continues carrying house through March; borewell supplies garden drip directly (V3 open).', hi: 'मार्च में भी पुराना टैंक घर की जरूरत पूरी करता है; बोरवेल सीधे बगीचे की ड्रिप चलाता है।' },
  },
  {
    month: 'Apr',
    monthHi: 'अप्रै',
    roundGardenPlan: 46,
    oldGardenPlan: 72,
    roundHousePlan: 86,
    oldHousePlan: 0,
    flowsGarden: ['round-house', 'old-drip', 'drip'],
    flowsHouse: ['round-house', 'drip'],
    noteGarden: { en: 'Borewell slows — Old Tank starts feeding V6 garden drip directly via V7 (~175 L/day) for 8 weeks of garden support.', hi: 'बोरवेल कम होने पर पुराना टैंक V7 द्वारा सीधे V6 ड्रिप हेड (175 L/दिन) को पानी देता है।' },
    noteHouse: { en: 'Old tank finishes in early April; house switches seamlessly to the full 20,000 L Round Tank.', hi: 'अप्रैल की शुरुआत में पुराना टैंक खाली होता है और घर पूरी भरी 20,000 L गोल टंकी पर शिफ्ट हो जाता है।' },
  },
  {
    month: 'May',
    monthHi: 'मई',
    roundGardenPlan: 24,
    oldGardenPlan: 22,
    roundHousePlan: 64,
    oldHousePlan: 0,
    flowsGarden: ['round-house', 'old-drip', 'drip'],
    flowsHouse: ['round-house', 'drip'],
    noteGarden: { en: 'Peak summer: Round Tank serves kitchen & bath; Old Tank sustains garden beds + kitchen greywater trench.', hi: 'चिलचिलाती गर्मी: गोल टंकी घर चलाती है और पुराना टैंक व ग्रेवॉटर ट्रेंच बगीचे को बचाए रखते हैं।' },
    noteHouse: { en: 'Round tank still above 60% in mid-May — plenty of headroom even at 70 L/person/day.', hi: 'मई के मध्य में भी गोल टंकी 60% से अधिक भरी रहती है — प्रति व्यक्ति 70 L तक संभव।' },
  },
  {
    month: 'Jun',
    monthHi: 'जून',
    roundGardenPlan: 18,
    oldGardenPlan: 15,
    roundHousePlan: 52,
    oldHousePlan: 20,
    flowsGarden: ['roof-fill', 'round-house', 'drip'],
    flowsHouse: ['roof-fill', 'round-house', 'drip'],
    noteGarden: { en: 'Round tank carries house to mid-June; first 2–3 showers wash roof (V8 shut), then monsoon refill begins.', hi: 'गोल टंकी मध्य-जून तक घर चलाती है; पहली 2–3 बारिश छत धोती हैं (V8 बंद), फिर भराव शुरू।' },
    noteHouse: { en: 'Round tank stays nearly half-full until mid-June monsoon arrival; V8 opens after roof wash.', hi: 'मानसून आने तक गोल टंकी लगभग आधी भरी रहती है; छत धुलने के बाद V8 खोलते हैं।' },
  },
  {
    month: 'Jul',
    monthHi: 'जुला',
    roundGardenPlan: 85,
    oldGardenPlan: 90,
    roundHousePlan: 92,
    oldHousePlan: 85,
    flowsGarden: ['roof-fill', 'borewell-house', 'recharge'],
    flowsHouse: ['roof-fill', 'borewell-house', 'recharge'],
    noteGarden: { en: 'Monsoon fills both tanks rapidly via 200 L first-flush & brick filter ring. House back on borewell (V2 open).', hi: 'मानसून दोनों टैंकों को भर देता है। घर वापस बोरवेल (V2 खुला) पर चलता है और ड्रिप बंद रहती है।' },
    noteHouse: { en: 'Monsoon refills both tanks cleanly; overflow starts recharging the borewell via V5.', hi: 'दोनों टैंक भरने लगते हैं और अतिरिक्त पानी V5 द्वारा बोरवेल रिचार्ज करता है।' },
  },
  {
    month: 'Aug',
    monthHi: 'अग',
    roundGardenPlan: 100,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 100,
    flowsGarden: ['roof-fill', 'borewell-house', 'recharge'],
    flowsHouse: ['roof-fill', 'borewell-house', 'recharge'],
    noteGarden: { en: 'Both tanks 100% full; 85–110 m³ seasonal overflow recharges borewell (V5 open). Optional V4 drip top-up.', hi: 'दोनों टैंक 100% भरे; अतिरिक्त वर्षा जल V5 द्वारा बोरवेल को गहराई तक रिचार्ज करता है।' },
    noteHouse: { en: 'Peak monsoon recharge to borewell (V5 open); V4 crossover may feed V6 drip only while spilling.', hi: 'मानसून का अधिकतम ओवरफ्लो बोरवेल रिचार्ज (V5 खुला) में जाता है।' },
  },
  {
    month: 'Sep',
    monthHi: 'सित',
    roundGardenPlan: 100,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 100,
    flowsGarden: ['roof-fill', 'borewell-house', 'recharge'],
    flowsHouse: ['roof-fill', 'borewell-house', 'recharge'],
    noteGarden: { en: 'Late monsoon keeps both tanks topped off and finishes annual borewell recharge.', hi: 'अंतिम मानसूनी बारिश दोनों टैंकों को पूरा भरा रखती है और बोरवेल रिचार्ज पूरा करती है।' },
    noteHouse: { en: 'Late monsoon tops up all 30,000 L storage; shut V4 once overflow stops.', hi: 'पूरा 30,000 लीटर भंडार भरा रहता है; ओवरफ्लो रुकने पर V4 बंद कर दें।' },
  },
  {
    month: 'Oct',
    monthHi: 'अक्तू',
    roundGardenPlan: 100,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 100,
    flowsGarden: ['borewell-house', 'drip'],
    flowsHouse: ['borewell-house', 'drip'],
    noteGarden: { en: 'Rains end; borewell serves house & feeds V6 garden drip directly (V3 open). Stored rainwater rests sealed.', hi: 'बारिश समाप्त; बोरवेल घर व सीधे V6 ड्रिप (V3 खुला) चलाता है। संग्रहित वर्षा जल सुरक्षित।' },
    noteHouse: { en: 'Borewell carries all demand post-monsoon; both rainwater tanks stay 100% full.', hi: 'मानसून के बाद बोरवेल पूरी मांग उठाता है; दोनों टैंक 100% भरे रहते हैं।' },
  },
  {
    month: 'Nov',
    monthHi: 'नव',
    roundGardenPlan: 100,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 100,
    flowsGarden: ['borewell-house', 'drip'],
    flowsHouse: ['borewell-house', 'drip'],
    noteGarden: { en: 'Winter planting season (beds 2–4, greens). Drip runs 20 min alternate days from borewell.', hi: 'सर्दियों की बुवाई (क्यारी 2–4, साग)। बोरवेल से एक दिन छोड़कर 20 मिनट ड्रिप।' },
    noteHouse: { en: 'Winter drip schedule active; full 30,000 L reserve untouched.', hi: 'सर्दियों की ड्रिप चालू; पूरा 30,000 L भंडार सुरक्षित।' },
  },
  {
    month: 'Dec',
    monthHi: 'दिस',
    roundGardenPlan: 100,
    oldGardenPlan: 100,
    roundHousePlan: 100,
    oldHousePlan: 100,
    flowsGarden: ['borewell-house', 'drip'],
    flowsHouse: ['borewell-house', 'drip'],
    noteGarden: { en: 'Cool winter demand; inspect filter sand & charcoal ahead of next monsoon cycle.', hi: 'हल्की सर्दी; अगले मानसून से पहले फ़िल्टर रेत व चारकोल की जाँच करें।' },
    noteHouse: { en: 'Borewell runs house & winter garden; check cartridge filter readiness before February switch.', hi: 'बोरवेल घर व बगीचा चलाता है; फरवरी से पहले कार्ट्रिज फ़िल्टर तैयार रखें।' },
  },
];

export interface FilterStage {
  stage: BiText;
  thickness?: string;
  color?: string;
  detail: BiText;
}

export const FILTER_LAYERS: FilterStage[] = [
  {
    stage: { en: 'Coarse Gravel (Top Impact Layer)', hi: 'मोटी बजरी (ऊपरी परत)' },
    thickness: '7.5 cm',
    color: '#94A3B8',
    detail: { en: 'Absorbs falling water impact under splash stone and traps leaves/debris.', hi: 'गिरते पानी का वेग रोकती है और पत्ते-कचरा ऊपर ही छान लेती है।' },
  },
  {
    stage: { en: 'Fine Washed Sand', hi: 'महीन धुली रेत' },
    thickness: '30 cm',
    color: '#EAB308',
    detail: { en: 'Primary fine filtration layer; scrape 2–3 cm off the top once every year.', hi: 'मुख्य सूक्ष्म फ़िल्टर परत; हर साल ऊपर से 2–3 सेमी रेत खुरचकर साफ करें।' },
  },
  {
    stage: { en: 'Activated / Wood Charcoal', hi: 'लकड़ी का कोयला (चारकोल)' },
    thickness: '15 cm',
    color: '#334155',
    detail: { en: 'Removes odor, organic taste, and color; replace every 6–12 months.', hi: 'गंध और रंग दूर करता है; हर 6–12 महीने में बदलें।' },
  },
  {
    stage: { en: 'Pea Gravel', hi: 'मटर आकार की बजरी' },
    thickness: '10 cm',
    color: '#64748B',
    detail: { en: 'Graded transition barrier with nylon mesh between every layer.', hi: 'हर परत के बीच नायलॉन जाली के साथ रेत को नीचे जाने से रोकती है।' },
  },
  {
    stage: { en: '40 mm Gravel + Perforated 63 mm Outlet', hi: '40 mm गिट्टी + छिद्रयुक्त 63 mm आउटलेट' },
    thickness: '20 cm',
    color: '#475569',
    detail: { en: 'Passes through brick ring into storage and turns UP at floor (no valve — keeps water level equal on both sides).', hi: 'रिंग दीवार से टैंक में जाकर ऊपर मुड़ता है (बिना वाल्व के ताकि दोनों तरफ जल स्तर बराबर रहे)।' },
  },
];

export interface ValveSpec {
  id: string;
  where: BiText;
  whenOpen: BiText;
  seasonTag: string;
}

export const WATER_VALVES: ValveSpec[] = [
  { id: 'V1', where: { en: 'Rainwater main, +20′ NE roof east edge', hi: 'रेनवॉटर मेन, +20′ NE छत पूर्वी किनारा' }, whenOpen: { en: 'Open Feb–Jun when sump pump fills overhead tank', hi: 'फरवरी–जून खुला, जब संप पंप ऊपरी टंकी भरता है' }, seasonTag: 'Feb–Jun' },
  { id: 'V2', where: { en: 'Borewell line (+20′ NE roof before OHT)', hi: 'बोरवेल लाइन (+20′ NE छत, टंकी से पहले)' }, whenOpen: { en: 'Open Jul–Jan; shut while rainwater pump is in use', hi: 'जुलाई–जनवरी खुला; रेनवॉटर पंप चलते समय बंद' }, seasonTag: 'Jul–Jan' },
  { id: 'V3', where: { en: 'Borewell garden branch (NW curb → south perimeter to V6)', hi: 'बोरवेल ड्रिप ब्रांच (NW किनारा → दक्षिण सीमा से V6)' }, whenOpen: { en: 'Open during morning drip cycle (Oct–Mar · zero roof tank)', hi: 'सुबह की ड्रिप सिंचाई के समय खुला (अक्टूबर–मार्च)' }, seasonTag: 'Oct–Mar' },
  { id: 'V4', where: { en: 'Crossover tie on E25 pier (+2′ above plinth)', hi: 'पूर्वी दीवार E25 (+2′ ऊँचाई) पर क्रॉसओवर टाई' }, whenOpen: { en: 'Normally shut. Open only Aug–Sep surplus for V6', hi: 'सामान्यतः बंद। केवल अगस्त–सितंबर अतिरिक्त बारिश में खुला' }, seasonTag: 'Aug–Sep only' },
  { id: 'V5', where: { en: 'Recharge entry to borewell, porch NW chamber', hi: 'बरामदा NW चैंबर से बोरवेल रिचार्ज एंट्री' }, whenOpen: { en: 'Open in rains; shut immediately if water runs muddy', hi: 'बारिश में खुला; मटमैला पानी आने पर तुरंत बंद' }, seasonTag: 'Monsoon' },
  { id: 'V6', where: { en: 'Drip head unit (disc filter + PRV), beside grow bags', hi: 'ग्रो बैग के पास ड्रिप हेड यूनिट (फ़िल्टर + PRV)' }, whenOpen: { en: 'Daily on/off for morning drip irrigation runs', hi: 'सुबह की ड्रिप सिंचाई के लिए रोज़ चालू/बंद' }, seasonTag: 'Daily' },
  { id: 'V7', where: { en: '3-way valve on old tank E25 solid pier (+2′ eye height)', hi: 'पूर्वी दीवार E25 ठोस कोने (+2′ ऊँचाई) पर पुराने टैंक का 3-वे वाल्व' }, whenOpen: { en: 'Locked to Garden Summer Store: Apr–Jun → direct to V6 drip head (keeps round tank 100% for house)', hi: 'तय योजना (बगीचा भंडार): अप्रैल–जून → सीधे V6 ड्रिप हेड (गोल टंकी पूरी तरह घर के लिए सुरक्षित)' }, seasonTag: 'Locked · Apr–Jun' },
  { id: 'V8', where: { en: 'Old tank inlet off RDP-1, exterior E25 box (Z=14, -1.2′ core)', hi: 'पूर्वी दीवार के बाहर (Z=14, दरवाज़े के दक्षिण) पुराने टैंक का इनलेट' }, whenOpen: { en: 'Open in rains after first 2–3 roof-washing showers; shut for repairs', hi: 'पहली 2–3 बारिश के बाद खुला; मरम्मत के समय बंद' }, seasonTag: 'Post-Flush' },
];

export interface PipeScheduleItem {
  category: 'rain' | 'supply' | 'drip' | 'waste';
  item: string;
  size: string;
  lengthFt: number;
  orderM: number;
  note: string;
}

export const PIPE_SCHEDULE: PipeScheduleItem[] = [
  { category: 'rain', item: 'Corner rain down-pipes (RDP-1/2/3 + Porch)', size: '110 mm PVC', lengthFt: 69, orderM: 24, note: 'Clear of windows & stairs + leaf guards' },
  { category: 'rain', item: 'Rain collector, buried south & east edge', size: '110 mm PVC', lengthFt: 64, orderM: 22, note: 'Runs along S30 Z=31.8 outside concrete apron' },
  { category: 'rain', item: 'First-flush branch', size: '110 mm PVC', lengthFt: 4, orderM: 2, note: 'Vertical tee into 200 L float-ball drum' },
  { category: 'rain', item: 'First-flush slow drain', size: '25 mm PVC', lengthFt: 1, orderM: 1, note: 'Half-open tap empties in ~12 h' },
  { category: 'rain', item: 'Filter drain & calming inlet', size: '63 mm PVC (perforated)', lengthFt: 7, orderM: 3, note: 'Keep open, no valve' },
  { category: 'rain', item: 'Tank overflow to borewell (west soil perimeter)', size: '90 mm PVC', lengthFt: 86, orderM: 29, note: 'Z=34.8 & outside porch west curb — no tunneling' },
  { category: 'rain', item: 'Recharge entry to borewell', size: '63 mm PVC', lengthFt: 2, orderM: 1, note: 'Controlled by Valve V5' },
  { category: 'rain', item: 'Chamber spill to rubble trench', size: '90 mm PVC', lengthFt: 4, orderM: 2, note: 'Direct emergency spill outside porch west' },
  { category: 'rain', item: 'Rubble soak trench (recharge spill)', size: '2 ft wide × 2 ft deep', lengthFt: 7, orderM: 3, note: 'West of porch' },
  { category: 'rain', item: 'Old tank inlet, V8 below-threshold drop', size: '75 mm PVC + mesh box', lengthFt: 6, orderM: 2, note: 'Drops outside footing (-1.2′) clear of DP door' },
  { category: 'supply', item: 'Pump suction with foot valve (round tank)', size: '32 mm (1¼ in)', lengthFt: 8, orderM: 3, note: 'Drops outside 5′ brick filter ring' },
  { category: 'supply', item: 'Rainwater rising main to NE OHT (E25 pier)', size: '25 mm (1 in)', lengthFt: 58, orderM: 20, note: 'Below WB sill → E25 pier → east edge → V1 (+20′ NE)' },
  { category: 'supply', item: 'Crossover V4, monsoon only (E25 pier)', size: '25 mm (1 in)', lengthFt: 6, orderM: 2, note: 'Ties Round-Tank E25 stack to V7/V6 at +2′' },
  { category: 'supply', item: 'Borewell rising main, W0 + north roof edge', size: '25 mm (1 in)', lengthFt: 96, orderM: 32, note: 'Porch curb → W0 → +20′ N edge → V2 (NE OHT)' },
  { category: 'supply', item: 'Kitchen down-take (N/W parapet → W0 chase)', size: '20 mm (¾ in) CPVC', lengthFt: 90, orderM: 31, note: 'NE OHT → N/W roof edge → W0 brick chase → sink' },
  { category: 'supply', item: 'Drinking-water branch', size: '15 mm (½ in) CPVC', lengthFt: 5, orderM: 2, note: 'To UV + candle filter' },
  { category: 'supply', item: 'Bathroom supply (direct under NE OHT → S8)', size: '20 mm (¾ in) CPVC', lengthFt: 60, orderM: 21, note: 'Straight down Store S8/E17 → north of septic' },
  { category: 'supply', item: 'Bathroom branches inside plinth', size: '15 mm (½ in) CPVC', lengthFt: 15, orderM: 5, note: 'Pavilion vanity, WC & curved shower' },
  { category: 'supply', item: 'Old tank pump suction with foot valve', size: '32 mm (1¼ in)', lengthFt: 12, orderM: 4, note: '0.5 HP pump inside passage' },
  { category: 'supply', item: 'Old tank riser to exterior V7 on E25', size: '25 mm (1 in)', lengthFt: 6, orderM: 2, note: 'Steps south of DP door jamb to +2′ eye-height V7' },
  { category: 'supply', item: 'V7 to V6 drip head (garden plan)', size: '25 mm (1 in)', lengthFt: 20, orderM: 7, note: 'Apr–Jun direct feed along E25 plinth edge (zero roof tank)' },
  { category: 'supply', item: 'V7 to rainwater main on +20′ roof (house plan)', size: '25 mm (1 in)', lengthFt: 20, orderM: 7, note: 'Feb–Apr house backup up E25 pier' },
  { category: 'drip', item: 'Borewell V3 perimeter branch to V6 head', size: '25 mm (1 in) HDPE', lengthFt: 85, orderM: 29, note: 'Buried outside Porch W/S edge (Z=35.5) → V6 PRV' },
  { category: 'drip', item: 'Drip main and sub-main', size: '25 mm LLDPE', lengthFt: 44, orderM: 15, note: 'Orthogonal spine Z=28.2 via Valve V6 (+ PRV)' },
  { category: 'drip', item: 'Drip laterals, beds 2–4 & greens', size: '16 mm inline (2 L/h @ 30 cm)', lengthFt: 77, orderM: 26, note: '72 drippers total' },
  { category: 'drip', item: 'Drip line, perennial strip', size: '16 mm blank (2×4 L/h/plant)', lengthFt: 11, orderM: 4, note: '14 online drippers' },
  { category: 'drip', item: 'Drip line, grow bags & trellis', size: '16 mm blank + micro-tubes', lengthFt: 17, orderM: 6, note: '18 bags + 5 trellis' },
  { category: 'waste', item: 'Kitchen greywater bypass (tank-clear)', size: '50 mm PVC', lengthFt: 58, orderM: 20, note: 'Grease trap (Z=33.4) → detours NORTH of round tank' },
  { category: 'waste', item: 'Greywater mulch trench', size: '12 in wide × 14 in deep', lengthFt: 12, orderM: 4, note: 'Wood-chip filled beside perennial strip' },
];

export const OLD_TANK_SEALING_STEPS: { id: string; text: BiText }[] = [
  {
    id: 'seal-1',
    text: {
      en: 'Cast a 3 ft concrete apron outside along the east wall over the tank (slope 1:30 away, joint sealed); keep grow bags & drip off it.',
      hi: 'टैंक के ऊपर पूर्वी दीवार के बाहर 3 फीट कंक्रीट एप्रन बनाएं (1:30 ढलान, सील जोड़); ग्रो बैग व ड्रिप इस पर न रखें।',
    },
  },
  {
    id: 'seal-2',
    text: {
      en: 'After the next rain, pump the tank completely empty and inspect every wall with a torch to locate wet seepage streaks.',
      hi: 'अगली बारिश के बाद टैंक पूरा खाली करें और टॉर्च से हर दीवार पर सीलन की धारियां चिह्नित करें।',
    },
  },
  {
    id: 'seal-3',
    text: {
      en: 'Open cracks into a V-groove, plug active leaks with quick-setting cement, fill with repair mortar, and cove all floor corners.',
      hi: 'दरारों को V-ग्रूव में खोलें, बहते रिसाव को क्विक-सेटिंग सीमेंट से रोकें, रिपेयर मोर्टार भरें और फर्श के कोने गोल (कोव) करें।',
    },
  },
  {
    id: 'seal-4',
    text: {
      en: 'Apply two coats of standard crystalline basement waterproofing (drinking-grade coat not required since tank is locked to Garden Summer Store via V7).',
      hi: 'क्रिस्टलाइन बेसमेंट वॉटरप्रूफिंग के दो कोट लगाएं (बगीचे के उपयोग के लिए सामान्य क्रिस्टलाइन कोट पर्याप्त है)।',
    },
  },
  {
    id: 'seal-5',
    text: {
      en: 'Fill with water, mark the exact level, and verify it holds steady for 7 full days; keep at least half full during rains.',
      hi: 'पानी भरकर निशान लगाएं और 7 दिन तक स्तर टिके रहने की जांच करें; बारिश में कम से कम आधा भरा रखें।',
    },
  },
];

export const WATER_GOVERNANCE = {
  decided: [
    { en: 'Round tank 14 ft Ø × 6.6 ft deep in garden SW corner + 7 × 8 ft mushroom shed on its slab (1 Dec 2026).', hi: 'बगीचे के SW कोने में 14′ गोल × 6.6′ गहरा टैंक व उस पर 7×8′ मशरूम शेड (1 दिसंबर 2026)।' },
    { en: '5 ft internal brick filter ring under inlet leaving ~20,000 L clean storage purely for the house.', hi: 'इनलेट के नीचे 5′ अंदरूनी ईंट फ़िल्टर रिंग और चारों ओर ~20,000 L स्वच्छ भंडार पूरी तरह घर के लिए।' },
    { en: 'Curved-wall bathroom pavilion locked in Fired Brick + Lime Plaster at half size (14½ × 10½ ft) over septic tank.', hi: 'सेप्टिक टैंक के ऊपर आधे आकार (14½ × 10½ फीट) का बाथरूम पवेलियन पक्की ईंट व चूना प्लास्टर में तय।' },
    { en: 'Old passage tank (~10,000 L) locked to Garden Summer Store via Valve V7 (feeds V6 drip head directly Apr–Jun — bedroom roof stays clear).', hi: 'पैसेज के नीचे पुराना टैंक (~10,000 L) वाल्व V7 द्वारा बगीचे के ग्रीष्म भंडार के लिए तय (अप्रैल–जून सीधे V6 ड्रिप हेड)।' },
    { en: 'South strip behind bedroom used for first-flush drum, soak pit, and buried rain/greywater/overflow lines.', hi: 'बेडरूम के दक्षिण की पट्टी में फर्स्ट-फ्लश ड्रम व सभी भूमिगत पाइप।' },
  ],
  assumed: [
    { en: 'Recharge chamber under porch next to borewell; rubble trench west of porch.', hi: 'बरामदे के नीचे बोरवेल के पास रिचार्ज चैंबर और पश्चिम में रबल ट्रेंच।' },
    { en: 'Natural ground 2.45 ft below house plinth; true compass north not surveyed.', hi: 'प्राकृतिक भूमि घर के फर्श से 2.45 फीट नीचे; सटीक कंपास उत्तर सर्वे बाकी।' },
    { en: 'Old passage tank ~8 × 6 × 8 ft inside — measure exact thickness & top level before work.', hi: 'पैसेज के नीचे पुराना टैंक ~8×6×8 फीट — काम से पहले सटीक माप लें।' },
  ],
  engineer: [
    { en: 'Round tank roof slab (carries mushroom shed), wall rings & base against soil test.', hi: 'गोल टंकी की स्लैब (मशरूम शेड भार सहित), दीवार रिंग व बेस की इंजीनियर से पुष्टि।' },
    { en: 'Round tank excavation clearance (~5 ft from bedroom SE footing).', hi: 'बेडरूम की SE नींव से ~5 फीट दूर गोल टंकी खुदाई की सुरक्षा जांच।' },
    { en: 'Old tank wall integrity underneath house load-bearing walls before prolonged full storage.', hi: 'घर की दीवारों के नीचे स्थित पुराने टैंक की दीवारों की मजबूती जांच।' },
    { en: 'Recharge chamber excavation adjacent to porch pillar P3 footing.', hi: 'बरामदा पिलर P3 की नींव के पास रिचार्ज चैंबर खुदाई जांच।' },
  ],
};
