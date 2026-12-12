"use client";

import { useState } from "react";
import { RITUALS_DATA, RITUAL_ADDONS, Ritual, RitualAddon } from "@/data/rituals";
import { Sliders, Clock, Plus, Check, ArrowRight, Sparkles } from "lucide-react";

interface RitualCustomizerProps {
  onReserveCustomized: (ritual: Ritual, addons: RitualAddon[], totalPrice: number, totalMinutes: number) => void;
}

export default function RitualCustomizer({ onReserveCustomized }: RitualCustomizerProps) {
  const [selectedBaseId, setSelectedBaseId] = useState<string>(RITUALS_DATA[0].id);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(["addon-gold-eye"]);

  const baseRitual = RITUALS_DATA.find((r) => r.id === selectedBaseId) || RITUALS_DATA[0];

  const selectedAddons = RITUAL_ADDONS.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );

  const totalMinutes =
    baseRitual.durationMinutes +
    selectedAddons.reduce((acc, curr) => acc + curr.durationMinutes, 0);

  const totalPrice =
    baseRitual.priceNumeric +
    selectedAddons.reduce((acc, curr) => acc + curr.price, 0);

  const toggleAddon = (id: string) => {
    if (selectedAddonIds.includes(id)) {
      setSelectedAddonIds(selectedAddonIds.filter((item) => item !== id));
    } else {
      setSelectedAddonIds([...selectedAddonIds, id]);
    }
  };

  return (
    <section id="customizer" className="py-28 sm:py-36 bg-[#F5EFE6] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-[#C2A784]/20 via-[#E6DBCB]/30 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
            <Sliders className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span>The Parlor Apothecary & Formulation Lab</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-4 font-normal leading-[1.1]">
            Bespoke Session Builder & <br />
            <span className="italic text-gold-gradient">Add-On Formulary</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light leading-relaxed">
            Tailor your private sanctuary visit. Blend your foundational ritual with medical-grade cryogenic boosts, pure 24K collagen sheets, or herbal cranial steam.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Foundation & Add-ons Selection */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Select Foundation */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel shadow-lg border border-white/80">
              <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#AA8B62] block mb-2">
                1. Select Foundational Treatment Anchor
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-medium mb-5">
                Core Sanctuary Ritual
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {RITUALS_DATA.slice(0, 4).map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedBaseId(r.id)}
                    className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                      selectedBaseId === r.id
                        ? "border-[#AA8B62] bg-white shadow-md ring-1 ring-[#AA8B62]/30 scale-[1.01]"
                        : "border-[#EAE2D5] hover:border-[#C2A784] bg-white/70"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <p className="font-editorial text-lg font-medium text-[#1C1917] leading-snug">
                        {r.title}
                      </p>
                      <span className="font-semibold text-xs text-[#1C1917] ml-2 shrink-0">{r.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#78716C] mt-2">
                      <Clock className="w-3 h-3 text-[#AA8B62]" />
                      <span>{r.duration}</span>
                      <span>·</span>
                      <span className="truncate">{r.suite}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Choose Boosters & Add-ons */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel shadow-lg border border-white/80">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#AA8B62] block mb-1">
                    2. Curate Cellular Boosters & Add-Ons
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-medium">
                    Personalized Enhancements
                  </h3>
                </div>
                <span className="text-xs text-[#78716C] px-3 py-1 rounded-full bg-white/80 border border-[#C2A784]/20 font-medium">
                  {selectedAddonIds.length} Selected
                </span>
              </div>

              <div className="space-y-3">
                {RITUAL_ADDONS.map((addon) => {
                  const isSelected = selectedAddonIds.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#AA8B62] bg-white shadow-md ring-1 ring-[#AA8B62]/30 scale-[1.008]"
                          : "border-[#EAE2D5] hover:border-[#C2A784] bg-white/70"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                            isSelected
                              ? "bg-[#1C1917] border-[#1C1917] text-white"
                              : "border-[#C2A784] bg-white"
                          }`}
                        >
                          {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3 h-3 text-[#C2A784]" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-medium text-[#1C1917]">
                              {addon.name}
                            </h4>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EAE2D5] text-[#715A3B] uppercase tracking-wider font-medium">
                              {addon.category}
                            </span>
                          </div>
                          <p className="text-xs text-[#6B645C] font-light mt-1 leading-relaxed">
                            {addon.description}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-sm font-semibold text-[#1C1917]">
                          +${addon.price}
                        </span>
                        {addon.durationMinutes > 0 && (
                          <p className="text-[10px] text-[#78716C] mt-0.5 font-mono">
                            +{addon.durationMinutes} min
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Real-Time Dossier Summary Glass Dock */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-3xl glass-panel-dark text-[#FAF7F2] p-7 sm:p-8 shadow-2xl border border-[#C2A784]/35">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C2A784] font-medium flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Atelier Prescription Dossier</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-[#529E72] animate-pulse"></span>
              </div>

              {/* Base Treatment Summary */}
              <div className="mb-6">
                <p className="text-[10px] uppercase tracking-widest text-[#A8A29E] mb-1 font-semibold">
                  Selected Base Ritual
                </p>
                <div className="flex justify-between items-start">
                  <h4 className="font-editorial text-2xl text-white font-medium">
                    {baseRitual.title}
                  </h4>
                  <span className="font-semibold text-white ml-2 text-xl font-editorial">
                    {baseRitual.price}
                  </span>
                </div>
                <p className="text-xs text-[#D5C2A7] mt-1 font-light italic">
                  {baseRitual.subtitle}
                </p>
                <p className="text-xs text-[#A8A29E] mt-2">
                  Sanctuary: <span className="text-white font-medium">{baseRitual.suite}</span> · Assigned Artisan: <span className="text-white">{baseRitual.artisan}</span>
                </p>
              </div>

              {/* Add-ons List */}
              <div className="mb-6 pt-4 border-t border-white/10">
                <p className="text-[10px] uppercase tracking-widest text-[#A8A29E] mb-2.5 font-semibold">
                  Integrated Cellular Boosters ({selectedAddons.length})
                </p>
                {selectedAddons.length === 0 ? (
                  <p className="text-xs text-[#78716C] italic">No add-ons selected. Choose from list.</p>
                ) : (
                  <ul className="space-y-2">
                    {selectedAddons.map((add) => (
                      <li key={add.id} className="flex justify-between text-xs text-[#E6DBCB]">
                        <span>• {add.name}</span>
                        <span className="text-[#C2A784] font-medium">+${add.price}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Dynamic Totals */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 space-y-2 text-xs">
                <div className="flex justify-between text-[#A8A29E]">
                  <span>Total Reserved Suite Duration:</span>
                  <span className="text-white font-medium">{totalMinutes} Minutes</span>
                </div>
                <div className="flex justify-between text-[#A8A29E]">
                  <span>Acoustic Seclusion:</span>
                  <span className="text-[#529E72] font-medium">100% Private (No sharing)</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm sm:text-base font-semibold text-white">
                  <span>Calculated Investment:</span>
                  <span className="font-editorial text-3xl text-gold-bright">${totalPrice}</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => onReserveCustomized(baseRitual, selectedAddons, totalPrice, totalMinutes)}
                className="w-full py-4 rounded-sm bg-[#C2A784] hover:bg-[#AA8B62] text-[#1C1917] text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
              >
                <span>Reserve Custom Sanctuary</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#A8A29E] text-center mt-3 font-light">
                No prepayment required online · 48-Hour Complimentary Grace Period
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
