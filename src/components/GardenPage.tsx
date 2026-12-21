import React, { useState } from 'react';
import { ArrowRight, Droplets, Sun, Trees } from 'lucide-react';
import { EmbeddedModuleId, Lang, PovId } from '../data/projectData';
import { GARDEN_BEDS } from '../data/povData';
import { EmbeddedStage } from './EmbeddedStage';

const GARDEN_MODULES: EmbeddedModuleId[] = ['garden-3d', 'house-3d'];

interface GardenPageProps {
  lang: Lang;
  onSelectPov: (pov: PovId) => void;
  isPageActive?: boolean;
}

export function GardenPage({ lang, onSelectPov, isPageActive = true }: GardenPageProps) {
  const [activeMod, setActiveMod] = useState<EmbeddedModuleId>('garden-3d');
  const totalDrippers = GARDEN_BEDS.reduce((acc, b) => acc + b.drippers, 0);
  const totalLph = GARDEN_BEDS.reduce((acc, b) => acc + b.ratedLph, 0);

  return (
    <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-7 sm:space-y-10">
      {/* POV Editorial Header */}
      <header className="space-y-1.5 sm:space-y-2 border-b border-[#E2E6EC] pb-4 sm:pb-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px] sm:text-[12.5px] font-medium text-[#6B7280]">
          <span className="font-mono font-semibold text-[#1D4ED8]">04</span>
          <span>·</span>
          <span>
            {lang === 'en'
              ? 'Landscape, Outdoor Masonry & Homestead Perspective'
              : 'बगीचा, बाहरी बाथरूम और साइट लेआउट दृष्टिकोण'}
          </span>
          <span>·</span>
          <span>30 × 29 ft East Plot</span>
        </div>
        <h1 className="font-display text-2xl sm:text-[34px] font-semibold tracking-tight text-[#141619]">
          {lang === 'en' ? 'Garden, Outdoor Bathroom & Site Setup' : 'बगीचा, बाहरी बाथरूम पवेलियन और साइट'}
        </h1>
        <p className="max-w-3xl text-[13.5px] sm:text-[14.5px] text-[#4B5563] leading-relaxed">
          {lang === 'en'
            ? 'Explore the 30 × 29 ft east garden diorama in 3D — synchronized with the 12 Dec outside roof stair, 4 ft rear walkway, E17 jali screen under S3, locked fired-brick bathroom pavilion, and old passage tank.'
            : '30 × 29 फीट पूर्वी बगीचे का 3D मॉडल देखें — 12 दिसंबर की बाहरी छत सीढ़ी, 4′ पिछले रास्ते, S3 के नीचे E17 जाली स्क्रीन, तय पक्की ईंट बाथरूम और पुराने टैंक के साथ सिंक।'}
        </p>
      </header>

      {/* Centerpiece: Embedded Garden & Bathroom 3D */}
      <section>
        <EmbeddedStage
          moduleIds={GARDEN_MODULES}
          activeModuleId={activeMod}
          onSelectModule={setActiveMod}
          lang={lang}
          heightClass="h-[62dvh] min-h-[380px] sm:h-[74vh] sm:min-h-[520px] max-h-[820px]"
          isPageActive={isPageActive}
        />
      </section>

      {/* 3 Key Outdoor Structures & Site Decisions */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#141619]">
            <Trees className="h-4 w-4 text-[#2E7D5B]" />
            {lang === 'en' ? 'Bathroom Pavilion · Fired Brick + Lime Plaster (Locked)' : 'बाथरूम पवेलियन · पक्की ईंट व चूना प्लास्टर (तय)'}
          </div>
          <p className="text-[13px] text-[#4B5563] leading-relaxed">
            {lang === 'en'
              ? 'Locked finish: Layout 4 at half size (14½ × 10½ ft) in 9″ fired brick with warm lime plaster over the north-east septic tank, entrance facing west onto the covered path.'
              : 'तय सामग्री: उत्तर-पूर्व में सेप्टिक टैंक के ऊपर 9″ पक्की ईंट व चूना प्लास्टर में आधे आकार (14½ × 10½ फीट) का पवेलियन, पश्चिम की ओर प्रवेश द्वार।'}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#141619]">
            <Sun className="h-4 w-4 text-[#D68910]" />
            {lang === 'en' ? '14′ Tank + 7 × 8′ Mushroom Shed' : '14′ गोल टंकी + 7×8′ मशरूम शेड'}
          </div>
          <p className="text-[13px] text-[#4B5563] leading-relaxed">
            {lang === 'en'
              ? 'Sits in the garden south-west corner (20,000 L storage below, shaded mushroom shed above). Beds 1–3 trim to 10 ft; Bed 5 opens east of the tank for tomatoes.'
              : 'बगीचे के SW कोने में 20,000 L भूमिगत गोल टंकी और उसके स्लैब पर 7×8′ मशरूम शेड। टंकी के पूर्व में टमाटर के लिए नई क्यारी 5 बनाई गई है।'}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#141619]">
            <Droplets className="h-4 w-4 text-[#0284C7]" />
            {lang === 'en' ? 'Underground & Utility Clearances' : 'भूमिगत दूरी और सुरक्षा'}
          </div>
          <p className="text-[13px] text-[#4B5563] leading-relaxed">
            {lang === 'en'
              ? 'Borewell sits under the west porch, safely separated from the NE septic tank & soak pit. Keep grow bags & drip irrigation off the 3 ft east concrete apron above the old passage tank.'
              : 'बोरवेल पश्चिमी बरामदे के नीचे है, जो NE सेप्टिक/सोक-पिट से सुरक्षित दूरी पर है। पुराने टैंक के ऊपर पूर्वी 3′ कंक्रीट एप्रन पर ग्रो बैग न रखें।'}
          </p>
        </div>
      </section>

      {/* Complete 9-Zone Planting & Dripper Schedule */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
        <div className="border-b border-[#E2E6EC] px-5 py-4 bg-[#FAFBFD] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[18px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'East Garden Planting & Gravity Drip Layout'
                : 'पूर्वी बगीचा फसल व ड्रिप सिंचाई तालिका'}
            </h2>
            <p className="text-[12.5px] text-[#6B7280]">
              {lang === 'en'
                ? 'Fed directly via V6 disc-filter + PRV head unit from Borewell (V3) & Old Tank (V7) — bedroom +11′ roof stays completely tank-free. Plus nursery, compost bins & butterfly pea fence.'
                : 'बोरवेल (V3) व पुराने टैंक (V7) से सीधे V6 फ़िल्टर + PRV हेड यूनिट द्वारा ड्रिप सिंचाई — बेडरूम की +11′ छत पूरी तरह खाली रखी गई है।'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPov('water')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-[12.5px] font-medium text-[#141619] hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'Open 05 Water Plan' : '05 जल प्रबंधन खोलें'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
              <tr>
                <th className="py-2.5 px-5">{lang === 'en' ? 'Bed / Zone' : 'क्यारी / क्षेत्र'}</th>
                <th className="py-2.5 px-4">{lang === 'en' ? 'Suggested Crops & Placement' : 'सुझाई गई फसलें व विवरण'}</th>
                <th className="py-2.5 px-4 text-right">{lang === 'en' ? 'Drippers' : 'ड्रिपर'}</th>
                <th className="py-2.5 px-5 text-right">{lang === 'en' ? 'Rated L/h' : 'क्षमता L/h'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF4]">
              {GARDEN_BEDS.map((row) => (
                <tr key={row.bed.en} className="hover:bg-[#FAFBFD]">
                  <td className="py-3 px-5 font-semibold text-[#141619] whitespace-nowrap">
                    {row.bed[lang]}
                  </td>
                  <td className="py-3 px-4 text-[#4B5563]">{row.crops[lang]}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-[#141619]">
                    {row.drippers}
                  </td>
                  <td className="py-3 px-5 text-right font-mono tabular-nums text-[#374151]">
                    {row.ratedLph}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#FAFBFD] font-semibold">
                <td className="py-3 px-5 text-[#141619]" colSpan={2}>
                  {lang === 'en' ? 'Total Active Garden Drip System' : 'कुल सक्रिय ड्रिप सिंचाई प्रणाली'}
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-[#1D4ED8]">
                  {totalDrippers}
                </td>
                <td className="py-3 px-5 text-right font-mono tabular-nums text-[#1D4ED8]">
                  {totalLph} L/h
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Seasonal Watering Cadence footer */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ECEFF4] border-t border-[#E2E6EC] bg-[#FAFBFD] text-[12.5px]">
          <div className="p-4">
            <div className="font-semibold text-[#141619]">
              {lang === 'en' ? 'Summer (Mar–Jun)' : 'गर्मी (मार्च–जून)'}
            </div>
            <p className="mt-1 text-[#4B5563]">
              {lang === 'en'
                ? '30–40 min every morning (~200 L/day). In dry May, use Old Tank via V7 + kitchen greywater trench for perennial strip.'
                : 'हर सुबह 30–40 मिनट (~200 L/दिन)। मई में पुराने टैंक (V7) और ग्रेवॉटर ट्रेंच का उपयोग करें।'}
            </p>
          </div>
          <div className="p-4">
            <div className="font-semibold text-[#141619]">
              {lang === 'en' ? 'Winter (Nov–Feb)' : 'सर्दी (नवंबर–फरवरी)'}
            </div>
            <p className="mt-1 text-[#4B5563]">
              {lang === 'en'
                ? '20 min on alternate days. Calibrate run time via V6 pressure regulator (~246 L/h rated system capacity).'
                : 'एक दिन छोड़कर 20 मिनट। V6 प्रेशर रेगुलेटर के अनुसार समय जांचें (~246 L/h क्षमता)।'}
            </p>
          </div>
          <div className="p-4">
            <div className="font-semibold text-[#141619]">
              {lang === 'en' ? 'Monsoon (Jul–Sep)' : 'बरसात (जुलाई–सितंबर)'}
            </div>
            <p className="mt-1 text-[#4B5563]">
              {lang === 'en'
                ? 'Off. Run only after 7 consecutive dry days. Valve V4 allows surplus rainwater crossover to V6 during tank overflow.'
                : 'बंद। लगातार 7 सूखे दिन होने पर ही चलाएं।'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
