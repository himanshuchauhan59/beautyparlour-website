"use client";

import { useState } from "react";
import Image from "next/image";
import { RITUALS_DATA, RITUAL_CATEGORIES, CONCERN_FILTERS, Ritual } from "@/data/rituals";
import { Clock, Sparkles, ArrowRight, Search, FileText, CheckCircle2 } from "lucide-react";
import RitualDetailModal from "./RitualDetailModal";

interface RitualsMenuProps {
  onSelectRitual: (ritual: Ritual) => void;
}

export default function RitualsMenu({ onSelectRitual }: RitualsMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedConcern, setSelectedConcern] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("" );
  const [inspectRitual, setInspectRitual] = useState<Ritual | null>(null);

  const filteredRituals = RITUALS_DATA.filter((ritual) => {
    const matchesCategory =
      selectedCategory === "all" || ritual.category === selectedCategory;
    const matchesConcern =
      selectedConcern === "all" || ritual.concerns.includes(selectedConcern);
    const matchesSearch =
      searchQuery === "" ||
      ritual.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ritual.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ritual.botanicals.some((b) => b.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ritual.bestFor.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesConcern && matchesSearch;
  });

  return (
    <section id="rituals" className="py-28 sm:py-36 bg-[#FAF7F2] relative overflow-hidden">
      {/* Background Spatial Radiance */}
      <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#C2A784]/12 via-[#E6DBCB]/20 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#C2A784]/10 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float-reverse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-5 shadow-xs">
            <Sparkles className="w-3 h-3 text-[#AA8B62]" />
            <span>The Parlor Formulary & Haute Aesthetic Menu</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-5 font-normal leading-[1.1]">
            Bespoke Aesthetic Rituals & <br />
            <span className="italic text-gold-gradient">Couture Cellular Care</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light leading-relaxed">
            Every ritual is conducted inside your assigned private acoustic sanctuary. Formulations are freshly compounded moments before your arrival using cold-pressed botanicals and clinical cellular actives.
          </p>
        </div>

        {/* Floating Glass Dock: Search & Filters */}
        <div className="mb-14 p-4 sm:p-5 rounded-3xl glass-panel shadow-xl space-y-4 max-w-5xl mx-auto">
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <Search className="w-4 h-4 text-[#AA8B62] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search rituals, botanicals (collagen, rose, scalp...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white/90 border border-[#C2A784]/35 text-xs text-[#1C1917] placeholder-[#8C827A] focus:outline-hidden focus:border-[#AA8B62] focus:ring-2 focus:ring-[#AA8B62]/20 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#8C827A] hover:text-[#1C1917] cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {RITUAL_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#1C1917] text-[#FAF7F2] font-medium shadow-md scale-105"
                      : "bg-white/70 hover:bg-white text-[#715A3B] border border-[#C2A784]/25"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Concern Filter Tags */}
          <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pt-2 border-t border-[#C2A784]/20 no-scrollbar text-xs">
            <span className="text-[10px] uppercase tracking-wider text-[#78716C] mr-1 hidden sm:inline font-semibold">
              Filter by Concern:
            </span>
            {CONCERN_FILTERS.map((con) => {
              const isActive = selectedConcern === con.id;
              return (
                <button
                  key={con.id}
                  onClick={() => setSelectedConcern(con.id)}
                  className={`px-3 py-1 rounded-full text-[11px] transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#AA8B62] text-white font-medium shadow-xs"
                      : "bg-white/60 text-[#715A3B] border border-[#C2A784]/20 hover:border-[#AA8B62]"
                  }`}
                >
                  {con.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter Bar */}
        <div className="flex items-center justify-between text-xs text-[#78716C] mb-8 px-2">
          <span>Showing {filteredRituals.length} bespoke aesthetic curations</span>
          {(selectedCategory !== "all" || selectedConcern !== "all" || searchQuery !== "") && (
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedConcern("all");
                setSearchQuery("");
              }}
              className="text-[#AA8B62] hover:underline font-medium cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Ritual Cards Grid with Weightless 3D Lift */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredRituals.map((ritual) => (
            <div
              key={ritual.id}
              className="group relative rounded-3xl bg-white border border-[#C2A784]/35 hover:border-[#AA8B62] transition-all duration-500 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
            >
              {/* Card Visual Header Image with Cinematic Overlay */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-200">
                <Image
                  src={ritual.image}
                  alt={ritual.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"></div>

                {/* Overlaid Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-sm bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] text-[#E6DBCB] border border-white/15">
                    {ritual.suite}
                  </span>
                  {ritual.featured && (
                    <span className="px-2.5 py-1 rounded-sm bg-[#AA8B62] text-[10px] uppercase tracking-[0.2em] text-[#1C1917] font-semibold">
                      Signature
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#D5C2A7] block mb-0.5">
                      {ritual.artisan}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-medium leading-tight text-white">
                      {ritual.title}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                      {ritual.price}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-[#E6DBCB] justify-end">
                      <Clock className="w-3 h-3 text-[#C2A784]" />
                      <span>{ritual.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body Information */}
              <div className="p-6 sm:p-8 flex flex-col justify-between grow">
                <div>
                  <p className="text-xs text-[#8C827A] italic mb-3">
                    {ritual.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mb-6 font-light">
                    {ritual.description}
                  </p>

                  {/* Active Botanicals */}
                  <div className="mb-6 pt-4 border-t border-[#EAE2D5]">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#78716C] block mb-2.5 font-semibold">
                      Freshly Compounded Actives:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ritual.botanicals.map((botanical, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#EAE2D5] text-[#715A3B] text-[11px] font-light"
                        >
                          {botanical}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Target Focus */}
                  <div className="flex items-center gap-1.5 text-xs text-[#78716C] mb-6">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#529E72] shrink-0" />
                    <span className="truncate">
                      <strong className="text-[#1C1917] font-medium">Target:</strong> {ritual.bestFor}
                    </span>
                  </div>
                </div>

                {/* Card Action Bar */}
                <div className="pt-4 border-t border-[#EAE2D5] flex items-center justify-between gap-3">
                  <button
                    onClick={() => setInspectRitual(ritual)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#715A3B] hover:text-[#1C1917] font-medium transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#AA8B62]" />
                    <span>View Protocol</span>
                  </button>

                  <button
                    onClick={() => onSelectRitual(ritual)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg"
                  >
                    <span>Reserve Suite</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Consultation Callout */}
        <div className="mt-20 p-8 sm:p-10 rounded-3xl glass-panel border border-[#C2A784]/35 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl text-center md:text-left">
            <h4 className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-medium mb-2">
              Require Bespoke Compounding or Dual-Treatment Pairing?
            </h4>
            <p className="text-xs sm:text-sm text-[#6B645C] font-light leading-relaxed">
              Our Master Aesthetician reviews skin elasticity and scalp telemetry prior to arrival. Explore our interactive session builder or take our 60-second diagnosis.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <a
              href="#customizer"
              className="px-7 py-3.5 rounded-sm bg-[#1C1917] text-[#FAF7F2] hover:bg-[#AA8B62] text-xs uppercase tracking-[0.2em] font-medium transition-all text-center shadow-md cursor-pointer"
            >
              Session Builder
            </a>
            <a
              href="#quiz"
              className="px-7 py-3.5 rounded-sm bg-white border border-[#AA8B62] text-[#1C1917] hover:bg-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-all text-center cursor-pointer"
            >
              Take 60-Sec Quiz
            </a>
          </div>
        </div>
      </div>

      {/* Protocol Deep-Dive Modal */}
      <RitualDetailModal
        ritual={inspectRitual}
        isOpen={Boolean(inspectRitual)}
        onClose={() => setInspectRitual(null)}
        onBook={(r) => {
          setInspectRitual(null);
          onSelectRitual(r);
        }}
      />
    </section>
  );
}
