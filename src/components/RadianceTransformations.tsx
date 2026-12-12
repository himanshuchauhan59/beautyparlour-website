"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { TRANSFORMATIONS_DATA } from "@/data/rituals";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

interface RadianceTransformationsProps {
  onReserveRitual: (ritualId: string) => void;
}

export default function RadianceTransformations({ onReserveRitual }: RadianceTransformationsProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [sliderPos, setSliderPos] = useState<number>(50); // 0 to 100 percentage
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = TRANSFORMATIONS_DATA[activeTab];

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPos(percentage);
    },
    []
  );

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section id="transformations" className="py-28 sm:py-36 bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#F4EFE6] relative overflow-hidden border-t border-[#C2A784]/20">
      {/* Background Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#C2A784]/15 via-[#E6DBCB]/20 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span>Interactive Telemetry & Clinical Evidence</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-4 font-normal leading-[1.1]">
            Radiance Transformations & <br />
            <span className="italic text-gold-gradient">Documented Facial Lift</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light leading-relaxed">
            Drag the interactive slider below to reveal immediate post-ritual outcomes. Every case is captured under calibrated museum daylight mirrors (CRI 98) with zero airbrushing or cosmetic filters.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-2 gap-2 sm:gap-4 no-scrollbar">
          {TRANSFORMATIONS_DATA.map((item, index) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(index);
                setSliderPos(50);
              }}
              className={`px-5 sm:px-7 py-3 rounded-full text-xs uppercase tracking-[0.16em] transition-all whitespace-nowrap cursor-pointer ${
                activeTab === index
                  ? "bg-[#1C1917] text-[#FAF7F2] font-medium shadow-xl scale-105"
                  : "bg-white/80 border border-[#C2A784]/30 text-[#715A3B] hover:border-[#AA8B62]"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Main Transformation Spotlight Card */}
        <div className="rounded-3xl glass-panel shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-white/80">
          
          {/* Visual Showcase: Real-time Interactive Drag Slider */}
          <div className="lg:col-span-7 bg-[#12100E] relative p-6 sm:p-8 flex flex-col justify-between">
            {/* Header info */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 z-10">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#C2A784] font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>CRI 98 Certified Telemetry</span>
              </span>

              <div className="flex items-center gap-2 text-[11px] text-[#A8A29E]">
                <span className="hidden sm:inline">Drag handle left/right to compare</span>
                <span className="px-2 py-0.5 rounded-sm bg-white/10 text-white font-mono text-[10px]">
                  {Math.round(sliderPos)}% Reveal
                </span>
              </div>
            </div>

            {/* Split Screen Container */}
            <div
              ref={containerRef}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onClick={(e) => handleMove(e.clientX)}
              className="relative h-[360px] sm:h-[460px] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-white/15"
            >
              {/* After Image (Full background) */}
              <div className="absolute inset-0">
                <Image
                  src={current.afterImage}
                  alt={`${current.title} - Post-Ritual Result`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-md bg-[#529E72]/90 backdrop-blur-md text-[10px] uppercase tracking-widest text-white font-medium shadow-md">
                  Post-Sanctuary Result
                </div>
              </div>

              {/* Before Image (Clipped overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src={current.beforeImage}
                  alt={`${current.title} - Baseline Initial`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] uppercase tracking-widest text-[#FAF7F2] border border-white/20">
                  Initial Baseline
                </div>
              </div>

              {/* Vertical Slider Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] z-20 pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                {/* Center Circle Grab Handle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#1C1917] border-2 border-[#C2A784] shadow-2xl flex items-center justify-center text-white text-xs">
                  <span className="text-[10px] tracking-tighter">◀ ▶</span>
                </div>
              </div>
            </div>

            {/* Photo Telemetry Indicator */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#D5C2A7]">
              <span>Session Duration: {current.duration}</span>
              <span className="text-[#C2A784] font-medium">{current.clientProfile}</span>
            </div>
          </div>

          {/* Details & Telemetry Notes in Glass Panel */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-white/90">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#AA8B62] font-semibold block mb-2">
                Aesthetic Telemetry Case 0{activeTab + 1}
              </span>

              <h3 className="font-editorial text-3xl text-[#1C1917] font-medium mb-2 leading-tight">
                {current.title}
              </h3>

              <p className="text-xs text-[#8C827A] italic mb-6">
                Curated via: {current.ritual}
              </p>

              {/* Before vs After Analysis */}
              <div className="space-y-4 mb-8">
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE2D5]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Initial Client Baseline:
                  </p>
                  <p className="text-xs text-[#57534E] font-light leading-relaxed">
                    {current.beforeNotes}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#529E72]/10 border border-[#529E72]/30">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#2D6A4F] mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Documented Outcome:</span>
                  </div>
                  <p className="text-xs text-[#1C1917] font-light leading-relaxed">
                    {current.afterNotes}
                  </p>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="pt-6 border-t border-[#EAE2D5] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#78716C]">Technique:</p>
                <p className="text-xs font-semibold text-[#1C1917]">{current.technique}</p>
              </div>

              <button
                onClick={() => {
                  const match =
                    activeTab === 0
                      ? "biologique-cellular-lift"
                      : activeTab === 1
                      ? "cranial-reset-head-spa"
                      : "couture-bridal-preview";
                  onReserveRitual(match);
                }}
                className="w-full sm:w-auto px-7 py-3.5 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Reserve Ritual</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
