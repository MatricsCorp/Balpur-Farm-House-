import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CONCRETE_MIX_GUIDE, COVER_SPECS, Lang, REBAR_SPECS } from '../data/projectData';
import { ELECTRICAL_CIRCUITS, WATER_VALVES } from '../data/povData';

interface QuickReferenceDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

export function QuickReferenceDrawer({ open, onClose, lang }: QuickReferenceDrawerProps) {
  const [tab, setTab] = useState<'rcc' | 'elec' | 'water'>('rcc');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-[#141619]/35 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-[460px] flex-col bg-white border-l border-[#E2E6EC] shadow-2xl">
        <div className="flex h-14 items-center justify-between border-b border-[#E2E6EC] px-5 shrink-0">
          <div>
            <h2 className="font-display text-[15.5px] font-semibold text-[#141619]">
              {lang === 'en' ? 'Quick Site Key' : 'त्वरित साइट संदर्भ'}
            </h2>
            <p className="text-[11.5px] text-[#6B7280]">
              {lang === 'en'
                ? 'Rebar & Mixes · Circuits C01–C20 · Valves V1–V8'
                : 'सरिया व मसाला · सर्किट C01–C20 · वाल्व V1–V8'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick reference"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#141619] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer 3-Tab Switcher */}
        <div className="border-b border-[#E2E6EC] bg-[#FAFBFD] px-5 py-2.5 shrink-0">
          <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#E2E6EC] bg-white p-1">
            <button
              type="button"
              onClick={() => setTab('rcc')}
              className={`h-8 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                tab === 'rcc' ? 'bg-[#141619] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              {lang === 'en' ? 'RCC · Steel' : 'सरिया/मसाला'}
            </button>
            <button
              type="button"
              onClick={() => setTab('elec')}
              className={`h-8 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                tab === 'elec' ? 'bg-[#141619] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              {lang === 'en' ? 'Elec · C01–20' : 'बिजली C01–20'}
            </button>
            <button
              type="button"
              onClick={() => setTab('water')}
              className={`h-8 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                tab === 'water' ? 'bg-[#141619] text-white' : 'text-[#4B5563] hover:text-[#141619]'
              }`}
            >
              {lang === 'en' ? 'Water · V1–V8' : 'जल V1–V8'}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {tab === 'rcc' && (
            <>
              <section>
                <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mb-2.5">
                  {lang === 'en' ? 'Rebar Color Key & 50d Laps' : 'सरिया रंग कोड व 50d लैप'}
                </h3>
                <div className="overflow-hidden rounded-lg border border-[#E2E6EC]">
                  <table className="w-full text-left border-collapse text-[12.5px]">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E6EC] text-[11px] font-semibold text-[#4B5563]">
                      <tr>
                        <th className="py-2 px-3">{lang === 'en' ? 'Size' : 'साइज़'}</th>
                        <th className="py-2 px-2 text-right">{lang === 'en' ? 'Order' : 'ऑर्डर'}</th>
                        <th className="py-2 px-2 text-right">{lang === 'en' ? '12m' : '12m'}</th>
                        <th className="py-2 px-3 text-right">{lang === 'en' ? '50d Lap' : '50d लैप'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEFF4]">
                      {REBAR_SPECS.map((bar) => (
                        <tr key={bar.dia}>
                          <td className="py-2.5 px-3 font-mono font-semibold text-[#141619]">
                            <span className="inline-flex items-center gap-2">
                              <span className="h-3 w-3 rounded-[2px]" style={{ backgroundColor: bar.color }} />
                              {bar.dia}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums">{bar.kg} kg</td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums">{bar.bars12m}</td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums font-medium">
                            {bar.lapMm} mm ({bar.lapIn})
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mb-2.5">
                  {lang === 'en' ? 'Concrete Cover Blocks' : 'कवर ब्लॉक'}
                </h3>
                <div className="divide-y divide-[#ECEFF4] rounded-lg border border-[#E2E6EC] overflow-hidden">
                  {COVER_SPECS.map((item) => (
                    <div key={item.member.en} className="flex justify-between px-3.5 py-2.5 text-[13px]">
                      <span className="text-[#374151]">{item.member[lang]}</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {item.cover} ({item.inch})
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mb-2">
                  {lang === 'en' ? '35 L Batching Box Mixes' : '35 L बक्सा माप मसाला'}
                </h3>
                <div className="space-y-2.5">
                  {CONCRETE_MIX_GUIDE.map((mix) => (
                    <div key={mix.grade} className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFD] p-3.5">
                      <div className="flex justify-between">
                        <span className="font-mono text-[13.5px] font-semibold">
                          {mix.grade} · {mix.ratio}
                        </span>
                        <span className="font-mono text-[12px] text-[#1D4ED8]">{mix.water}</span>
                      </div>
                      <div className="mt-1 text-[12px] text-[#4B5563]">{mix.where[lang]}</div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {tab === 'elec' && (
            <>
              <section className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFD] p-3.5 text-[12px] text-[#374151] space-y-1">
                <div className="font-semibold text-[#141619]">
                  {lang === 'en'
                    ? 'Incomer: Boundary Box → 2C / 4C×16 mm² Cu → Store S0'
                    : 'इनकमर: बाउंड्री बॉक्स → 2C / 4C×16 mm² Cu → स्टोर S0'}
                </div>
                <div>
                  {lang === 'en'
                    ? 'CSPDCL 1-Ph cap is 5 kW (~9.6 kW load requires 3-Ph 4-core or ≤5 kW sanction) · 36M MDB + 12W ELDB (3 kVA Inverter) · 1.5 HP Bore (C15) · 1.5T AC @ +8′9″ (C14) · S2 Kitchen Profiles · No Geyser'
                    : 'CSPDCL 1-फेज सीमा 5 kW (~9.6 kW लोड हेतु 3-फेज 4-कोर या ≤5 kW लोड तय करें) · 36M MDB + 12W ELDB · 1.5 HP बोर (C15) · 1.5T AC (C14) · S2 प्रोफ़ाइल लाइट · बिना गीज़र'}
                </div>
              </section>

              <section>
                <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mb-2.5">
                  {lang === 'en' ? 'Circuits C01–C20 Cheat Sheet' : 'सर्किट C01–C20 त्वरित सूची'}
                </h3>
                <div className="divide-y divide-[#ECEFF4] rounded-lg border border-[#E2E6EC] overflow-hidden">
                  {ELECTRICAL_CIRCUITS.map((c) => (
                    <div key={c.id} className="p-3 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[12.5px] font-semibold text-[#141619]">
                          {c.id} ·{' '}
                          <span
                            className={
                              c.board === 'ELDB'
                                ? 'text-[#1D4ED8]'
                                : c.board === 'Boundary'
                                ? 'text-[#16A34A]'
                                : 'text-[#B45309]'
                            }
                          >
                            {c.board}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-[#4B5563] tabular-nums">
                          {c.cable.split(' ')[0]} · {c.protection}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#4B5563]">{c.desc[lang]}</p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {tab === 'water' && (
            <section>
              <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mb-2.5">
                {lang === 'en' ? 'Seasonal Valve Cheat Sheet' : 'मौसमी वाल्व सारणी'}
              </h3>
              <div className="divide-y divide-[#ECEFF4] rounded-lg border border-[#E2E6EC] overflow-hidden">
                {WATER_VALVES.map((v) => (
                  <div key={v.id} className="p-3.5 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[13px] font-semibold text-[#C0392B]">
                        {v.id} · {v.where[lang]}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#4B5563]">{v.whenOpen[lang]}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </aside>
    </div>
  );
}
