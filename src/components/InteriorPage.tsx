import React, { useState } from 'react';
import { EmbeddedModuleId, Lang } from '../data/projectData';
import { CLADDING_OPTIONS, JALI_ZONES } from '../data/povData';
import { EmbeddedStage } from './EmbeddedStage';
import { TopCeilingOptions } from './TopCeilingOptions';

const INTERIOR_MODULES: EmbeddedModuleId[] = ['inside-3d', 'house-3d'];

const FINISH_SWATCHES = [
  { hex: '#EFE5D3', name: { en: 'Lime-Washed Walls', hi: 'चूना प्लास्टर दीवार' }, detail: 'Matte warm ivory' },
  { hex: '#D8D1C5', name: { en: 'Terrazzo Floor (Default)', hi: 'टेराज़ो फ़र्श (डिफ़ॉल्ट)' }, detail: 'Glossy stone-chip mosaic' },
  { hex: '#BB683D', name: { en: 'Terracotta Jali', hi: 'टेराकोटा जाली' }, detail: '8″ × 8″ quatrefoil' },
  { hex: '#A9553A', name: { en: 'Exposed Brick / Tile', hi: 'ईंट व क्लैडिंग टाइल' }, detail: '9″ × 2¾″ face' },
  { hex: '#7B4F2E', name: { en: 'Teak / Hardwood', hi: 'लकड़ी के दरवाज़े व कैबिनेट' }, detail: 'Doors & lower fronts' },
  { hex: '#E6DFD2', name: { en: 'Quartz Splashback', hi: 'क्वार्ट्ज़ स्प्लैशबैक' }, detail: 'Wipe-clean stove corner' },
];

interface InteriorPageProps {
  lang: Lang;
  interiorNotes: string;
  onChangeInteriorNotes: (notes: string) => void;
  isPageActive?: boolean;
}

