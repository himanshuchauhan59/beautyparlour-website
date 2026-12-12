"use client";

import { useState } from "react";
import Image from "next/image";
import { BOTANICALS_DATA, Botanical } from "@/data/botanicals";
import { Leaf, MapPin, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

interface BotanicalApothecaryProps {
  onSelectRitualById: (ritualId: string) => void;
}

export default function BotanicalApothecary({ onSelectRitualById }: BotanicalApothecaryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeBotanical, setActiveBotanical] = useState<Botanical>(BOTANICALS_DATA[0]);

  const categories = [
    { id: "all", label: "All Formulations" },
    { id: "floral", label: "Cold Florals" },
    { id: "wood", label: "Cedar & Hinoki" },
    { id: "marine", label: "Marine Matrix" },
    { id: "fruit", label: "Bio-Fruit Actives" },
    { id: "mineral", label: "Volcanic Minerals" },
  ];

  const filtered =
    selectedCategory === "all"
      ? BOTANICALS_DATA
      : BOTANICALS_DATA.filter((b) => b.category === selectedCategory);

  return (
    <section id="apothecary" className="py-24 sm:py-32 bg-[#FAF7F2] relative overflow-hidden border-t border-[#C2A784]/20">
      {/* Decorative backdrop glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#C2A784]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE2D5]/70 border border-[#C2A784]/30 text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4">
            <Leaf className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span>The Parlor Apothecary Library</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C1917] tracking-tight mb-4 font-normal">
            Cold-Pressed Terroir & <span className="italic text-gold-gradient">Active Botanicals</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light leading-relaxed">
            We never use pre-bottled synthetic bases. Every extract is cold-compounded in our subterranean dispensary prior to your suite arrival, preserving fragile bioflavonoids, peptides, and living plant enzymes.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2 gap-2 sm:gap-3 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-[#1C1917] text-[#FAF7F2] font-medium shadow-xs"
                  : "bg-white border border-[#C2A784]/30 text-[#715A3B] hover:border-[#AA8B62]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Master Showcase: Interactive Cabinet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Botanical Ingredient Cards Selector */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#AA8B62] font-semibold block mb-2 px-1">
              Select Botanical Ingredient ({filtered.length} Discovered)
            </span>

            <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
              {filtered.map((botanical) => {
                const isSelected = activeBotanical.id === botanical.id;
                return (
                  <button
                    key={botanical.id}
                    onClick={() => setActiveBotanical(botanical)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-white border-[#AA8B62] shadow-md ring-1 ring-[#AA8B62]/30"
                        : "bg-white/70 hover:bg-white border-[#EAE2D5] text-[#78716C]"
                    }`}
                  >
                    <div className="flex items-center gap-3 truncate">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-[#C2A784]/30">
                        <Image
                          src={botanical.image}
                          alt={botanical.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="truncate">
                        <h4 className="font-editorial text-lg font-medium text-[#1C1917] truncate leading-snug">
                          {botanical.name}
                        </h4>
                        <p className="text-[11px] text-[#8C827A] italic truncate">
                          {botanical.latinName}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#EAE2D5]/60 text-[10px] uppercase tracking-wider text-[#715A3B]">
                        {botanical.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Telemetry Spotlight */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#C2A784]/40 shadow-xl overflow-hidden">
              {/* Visual Banner */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={activeBotanical.image}
                  alt={activeBotanical.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 700px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-sm bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] text-[#E6DBCB] border border-white/15">
                    {activeBotanical.category.toUpperCase()} ACTIVE
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#529E72]/90 text-[10px] uppercase tracking-wider text-white font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Pure Single-Estate Origin</span>
                  </span>
                </div>

                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="text-xs text-[#D5C2A7] italic block mb-0.5">
                    {activeBotanical.latinName}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium leading-tight text-white">
                    {activeBotanical.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#E6DBCB] mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C2A784]" />
                    <span>Terroir: {activeBotanical.origin}</span>
                  </div>
                </div>
              </div>

              {/* Body Telemetry */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* Harvest Method */}
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#EAE2D5]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C827A] font-semibold mb-1">
                    Artisan Extraction & Harvest Method:
                  </p>
                  <p className="text-xs sm:text-sm text-[#57534E] font-light leading-relaxed">
                    {activeBotanical.harvestMethod}
                  </p>
                </div>

                {/* Molecular Actives & Scent */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-[#C2A784]/25">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#AA8B62] font-semibold mb-2 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Key Molecular Compounds:</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeBotanical.molecularActives.map((compound, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-sm bg-[#FAF7F2] text-[11px] text-[#1C1917] font-mono border border-[#EAE2D5]"
                        >
                          {compound}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#C2A784]/25">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#AA8B62] font-semibold mb-1">
                      Sensory Aroma Profile:
                    </p>
                    <p className="text-xs text-[#57534E] italic font-light mt-1">
                      &ldquo;{activeBotanical.scentNotes}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Clinical Benefits */}
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#78716C] font-semibold mb-2.5">
                    Documented Dermal & Scalp Bio-Effects:
                  </p>
                  <ul className="space-y-2">
                    {activeBotanical.skinScalpBenefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-[#57534E]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#AA8B62] mt-1.5 shrink-0"></span>
                        <span className="leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Featured Rituals CTA */}
                <div className="pt-6 border-t border-[#EAE2D5]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#78716C] font-semibold mb-3">
                    Formulated Inside Signature Rituals:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {activeBotanical.featuredInRituals.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => onSelectRitualById(r.id)}
                        className="p-3 rounded-lg bg-[#F4EFE6] hover:bg-[#EAE2D5] border border-[#C2A784]/30 text-xs text-[#1C1917] font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer grow text-left"
                      >
                        <span className="truncate">{r.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#AA8B62] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

