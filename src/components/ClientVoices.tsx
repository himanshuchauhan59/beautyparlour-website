"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/data/faq";
import { Star, ShieldCheck, Quote, Sparkles } from "lucide-react";

export default function ClientVoices() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Reflections" },
    { id: "headspa", label: "Japanese Head Spa" },
    { id: "bridal", label: "Bridal Atelier" },
    { id: "facial", label: "Cellular Sculpting" },
  ];

  const filteredTestimonials = TESTIMONIALS.filter((t) => {
    if (selectedFilter === "all") return true;
    if (selectedFilter === "headspa") return t.ritual.toLowerCase().includes("head spa");
    if (selectedFilter === "bridal") return t.ritual.toLowerCase().includes("bridal");
    if (selectedFilter === "facial") return t.ritual.toLowerCase().includes("facial") || t.ritual.toLowerCase().includes("lift");
    return true;
  });

  return (
    <section className="py-28 sm:py-36 bg-[#F5EFE6] relative overflow-hidden">
      {/* Background Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#C2A784]/15 via-[#E6DBCB]/25 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
            <Star className="w-3.5 h-3.5 text-[#AA8B62] fill-[#AA8B62]" />
            <span>Patron Reflections & Society Endorsements</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-4 font-normal leading-[1.1]">
            Echoes from the <span className="italic text-gold-gradient">Sanctuary</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light leading-relaxed">
            From private bridal wedding mornings to weekly restorative cranial sessions, discover why our clients consider ÉLAN their most sacred beauty retreat.
          </p>

          {/* Aggregate Rating Pill */}
          <div className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-panel shadow-sm">
            <div className="flex gap-1 text-[#AA8B62]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-3.5 h-3.5 fill-[#AA8B62]" />
              ))}
            </div>
            <span className="text-xs font-semibold text-[#1C1917]">5.0 / 5.0</span>
            <span className="text-xs text-[#78716C]">· 128 Verified Patron Audits</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-1 gap-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition-all cursor-pointer ${
                selectedFilter === cat.id
                  ? "bg-[#1C1917] text-[#FAF7F2] font-medium shadow-md scale-105"
                  : "bg-white/70 hover:bg-white text-[#715A3B] border border-[#C2A784]/25"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid with Weightless Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredTestimonials.map((test, idx) => (
            <div
              key={idx}
              className="rounded-3xl glass-panel p-8 sm:p-9 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-white/80"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 text-[#AA8B62] fill-[#AA8B62]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#C2A784]/40" />
                </div>

                <p className="font-editorial text-lg text-[#1C1917] italic leading-relaxed mb-6 font-normal">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-[#C2A784]/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#1C1917]">{test.author}</h3>
                    <p className="text-xs text-[#78716C]">{test.role}</p>
                  </div>
                  {test.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#529E72] bg-[#529E72]/15 px-2.5 py-1 rounded-full font-medium">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified Patron</span>
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#AA8B62] mt-2 font-medium tracking-wide flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Ritual: {test.ritual}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