export function InteriorPage({
  lang,
  interiorNotes,
  onChangeInteriorNotes,
  isPageActive = true,
}: InteriorPageProps) {
  const [activeMod, setActiveMod] = useState<EmbeddedModuleId>('inside-3d');

  return (
    <div className="mx-auto max-w-[1320px] px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-7 sm:space-y-10">
      {/* POV Editorial Header */}
      <header className="space-y-1.5 sm:space-y-2 border-b border-[#E2E6EC] pb-4 sm:pb-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px] sm:text-[12.5px] font-medium text-[#6B7280]">
          <span className="font-mono font-semibold text-[#1D4ED8]">03</span>
          <span>·</span>
          <span>
            {lang === 'en'
              ? 'Homeowner, Carpenter & Finishes Perspective'
              : 'गृहस्वामी, बढ़ई और इंटीरियर फिनिशिंग दृष्टिकोण'}
          </span>
          <span>·</span>
          <span>{lang === 'en' ? 'Eye Height 5′4″ 3D Walk' : '5′4″ ऊँचाई से 3D वॉकथ्रू'}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-[34px] font-semibold tracking-tight text-[#141619]">
          {lang === 'en' ? 'Interior Walkthrough, Jali & Finishes' : 'इंटीरियर वॉकथ्रू, जाली और फिनिशिंग'}
        </h1>
        <p className="max-w-3xl text-[13.5px] sm:text-[14.5px] text-[#4B5563] leading-relaxed">
          {lang === 'en'
            ? 'Stand inside the lime-washed 20 ft hall, walk upstairs onto the +7′5″ mezzanine and +8′0″ porch roof, toggle terracotta jali screens and morning/noon/evening sunlight, compare the improved kitchen stove corner, and test outer brick-cladding tile patterns.'
            : '20 फीट ऊँचे हॉल, किचन और ऊपरी मंजिल (+7′5″ व +8′0″) के अंदर चलकर देखें, सुबह-दोपहर-शाम की धूप में टेराकोटा जाली जांचें, बेहतर किचन स्टोव कॉर्नर और बाहरी ईंट-टाइल के पैटर्न की तुलना करें।'}
        </p>
      </header>

      {/* Centerpiece: Embedded Eye-Height Inside View 3D Walkthrough */}
      <section>
        <EmbeddedStage
          moduleIds={INTERIOR_MODULES}
          activeModuleId={activeMod}
          onSelectModule={setActiveMod}
          lang={lang}
          heightClass="h-[64dvh] min-h-[400px] sm:h-[78vh] sm:min-h-[540px] max-h-[860px]"
          isPageActive={isPageActive}
        />
      </section>

      {/* Material & Finish Palette */}
      <section className="space-y-3.5">
        <h2 className="font-display text-xl font-semibold text-[#141619]">
          {lang === 'en' ? 'Material & Surface Palette' : 'सामग्री और रंग पैलेट'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {FINISH_SWATCHES.map((s) => (
            <div key={s.hex} className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
              <div className="h-14 w-full border-b border-[#ECEFF4]" style={{ backgroundColor: s.hex }} />
              <div className="p-3">
                <div className="text-[13px] font-semibold text-[#141619] leading-tight">
                  {s.name[lang]}
                </div>
                <div className="mt-1 text-[11.5px] text-[#6B7280]">{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Ceiling (+20′) — 3 Terracotta Clay-Pot Filler Slab Options */}
      <TopCeilingOptions lang={lang} />

      {/* Kitchen Fit-Out Summary (Dec 2026) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-4">
          <div>
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
              {lang === 'en' ? 'Kitchen Fit-Out · Improved 9 Dec 2026' : 'किचन फिट-आउट · 9 दिसंबर 2026 अपडेट'}
            </div>
            <h2 className="mt-1 font-display text-[18px] font-semibold text-[#141619]">
              {lang === 'en' ? 'L-Counter, Improved Stove Corner & Peninsula' : 'L-काउंटर, बेहतर स्टोव कोना और ब्रेकफ़ास्ट काउंटर'}
            </h2>
          </div>

          <div className="divide-y divide-[#ECEFF4] text-[13.5px]">
            <div className="py-2.5 flex justify-between gap-4">
              <span className="font-medium text-[#141619]">{lang === 'en' ? 'Worktop Height' : 'काउंटर ऊँचाई'}</span>
              <span className="font-mono text-[#4B5563] text-right">
                {lang === 'en'
                  ? '2′11″ (tucks neatly against 2′8″ unplastered WK sill · 6′0″ × 52″ up to 7′0″ S2 soffit)'
                  : '2′11″ (2′8″ कच्ची चौखट/सिल से सटा हुआ · 6′0″ × 52″ खिड़की 7′0″ S2 छत तक)'}
              </span>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <span className="font-medium text-[#141619]">{lang === 'en' ? 'Ceiling & Profile Lights' : 'छत व प्रोफ़ाइल लाइट'}</span>
              <span className="text-[#4B5563] text-right">
                {lang === 'en'
                  ? 'Flat 7′0″ S2 slab · Cast-in recessed LED profile (4 outer L-corners + 4 floating inner bars) + 4 COB spots & 2 table projectors, no fan'
                  : 'सीधी 7′0″ S2 छत · स्लैब में कंसील्ड LED प्रोफ़ाइल (4 बाहरी L-कोने + 4 भीतरी पट्टियाँ) + 4 COB स्पॉट व 2 टेबल प्रोजेक्टर, पंखा नहीं'}
              </span>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <span className="font-medium text-[#141619]">{lang === 'en' ? 'Improved Stove Bay' : 'बेहतर स्टोव कोना'}</span>
              <span className="text-[#4B5563] text-right">
                {lang === 'en'
                  ? '2′6″ 3-burner hob, quartz splashback, box chimney ducted out back, 2 spice shelves w/ LEDs, 3 deep pan drawers'
                  : '2′6″ हॉब, क्वार्ट्ज़ स्प्लैशबैक, बॉक्स चिमनी, LED के साथ 2 मसाला शेल्फ, 3 गहरे ड्रॉअर'}
              </span>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <span className="font-medium text-[#141619]">{lang === 'en' ? 'Breakfast Counter' : 'ब्रेकफ़ास्ट काउंटर'}</span>
              <span className="text-[#4B5563] text-right">
                {lang === 'en'
                  ? '5′6″ × 2′6″ waterfall peninsula, cook-side storage, 3 stools + twin small ceiling projector lamps at east profile dots'
                  : '5′6″ × 2′6″ काउंटर, स्टोरेज, 3 स्टूल + पूर्वी प्रोफ़ाइल डॉट्स पर 2 छोटे प्रोजेक्टर लैंप'}
              </span>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <span className="font-medium text-[#141619]">{lang === 'en' ? 'Under-Stair Storage' : 'सीढ़ी के नीचे कैबिनेट'}</span>
              <span className="text-[#4B5563] text-right">
                {lang === 'en'
                  ? 'Stepped drawers + 4′ appliance worktop + open shelf, sealed behind splashback'
                  : 'सीढ़ी के नीचे दराज़, 4′ काउंटर व खुला शेल्फ'}
              </span>
            </div>
          </div>
        </div>

        {/* Terracotta Jali Placements */}
        <div className="lg:col-span-6 rounded-xl border border-[#E2E6EC] bg-white overflow-hidden flex flex-col">
          <div className="border-b border-[#E2E6EC] px-5 py-4 bg-[#FAFBFD]">
            <h2 className="font-display text-[17px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Terracotta Jali & Porch Terrace Shade (5 Zones)' : 'टेराकोटा जाली व बरामदा छत छाया सूची (5 क्षेत्र)'}
            </h2>
            <p className="text-[12.5px] text-[#6B7280]">
              {lang === 'en'
                ? 'Includes Under-S3 E17 continuous screen, full-height porch front jali, S2 glass guard, and two switchable +8′0″ porch roof sitting (9′×10′6″) / full east 7′ terracotta jali shade options.'
                : 'S3 के नीचे (E17) जाली, बरामदा फ्रंट पूरी जाली, S2 ग्लास पैनल और +8′0″ बरामदा छत पर NE लाउंज (9′×10′6″) / पूर्वी 7′ टेराकोटा जाली छाया के दोनों स्विच विकल्प शामिल हैं।'}
            </p>
          </div>
          <div className="divide-y divide-[#ECEFF4] flex-1">
            {JALI_ZONES.map((j) => (
              <div key={j.name.en} className="px-5 py-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-[#141619]">{j.name[lang]}</span>
                  <span className="font-mono text-[11.5px] text-[#BB683D] font-medium">{j.size}</span>
                </div>
                <div className="text-[12px] text-[#6B7280] mt-0.5">{j.location[lang]}</div>
                <p className="text-[12.5px] text-[#4B5563] mt-1">{j.purpose[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outer Wall Brick-Cladding Tile Comparison */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white overflow-hidden">
        <div className="border-b border-[#E2E6EC] px-5 py-4 bg-[#FAFBFD] flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Outer Wall Brick-Cladding Tile Options (West & South Faces)'
                : 'बाहरी दीवार ईंट-टाइल क्लैडिंग विकल्प (पश्चिम व दक्षिण)'}
            </h2>
            <p className="text-[12.5px] text-[#6B7280]">
              {lang === 'en'
                ? '9″ × 2¾″ face, ⅜″ mortar joints (3:1 module set from 6′8″ head line). Test all 5 bond patterns in Viewpoint 4 · Outside.'
                : '9″ × 2¾″ टाइल व ⅜″ जोड़। ऊपर 3D में "4 · Outside" व्यू से सभी 5 पैटर्न (Running, Stack, Upright, Herringbone, Diamond) देखें।'}
            </p>
          </div>
          <span className="text-[12px] font-mono text-[#6B7280]">North & East stay lime plaster</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="border-b border-[#E2E6EC] text-[11.5px] font-semibold text-[#6B7280]">
              <tr>
                <th className="py-2.5 px-5">{lang === 'en' ? 'Option' : 'विकल्प'}</th>
                <th className="py-2.5 px-4 text-right">{lang === 'en' ? 'Est. Area' : 'अनुमानित क्षेत्र'}</th>
                <th className="py-2.5 px-5">{lang === 'en' ? 'Coverage & Notes' : 'कवरेज व विवरण'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF4]">
              {CLADDING_OPTIONS.map((opt) => (
                <tr key={opt.id} className="hover:bg-[#FAFBFD]">
                  <td className="py-3 px-5 font-semibold text-[#141619] whitespace-nowrap">
                    {opt.name[lang]}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-[#1D4ED8] whitespace-nowrap">
                    {opt.area}
                  </td>
                  <td className="py-3 px-5 text-[#4B5563]">{opt.scope[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* S3 Mezzanine Bedroom (Above Store) — Adapted Moon-Arch Plan */}
      <section className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
              {lang === 'en' ? 'S3 Mezzanine (+7′5″ · Above Store & Passage)' : 'S3 मेज़ानाइन कमरा (+7′5″ · स्टोर के ऊपर)'}
            </div>
            <h2 className="mt-0.5 font-display text-[17px] font-semibold text-[#141619]">
              {lang === 'en'
                ? 'Moon-Arch Study & Flush-Floor Bedroom (12′7½″ × 15′0″ · 12′2″ Ceiling)'
                : 'मून-आर्च स्टडी और समतल फर्श बेडरूम (12′7½″ × 15′0″ · 12′2″ ऊँचाई)'}
            </h2>
          </div>
          <span className="font-mono text-[12px] text-[#1D4ED8] font-medium">
            {lang === 'en' ? 'Viewpoint 7 · S3 Room in 3D Walk' : '3D वॉक में व्यू 7 · S3 Room खोलें'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px] leading-relaxed">
          <div className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] p-3.5 space-y-1">
            <div className="font-semibold text-[#141619]">
              {lang === 'en' ? '1 · Flush Bed by East Jali (NE)' : '1 · पूर्वी जाली के पास समतल बेड'}
            </div>
            <p className="text-[#4B5563]">
              {lang === 'en'
                ? 'Eliminates the raised step from the reference video: a 5′6″×6′6″ timber frame sits flush on +7′5″ tiles against solid North wall S0, beside the sunlit E25 terracotta jali (3′7″ solid sill below +11′0″).'
                : 'रेफरेंस वीडियो वाली ऊँची सीढ़ी हटा दी गई है: 5′6″×6′6″ बेड सीधे +7′5″ फर्श पर उत्तरी दीवार S0 से सटा है और पूर्वी E25 जाली (+11′0″ के ऊपर) से सुबह की धूप मिलती है।'}
            </p>
          </div>
          <div className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] p-3.5 space-y-1">
            <div className="font-semibold text-[#141619]">
              {lang === 'en' ? '2 · Curved Moon Arch & L-Desk (NW)' : '2 · कर्व्ड मून-आर्च व L-स्टडी डेस्क'}
            </div>
            <p className="text-[#4B5563]">
              {lang === 'en'
                ? 'A sweeping oak moon-arch divider (Z=0..8′6″) separates the bed from the 5′0″ NW desk, peg rail & backlit upper cabinet on S0, with a rounded white-door L-return cabinet underneath.'
                : 'S0 दीवार से 8′6″ आगे आता लकड़ी का मून-आर्च बेड और स्टडी को अलग करता है — पश्चिम ओर 5′0″ डेस्क, पेग रेल, बैकलिट कैबिनेट और L-आकार स्टोरेज जुड़ा है।'}
            </p>
          </div>
          <div className="rounded-lg border border-[#ECEFF4] bg-[#FAFBFD] p-3.5 space-y-1">
            <div className="font-semibold text-[#141619]">
              {lang === 'en' ? '3 · Jute Lounge & S15 Wardrobe (South)' : '3 · जूट रग लाउंज व S15 अलमारी'}
            </div>
            <p className="text-[#4B5563]">
              {lang === 'en'
                ? 'Entering from S4 Gallery (SW corner), you step onto an open lounge with a 5′6″ round jute rug and rattan chair looking through the arch, with a 2′0″ wardrobe tucked against South wall S15.'
                : 'S4 बालकनी से प्रवेश करते ही 5′6″ गोल जूट रग और लाउंज चेयर वाला खुला हिस्सा मिलता है, और दक्षिणी दीवार S15 पर 2′0″ गहरी अलमारी रखी गई है।'}
            </p>
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-1">
          <label htmlFor="interior-notes" className="font-display text-[14.5px] font-semibold text-[#141619]">
            {lang === 'en'
              ? 'Custom Fit-Out Notes (Bedroom & S3 Mezzanine)'
              : 'इंटीरियर नोट्स (बेडरूम व S3 कमरा)'}
          </label>
          <span className="text-[12px] text-[#6B7280]">
            {lang === 'en' ? 'Auto-saved on this device' : 'स्वतः सुरक्षित'}
          </span>
        </div>
        <textarea
          id="interior-notes"
          rows={4}
          value={interiorNotes}
          onChange={(e) => onChangeInteriorNotes(e.target.value)}
          placeholder={
            lang === 'en'
              ? 'Jot down bed placement, wardrobe layout, S3 study/guest room furniture, or preferred tile pattern...'
              : 'बेडरूम फर्नीचर, अलमारी, S3 कमरे की व्यवस्था या पसंद के टाइल पैटर्न नोट करें...'
          }
          className="w-full rounded-lg border border-[#D1D5DB] bg-[#FAFBFD] p-3 text-[13.5px] text-[#141619] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
        />
      </section>
    </div>
  );
}
