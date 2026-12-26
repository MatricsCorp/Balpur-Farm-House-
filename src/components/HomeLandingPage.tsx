import React from 'react';
import {
  ArrowRight,
  Box,
  Compass,
  Droplets,
  Eye,
  FileText,
  HardHat,
  Home,
  Layers,
  Trees,
  Zap,
} from 'lucide-react';
import {
  EmbeddedModuleId,
  Lang,
  POV_LIST,
  PovId,
  PROJECT_INFO,
} from '../data/projectData';
import { prefetchModule, prefetchPov } from '../utils/prefetch';

interface HomeLandingPageProps {
  lang: Lang;
  onSelectPov: (pov: PovId, moduleId?: EmbeddedModuleId, tourId?: string) => void;
  checklistDoneCount: number;
  checklistTotal: number;
  wiringDoneCount: number;
  wiringTotal: number;
}

const POV_ICONS: Record<Exclude<PovId, 'home'>, React.ComponentType<{ className?: string }>> = {
  construction: HardHat,
  wiring: Zap,
  interior: Eye,
  garden: Trees,
  water: Droplets,
};

export function HomeLandingPage({
  lang,
  onSelectPov,
  checklistDoneCount,
  checklistTotal,
  wiringDoneCount,
  wiringTotal,
}: HomeLandingPageProps) {
  return (
    <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8 py-5 sm:py-10 space-y-8 sm:space-y-12">
      {/* Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end border-b border-[#E2E6EC] pb-7 sm:pb-10">
        <div className="lg:col-span-8 space-y-3.5 sm:space-y-4">
          <p className="text-[12.5px] sm:text-[13px] font-medium text-[#4B5563]">
            {PROJECT_INFO.owner[lang]}
          </p>
          <h1 className="font-display text-[26px] sm:text-[42px] font-semibold tracking-tight text-[#141619] leading-[1.15]">
            {lang === 'en'
              ? 'One House, Five Perspectives — From RCC Framing to Water & Garden'
              : 'एक घर, पाँच दृष्टिकोण — आरसीसी निर्माण से जल प्रबंधन व बगीचे तक'}
          </h1>
          <p className="max-w-2xl text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4B5563]">
            {lang === 'en'
              ? 'Every 3D model, rebar detail, room walkthrough, printable Hindi guide, and rainwater specification for the Balpur house — organized by build stage so the contractor, electrician, interior carpenter, gardener, and plumber each open the exact view they need.'
              : 'बालपुर घर के सभी 3D मॉडल, सरिया X-ray, कमरे का वॉकथ्रू, प्रिंट योग्य हिंदी गाइड और वर्षा जल योजना — निर्माण के चरणों के अनुसार व्यवस्थित ताकि ठेकेदार, इलेक्ट्रीशियन, मिस्त्री, बागवानी और प्लंबर को तुरंत सही जानकारी मिले।'}
          </p>
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
            <button
              type="button"
              onClick={() => onSelectPov('construction', 'rebar-xray', 'whole')}
              onMouseEnter={() => prefetchModule('rebar-xray')}
              onFocus={() => prefetchModule('rebar-xray')}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#141619] px-5 text-[14px] font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
            >
              <HardHat className="h-4 w-4" />
              {lang === 'en' ? 'Start with 01 Construction' : '01 निर्माण से शुरू करें'}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectPov('wiring', 'wiring-walk')}
              onMouseEnter={() => prefetchModule('wiring-walk')}
              onFocus={() => prefetchModule('wiring-walk')}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 text-[14px] font-medium text-[#141619] hover:border-[#141619] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Zap className="h-4 w-4 text-[#D97706]" />
              {lang === 'en' ? 'Walk Wiring X-Ray 3D' : 'वायरिंग X-Ray 3D वॉक'}
            </button>
            <button
              type="button"
              onClick={() => onSelectPov('interior', 'inside-3d')}
              onMouseEnter={() => prefetchModule('inside-3d')}
              onFocus={() => prefetchModule('inside-3d')}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 text-[14px] font-medium text-[#141619] hover:border-[#141619] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="h-4 w-4 text-[#1D4ED8]" />
              {lang === 'en' ? 'Walk Inside in 3D' : 'घर के अंदर 3D वॉक'}
            </button>
            <button
              type="button"
              onClick={() => onSelectPov('water')}
              onMouseEnter={() => prefetchPov('water')}
              onFocus={() => prefetchPov('water')}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 text-[14px] font-medium text-[#141619] hover:border-[#141619] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Droplets className="h-4 w-4 text-[#0284C7]" />
              {lang === 'en' ? 'Water Plan & Tank Simulator' : 'जल प्रबंधन सिम्युलेटर'}
            </button>
          </div>
        </div>

        {/* Concise Architectural Blueprint Card */}
        <div className="lg:col-span-4 rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-3">
          <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#6B7280]">
            {lang === 'en' ? 'Master Site Dimensions' : 'मुख्य साइट माप'}
          </div>
          <div className="divide-y divide-[#ECEFF4] text-[13.5px]">
            <div className="flex justify-between py-2">
              <span className="text-[#4B5563]">{lang === 'en' ? 'Main House Footprint' : 'मुख्य घर आकार'}</span>
              <span className="font-mono font-semibold tabular-nums text-[#141619]">25 × 30 ft</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#4B5563]">{lang === 'en' ? 'West Porch (Slanted N)' : 'पश्चिमी बरामदा (तिरछी उत्तर)'}</span>
              <span className="font-mono font-semibold tabular-nums text-[#141619]">33′/32′/30′6″ · ≈562 sf</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#4B5563]">{lang === 'en' ? '+8 ft Carpet Area' : '+8 ft कारपेट एरिया'}</span>
              <span className="font-mono font-semibold tabular-nums text-[#141619]">≈973 sq ft</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#4B5563]">{lang === 'en' ? 'Shuttering @ ₹43/sf' : 'शटरिंग बिल @ ₹43/sf'}</span>
              <span className="font-mono font-semibold tabular-nums text-[#0F766E]">≈1,593 sf · ₹68,500</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#4B5563]">{lang === 'en' ? 'East Garden & Pavilion' : 'पूर्वी बगीचा व बाथरूम'}</span>
              <span className="font-mono font-semibold tabular-nums text-[#141619]">30 × 29 ft</span>
            </div>
            <div className="flex justify-between pt-2">
              <span className="text-[#4B5563]">{lang === 'en' ? 'Slab Levels' : 'स्लैब ऊँचाई तल'}</span>
              <span className="font-mono font-semibold tabular-nums text-[#1D4ED8]">+7′5″ · +8′0″ · +11′0″</span>
            </div>
          </div>
        </div>
      </section>

      {/* Master Quantitative Snapshot Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-xl border border-[#E2E6EC] bg-[#E2E6EC] overflow-hidden">
        <div className="bg-white p-3.5 sm:p-5">
          <div className="text-[11.5px] sm:text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'RCC Structure (Lot 1 + 2)' : 'आरसीसी सामग्री (लॉट 1 + 2)'}
          </div>
          <div className="mt-1 font-mono text-lg sm:text-2xl font-semibold tabular-nums text-[#141619]">
            1,970 kg TMT
          </div>
          <div className="mt-1 text-[11.5px] sm:text-[12.5px] text-[#4B5563] tabular-nums">
            {lang === 'en' ? '192 cement bags · 648 rings' : '192 बोरी सीमेंट · 648 रिंग'}
          </div>
        </div>
        <div className="bg-white p-3.5 sm:p-5">
          <div className="text-[11.5px] sm:text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Rainwater Storage' : 'वर्षा जल भंडारण'}
          </div>
          <div className="mt-1 font-mono text-lg sm:text-2xl font-semibold tabular-nums text-[#141619]">
            30,000 L
          </div>
          <div className="mt-1 text-[11.5px] sm:text-[12.5px] text-[#4B5563] tabular-nums">
            {lang === 'en' ? '20k round + 10k old tank' : '20k गोल + 10k पुरानी टंकी'}
          </div>
        </div>
        <div className="bg-white p-3.5 sm:p-5">
          <div className="text-[11.5px] sm:text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Garden Gravity Drip' : 'बगीचा ड्रिप सिंचाई'}
          </div>
          <div className="mt-1 font-mono text-lg sm:text-2xl font-semibold tabular-nums text-[#141619]">
            109 drippers
          </div>
          <div className="mt-1 text-[11.5px] sm:text-[12.5px] text-[#4B5563] tabular-nums">
            {lang === 'en' ? 'V3 Borewell + V7 Old Tank' : 'V3 बोरवेल + V7 पुराना टैंक'}
          </div>
        </div>
        <div className="bg-white p-3.5 sm:p-5">
          <div className="text-[11.5px] sm:text-[12px] font-medium text-[#6B7280]">
            {lang === 'en' ? 'Live Site Readiness' : 'साइट कार्य प्रगति'}
          </div>
          <div className="mt-1 font-mono text-lg sm:text-2xl font-semibold tabular-nums text-[#16A34A]">
            {checklistDoneCount}/{checklistTotal} · {wiringDoneCount}/{wiringTotal}
          </div>
          <div className="mt-1 text-[11.5px] sm:text-[12.5px] text-[#4B5563]">
            {lang === 'en' ? 'Pre-pour checks · Wiring zones' : 'ढलाई जांच · वायरिंग ज़ोन'}
          </div>
        </div>
      </section>

      {/* 5-Stage Perspective Roadmap */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#141619]">
              {lang === 'en' ? 'Explore by Perspective & Build Stage' : 'निर्माण चरण व दृष्टिकोण के अनुसार चुनें'}
            </h2>
            <p className="mt-1 text-[14px] text-[#4B5563]">
              {lang === 'en'
                ? 'Choose a point of view below to open its interactive 3D models, schedules, and checklists.'
                : 'अपना दृष्टिकोण चुनें और उससे जुड़े 3D मॉडल, तालिकाएं और चेकलिस्ट देखें।'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {POV_LIST.map((pov) => {
            const Icon = POV_ICONS[pov.id];
            const isWideWater = pov.id === 'water';
            return (
              <button
                key={pov.id}
                type="button"
                onClick={() => onSelectPov(pov.id)}
                className={`group flex flex-col justify-between rounded-xl border border-[#E2E6EC] bg-white p-6 text-left hover:border-[#1D4ED8]/60 hover:shadow-[0_4px_16px_rgba(17,24,39,0.06)] transition-all cursor-pointer ${
                  isWideWater ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[13px] font-semibold text-[#1D4ED8]">
                        {pov.step}
                      </span>
                      <span className="text-[#CBD5E1]">·</span>
                      <span className="text-[12px] font-medium text-[#6B7280]">
                        {pov.status[lang]}
                      </span>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F3F4F6] text-[#141619] group-hover:bg-[#EFF6FF] group-hover:text-[#1D4ED8] transition-colors">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-[19px] font-semibold text-[#141619] group-hover:text-[#1D4ED8] transition-colors">
                    {pov.title[lang]}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-medium text-[#6B7280]">
                    {pov.audience[lang]}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#4B5563]">
                    {pov.summary[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECEFF4] flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] tabular-nums text-[#374151]">
                    {pov.keyMetric[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1D4ED8] shrink-0">
                    {lang === 'en' ? 'Open View' : 'खोलें'}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Direct Interactive Models & Printable Guides Index */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Direct Access to All 12 Interactive Models & Printable Sheets'
                : 'सभी 12 इंटरैक्टिव 3D मॉडल व प्रिंट शीट तक सीधा लिंक'}
            </h2>
            <p className="text-[13px] text-[#6B7280]">
              {lang === 'en'
                ? 'Jump straight to a specific 3D viewer, electrical sheet package, or A4 Hindi guide inside its perspective page.'
                : 'किसी भी विशेष 3D मॉडल, इलेक्ट्रिकल शीट या प्रिंट योग्य हिंदी गाइड को सीधे खोलें।'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {[
            { icon: Box, pov: 'construction' as PovId, mod: 'plus8-3d' as EmbeddedModuleId, label: { en: '+8 ft As-Built 3D (26 Dec)', hi: '+8 ft असली 3D (26 दिसं.)' }, sub: '01 Construction' },
            { icon: Home, pov: 'construction' as PovId, mod: 'house-3d' as EmbeddedModuleId, label: { en: 'House 3D Preview', hi: 'घर 3D मॉडल' }, sub: '01 Construction' },
            { icon: Box, pov: 'construction' as PovId, mod: 'rebar-xray' as EmbeddedModuleId, label: { en: 'Beam & Slab X-ray', hi: 'सरिया X-ray 3D' }, sub: '01 Construction' },
            { icon: Compass, pov: 'construction' as PovId, mod: 's3-drawing' as EmbeddedModuleId, label: { en: 'S3 Mezzanine Plan', hi: 'S3 मेज़ानाइन प्लान' }, sub: '01 Construction' },
            { icon: Layers, pov: 'construction' as PovId, mod: 'guide-6' as EmbeddedModuleId, label: { en: '6-Sheet Joint Guide (HI)', hi: '6-शीट जोड़ गाइड' }, sub: '01 Construction' },
            { icon: FileText, pov: 'construction' as PovId, mod: 'guide-13' as EmbeddedModuleId, label: { en: '13-Sheet Site Guide (HI)', hi: '13-शीट साइट गाइड' }, sub: '01 Construction' },
            { icon: Zap, pov: 'wiring' as PovId, mod: 'wiring-walk' as EmbeddedModuleId, label: { en: 'Wiring Walkthrough 3D', hi: 'वायरिंग वॉकथ्रू 3D' }, sub: '02 Wiring' },
            { icon: Zap, pov: 'wiring' as PovId, mod: 'elec-3d' as EmbeddedModuleId, label: { en: 'Electrical 3D & Phases', hi: 'इलेक्ट्रिकल 3D व चरण' }, sub: '02 Wiring' },
            { icon: FileText, pov: 'wiring' as PovId, mod: 'elec-plans' as EmbeddedModuleId, label: { en: 'Electrical Plans E-01–05', hi: 'इलेक्ट्रिकल प्लान E-01–05' }, sub: '02 Wiring' },
            { icon: Eye, pov: 'interior' as PovId, mod: 'inside-3d' as EmbeddedModuleId, label: { en: 'Inside Walkthrough 3D', hi: 'इंटीरियर 3D वॉकथ्रू' }, sub: '03 Interior' },
            { icon: Trees, pov: 'garden' as PovId, mod: 'garden-3d' as EmbeddedModuleId, label: { en: 'Garden & Bathroom 3D', hi: 'बगीचा व बाथरूम 3D' }, sub: '04 Garden' },
            { icon: Droplets, pov: 'water' as PovId, mod: 'water-walk' as EmbeddedModuleId, label: { en: 'Water, Pumps & RWH 3D', hi: 'जल, पंप व RWH 3D' }, sub: '05 Water' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label.en}
                type="button"
                onClick={() => onSelectPov(item.pov, item.mod)}
                onMouseEnter={() => item.mod && prefetchModule(item.mod)}
                onFocus={() => item.mod && prefetchModule(item.mod)}
                className="group flex items-center gap-3 rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] px-3.5 py-3 text-left hover:border-[#1D4ED8]/50 hover:bg-white transition-all cursor-pointer"
              >
                <Icon className="h-4.5 w-4.5 shrink-0 text-[#4B5563] group-hover:text-[#1D4ED8] transition-colors" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-[#141619] truncate group-hover:text-[#1D4ED8]">
                    {item.label[lang]}
                  </div>
                  <div className="text-[11.5px] text-[#6B7280]">{item.sub}</div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF] group-hover:text-[#1D4ED8]" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Master Alignment & Locked Design Decisions */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
        <div className="border-b border-[#E2E6EC] px-6 py-4 bg-[#FAFBFD]">
          <h2 className="font-display text-[17px] font-semibold text-[#141619]">
            {lang === 'en'
              ? 'Cross-Plan Alignment & Locked Decisions'
              : 'सभी प्लान का मिलान व तय किए गए निर्णय'}
          </h2>
          <p className="mt-0.5 text-[13px] text-[#6B7280]">
            {lang === 'en'
              ? 'All 3D views (House, Inside Walk, and Garden) and schedules are synchronized to the locked specifications below.'
              : 'सभी 3D मॉडल (घर, इंटीरियर और बगीचा) व तालिकाएं नीचे दिए तय निर्णयों के अनुसार सिंक कर दी गई हैं।'}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
              <tr>
                <th className="py-2.5 px-6">{lang === 'en' ? 'Design Item' : 'विषय'}</th>
                <th className="py-2.5 px-4">{lang === 'en' ? 'Status' : 'स्थिति'}</th>
                <th className="py-2.5 px-4">{lang === 'en' ? 'Synchronized Specification' : 'एकीकृत विवरण'}</th>
                <th className="py-2.5 px-6 text-right">{lang === 'en' ? 'View' : 'देखें'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF4]">
              {[
                {
                  title: { en: '+8 ft As-Built Site Measurements (25–26 Dec)', hi: '+8 ft असली साइट माप (25–26 दिसं.)' },
                  locked: false,
                  detail: {
                    en: 'Confirmed: straight slanted north line, P3–P2–P1 straight, B2-N/M/S = 18′6″/18′/17′, porch 562.1 sf (33′/32′/30′6″), B5-KB = 9½″, B5-S = 16″ (porch depth), B5-SB cast earlier (excl.), S3 single slab (13′), walkway & landing +8′0″, rate ₹43/sf (≈₹68,500 prov.). Pending 27 Dec beam depths.',
                    hi: 'पुष्ट: सीधी तिरछी उत्तरी लाइन, सीधी P3–P2–P1, B2-N/M/S = 18′6″/18′/17′, बरामदा 562.1 sf, B5-KB = 9½″, B5-S = 16″, B5-SB पहले ढला, S3 एकल स्लैब, वॉकवे व लैंडिंग +8′0″, दर ₹43/sf (≈₹68,500 अनुमानित)। 27 दिसं. बीम ऊँचाइयाँ बाकी।',
                  },
                  pov: 'construction' as PovId,
                  mod: 'plus8-3d' as EmbeddedModuleId,
                  cta: { en: '+8 As-Built 3D', hi: '+8 असली 3D' },
                },
                {
                  title: { en: 'Outside Roof Access & Rear 4′ Walkway', hi: 'बाहरी छत सीढ़ी व 4′ पिछला रास्ता' },
                  locked: true,
                  detail: {
                    en: '3′3″ porch-roof door, walkway & landing flush at +8′0″ (26 Dec confirmed), 6-step outside roof stair, 4′ upper overhang & photo-verified openings synced.',
                    hi: '3′3″ बरामदा छत दरवाज़ा, वॉकवे व लैंडिंग +8′0″ समतल (26 दिसं. पुष्ट), 6-स्टेप बाहरी सीढ़ी, 4′ छज्जा व सही दरवाज़े/खिड़कियां सिंक।',
                  },
                  pov: 'garden' as PovId,
                  mod: 'garden-3d' as EmbeddedModuleId,
                  cta: { en: 'Garden 3D', hi: 'बगीचा 3D' },
                },
                {
                  title: { en: 'E17 Under S3 & S1 Slab Thickness', hi: 'S3 के नीचे E17 व S1 स्लैब मोटाई' },
                  locked: false,
                  detail: {
                    en: 'Target: terracotta jali under S3 (flush 7′0″ soffit). OPEN engineer check: S3 sheet & X-ray still show the 9″ brick wall (no hidden-beam bar schedule yet), S8 pier vs clear 15′ span is contradictory, and S1 5″ vs 6″/7″ thickness + C1/T1/S4 sign-off remain pending. Keep E17 props if already cast.',
                    hi: 'लक्ष्य: S3 के नीचे टेराकोटा जाली (सीधी 7′0″ छत)। खुली जांच: S3 शीट व X-ray में अभी 9″ ईंट दीवार है (हिडन बीम सरिया तय नहीं), S8 पिलर (8′ बनाम 15′ स्पैन) अनिर्णीत है, और S1 मोटाई (5″ बनाम 6″/7″) व C1/T1/S4 इंजीनियर पास होना बाकी है।',
                  },
                  pov: 'construction' as PovId,
                  mod: 's3-drawing' as EmbeddedModuleId,
                  cta: { en: 'S3 & Checklist', hi: 'S3 व चेकलिस्ट' },
                },
                {
                  title: { en: 'Main Entrance, Porch Jali & S2 Guard', hi: 'मुख्य प्रवेश, बरामदा जाली व S2 गार्ड' },
                  locked: true,
                  detail: {
                    en: 'Wall beside D1 stays solid; continuous west porch jali (south entrance); Store NE exterior door DS + solid S8 with Guest Wash Basin; full east-wall bedroom wardrobe with window sitting seat & SE open library; S2 loft framed glass panels.',
                    hi: 'D1 के पास दीवार ठोस; बरामदा पश्चिम जाली निरंतर (प्रवेश दक्षिण से); स्टोर उत्तर-पूर्वी दरवाज़ा DS + ठोस S8 पर गेस्ट वॉश बेसिन; बेडरूम पूरी पूर्वी दीवार अलमारी, विंडो सीट व SE लाइब्रेरी; S2 लॉफ्ट ग्लास पैनल।',
                  },
                  pov: 'interior' as PovId,
                  mod: 'inside-3d' as EmbeddedModuleId,
                  cta: { en: 'Inside 3D', hi: 'इंटीरियर 3D' },
                },
                {
                  title: { en: 'Outdoor Bathroom Pavilion', hi: 'बाहरी बाथरूम पवेलियन' },
                  locked: true,
                  detail: {
                    en: 'Fired brick (9″) + warm lime plaster, Layout 4 half-size (14½ × 10½ ft) over NE septic tank, west entry.',
                    hi: '9″ पक्की ईंट व चूना प्लास्टर, सेप्टिक टैंक के ऊपर आधे आकार (14½ × 10½ फीट) का पवेलियन।',
                  },
                  pov: 'garden' as PovId,
                  mod: 'garden-3d' as EmbeddedModuleId,
                  cta: { en: 'Garden 3D', hi: 'बगीचा 3D' },
                },
                {
                  title: { en: 'Old Underground Tank (Under Passage)', hi: 'पैसेज के नीचे पुराना टैंक' },
                  locked: true,
                  detail: {
                    en: 'Garden Summer Store via 3-way Valve V7 (feeds 109 drippers via V6 Apr–Jun; 20,000 L round tank stays 100% for house).',
                    hi: 'वाल्व V7 द्वारा बगीचे का ग्रीष्म भंडार (अप्रैल–जून V6 द्वारा 109 ड्रिपर; 20,000 L गोल टंकी पूरी तरह घर के लिए)।',
                  },
                  pov: 'water' as PovId,
                  mod: undefined,
                  cta: { en: 'Water Plan', hi: 'जल योजना' },
                },
                {
                  title: { en: 'Audited Electrical Basis (C01–C20)', hi: 'ऑडिटेड इलेक्ट्रिकल प्लान (C01–C20)' },
                  locked: true,
                  detail: {
                    en: 'Boundary Meter → Store S0 MDB/ELDB (west of NE door DS, 3 kVA), Guest Wash Basin mirror light (PS-WB1), 1.5 HP Borewell, 1.5T AC on South Wall S30 @ +8′9″, S2 cast-in kitchen profile lights + 4 COB + 2 table projectors (no fan/pendant), V7 pump, No Geyser, Solar conduit.',
                    hi: 'बाउंड्री मीटर → स्टोर S0 MDB/ELDB (DS दरवाज़े के पश्चिम, 3 kVA), गेस्ट वॉश बेसिन मिरर लाइट (PS-WB1), 1.5 HP बोरवेल, दक्षिणी दीवार S30 (+8′9″) पर 1.5T AC, S2 किचन प्रोफ़ाइल लाइट + 4 COB + 2 टेबल प्रोजेक्टर (बिना पंखा/पेंडेंट), V7 पंप, बिना गीज़र, सोलर पाइप।',
                  },
                  pov: 'wiring' as PovId,
                  mod: 'wiring-walk' as EmbeddedModuleId,
                  cta: { en: 'Wiring Walk 3D', hi: 'वायरिंग वॉक 3D' },
                },
                {
                  title: { en: 'CSPDCL Phase & Optional Finishes', hi: 'CSPDCL फेज व वैकल्पिक फिनिशिंग' },
                  locked: false,
                  detail: {
                    en: 'CSPDCL check: 1-phase domestic cap is 5 kW (CSERC 2026–27) — settle 3-phase (4-core incomer) or ≤5 kW load before trenching ~9.6 kW load, plus boundary meter spot. Optional: S3 east jali split, brick-tile area, 37 kg SUG-C steel.',
                    hi: 'CSPDCL जांच: 1-फेज घरेलू सीमा 5 kW है (CSERC 2026–27) — ~9.6 kW लोड के लिए ट्रेंचिंग से पहले 3-फेज (4-कोर केबल) या ≤5 kW लोड तय करें व मीटर पिलर चुनें। वैकल्पिक: S3 पूर्वी जाली, ईंट टाइल, 37 kg SUG-C।',
                  },
                  pov: 'wiring' as PovId,
                  mod: 'elec-plans' as EmbeddedModuleId,
                  cta: { en: 'E-01–E-05', hi: 'E-01–E-05' },
                },
              ].map((row) => (
                <tr key={row.title.en} className="hover:bg-[#FAFBFD]">
                  <td className="py-3 px-6 font-semibold text-[#141619] whitespace-nowrap">
                    {row.title[lang]}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`font-mono text-[11.5px] font-semibold ${
                        row.locked ? 'text-[#16A34A]' : 'text-[#D68910]'
                      }`}
                    >
                      {row.locked
                        ? lang === 'en'
                          ? 'LOCKED'
                          : 'तय'
                        : lang === 'en'
                        ? 'OPEN'
                        : 'वैकल्पिक'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#4B5563]">{row.detail[lang]}</td>
                  <td className="py-3 px-6 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectPov(row.pov, row.mod)}
                      className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      {row.cta[lang]}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
