"use client";

import Image from "next/image";
import { SUITES } from "@/data/rituals";
import { Check, VolumeX, Sun, Coffee, Sparkles, ArrowRight } from "lucide-react";

interface SanctuarySuitesProps {
  onReserveSuite: (suiteName: string) => void;
}

export default function SanctuarySuites({ onReserveSuite }: SanctuarySuitesProps) {
  return (
    <section id="suites" className="py-28 sm:py-36 bg-[#F5EFE6] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#C2A784]/20 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#C2A784]/15 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float-reverse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
            <VolumeX className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span>Absolute Acoustic Seclusion & Architectural Quiet</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-4 font-normal leading-[1.1]">
            The Private <span className="italic text-gold-gradient">Sanctuary Suites</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light leading-relaxed">
            Every room at ÉLAN is an independent, single-chair architectural sanctuary. No curtain dividers. No passing foot traffic. Your appointment commands the entire room, its lighting, temperature, and bespoke aroma.
          </p>
        </div>

        {/* Suites Cards with Antigravity 3D Floating Presence */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {SUITES.map((suite, idx) => (
            <div
              key={suite.id}
              className="rounded-3xl glass-panel border border-white/80 overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2.5"
            >
              <div>
                {/* Suite Photography Header */}
                <div className="relative h-64 w-full overflow-hidden bg-stone-300">
                  <Image
                    src={suite.image}
                    alt={suite.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-sm bg-black/60 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.2em] text-[#E6DBCB] border border-white/15">
                      Sanctuary 0{idx + 1}
                    </span>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#529E72]/90 backdrop-blur-md text-[10px] uppercase tracking-wider text-white font-medium shadow-sm">
                      {suite.status}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h3 className="font-editorial text-2xl font-medium leading-snug">
                      {suite.name}
                    </h3>
                    <p className="text-xs text-[#D5C2A7] italic mt-0.5">
                      {suite.tagline}
                    </p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8">
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mb-6 font-light">
                    {suite.description}
                  </p>

                  {/* Highlight pill */}
                  <div className="p-3.5 rounded-xl bg-white/70 border border-[#C2A784]/30 text-xs text-[#715A3B] mb-6 flex items-center gap-2 shadow-xs">
                    <Sparkles className="w-4 h-4 text-[#AA8B62] shrink-0" />
                    <span className="font-medium text-[11px]">{suite.highlight}</span>
                  </div>

                  {/* Specs Grid */}
                  <div className="mb-6 space-y-2.5 border-y border-[#EAE2D5] py-4 text-xs">
                    {suite.specs.map((sp, i) => (
                      <div key={i} className="flex justify-between text-[#57534E]">
                        <span className="text-[#8C827A]">{sp.label}:</span>
                        <span className="font-medium text-[#1C1917]">{sp.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Amenities List */}
                  <div>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-[#78716C] font-semibold mb-3">
                      Suite Appointments:
                    </p>
                    <ul className="space-y-2">
                      {suite.amenities.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-[#57534E]">
                          <Check className="w-3.5 h-3.5 text-[#AA8B62] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 sm:p-8 pt-0">
                <button
                  onClick={() => onReserveSuite(suite.name)}
                  className="w-full py-3.5 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 text-center cursor-pointer shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <span>Request This Sanctuary</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Environmental Standards Dock */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-start gap-4 p-5 rounded-2xl glass-panel shadow-sm">
            <VolumeX className="w-5 h-5 text-[#AA8B62] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">STC 55 Acoustic Isolation</p>
              <p className="text-xs text-[#78716C] mt-1 font-light leading-relaxed">
                Sound-dampened architectural walls isolate all exterior street noise and neighboring treatments.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl glass-panel shadow-sm">
            <Sun className="w-5 h-5 text-[#AA8B62] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">CRI 98 Calibrated Lumens</p>
              <p className="text-xs text-[#78716C] mt-1 font-light leading-relaxed">
                Precise daylight replication mirrors (2700K to 5500K) for authentic skin and makeup evaluation.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl glass-panel shadow-sm">
            <Coffee className="w-5 h-5 text-[#AA8B62] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">Private Refreshment Bar</p>
              <p className="text-xs text-[#78716C] mt-1 font-light leading-relaxed">
                Complimentary vintage champagne, ceremonial Uji matcha, or chilled cold herbal infusions served in-suite.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
