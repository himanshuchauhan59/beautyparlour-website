"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Sparkles, ArrowRight, Clock, Crown, VolumeX, ShieldCheck, Sun } from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const [ambientLight, setAmbientLight] = useState<"golden" | "daylight" | "candle">("golden");
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // 3D Antigravity mouse tracking for spatial depth
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const ambientThemes = {
    golden: {
      label: "Golden Hour Warmth (2700K)",
      bgOverlay: "bg-amber-900/30 mix-blend-color-burn",
      lumens: "Soft Ambient 2700K",
      scent: "Damask Rose & White Tea Distillate",
      acoustic: "STC 55 · Absolute Quiet",
    },
    daylight: {
      label: "Museum Daylight (CRI 98 / 5500K)",
      bgOverlay: "bg-stone-800/20 mix-blend-normal",
      lumens: "True Tone Daylight CRI 98",
      scent: "Smoked Hinoki & Cold Mint",
      acoustic: "STC 55 · Zero Echo",
    },
    candle: {
      label: "Candlelight Stillness (2200K)",
      bgOverlay: "bg-black/50 mix-blend-multiply",
      lumens: "Restorative 2200K",
      scent: "Wild Lavender & Warm Beeswax",
      acoustic: "STC 55 · Deep Stillness",
    },
  };

  const activeAmbiance = ambientThemes[ambientLight];

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-[#F7F3EC] via-[#FAF7F2] to-[#F5EFE6]">
      {/* Antigravity Spatial Backdrop: Glowing ambient orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-[#C2A784]/20 via-[#E6DBCB]/30 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#D5C2A7]/20 rounded-full blur-3xl pointer-events-none antigravity-float-delayed"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#C2A784]/15 rounded-full blur-3xl pointer-events-none antigravity-float-reverse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Proposition & Spatial Typography */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Exclusivity Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs font-medium text-[#715A3B] mb-8 shadow-sm">
              <Crown className="w-3.5 h-3.5 text-[#AA8B62]" />
              <span className="uppercase text-[11px] tracking-[0.22em] font-semibold">
                Single-Chair Private Suites · Soundproof Seclusion
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#1C1917] leading-[1.06] mb-6">
              Where Beauty Becomes an <br />
              <span className="italic font-light text-gold-gradient">Intimate Sanctuary.</span>
            </h1>

            {/* Narrative Subtitle */}
            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl mb-10 font-light">
              Step beyond the noise and foot traffic of traditional open salons. ÉLAN is an appointment-only sanctuary dedicated to private aesthetic rituals, Japanese cranial head spa cascades, cellular facial sculpting, and haute bridal coiffure. Every session unfolds within an acoustically insulated suite with 100% undivided master attention.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-14">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.02] cursor-pointer"
              >
                <span>Reserve Private Sanctuary</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#rituals"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-sm glass-panel hover:bg-white text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:border-[#AA8B62]"
              >
                <span>Explore Formularies</span>
              </a>

              <a
                href="#transformations"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-4 text-xs uppercase tracking-[0.16em] text-[#715A3B] hover:text-[#1C1917] font-medium transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#AA8B62]" />
                <span>View Results</span>
              </a>
            </div>

            {/* Trust Metrics in Glass Dock */}
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl glass-panel w-full">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-semibold">1 : 1</p>
                <p className="text-[11px] text-[#78716C] tracking-wide uppercase mt-0.5">Single-Guest Dedication</p>
              </div>
              <div className="border-x border-[#C2A784]/20 px-4">
                <p className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-semibold flex items-center gap-1">
                  <span>STC 55</span>
                </p>
                <p className="text-[11px] text-[#78716C] tracking-wide uppercase mt-0.5">Acoustic Isolation</p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-semibold">CRI 98</p>
                <p className="text-[11px] text-[#78716C] tracking-wide uppercase mt-0.5">Calibrated Daylight</p>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Antigravity Floating Spatial Sanctuary Window */}
          <div className="lg:col-span-5 relative perspective-1000">
            {/* Floating Telemetry Badge Above */}
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs text-[#715A3B] absolute -top-5 -left-4 z-20 shadow-md antigravity-float">
              <span className="w-2 h-2 rounded-full bg-[#529E72] animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-widest font-semibold">Live Telemetry · Active</span>
            </div>

            {/* Floating Discretion Badge Below */}
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel-dark text-xs text-[#E6DBCB] absolute -bottom-5 -right-4 z-20 shadow-lg antigravity-float-reverse">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C2A784]" />
              <span className="text-[10px] uppercase tracking-widest">Subterranean Valet Escort</span>
            </div>

            {/* 3D Tilt Container */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: isHovered ? "none" : "transform 0.5s ease-out",
              }}
              className="relative p-6 sm:p-7 rounded-3xl glass-panel preserve-3d shadow-2xl border border-white/70"
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#C2A784]/20">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#529E72] animate-pulse"></span>
                  <span className="text-xs uppercase tracking-[0.18em] font-medium text-[#715A3B]">
                    Sanctuary I · The Alabaster Salon
                  </span>
                </div>
                <span className="text-[10px] text-[#A8A29E] tracking-wider uppercase font-mono">
                  Private 1-on-1
                </span>
              </div>

              {/* Cinematic Simulated Room Window with Image */}
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-inner group">
                <Image
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"
                  alt="ÉLAN Private Sanctuary Suite"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                
                {/* Dynamic Lighting Overlay */}
                <div className={`absolute inset-0 transition-all duration-700 ${activeAmbiance.bgOverlay}`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30"></div>

                {/* Overlaid Badges inside window */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <div className="inline-block px-3 py-1 rounded-sm bg-black/50 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] text-[#E6DBCB] border border-white/15">
                      {activeAmbiance.label}
                    </div>
                    <VolumeX className="w-4 h-4 text-[#D5C2A7]" />
                  </div>

                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-[#D5C2A7] font-medium mb-1">
                      Current Room Profile
                    </p>
                    <h3 className="font-editorial text-2xl font-light text-white leading-tight">
                      Heated Italian Recline, Steam Canopy & Organic Rose Distillate
                    </h3>
                    <p className="text-[11px] text-[#E6DBCB]/90 mt-1.5 font-light flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#C2A784]" />
                      <span>Diffuser: {activeAmbiance.scent}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Lighting Switcher Controls */}
              <div className="mt-4 pt-4 border-t border-[#C2A784]/20">
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-[#78716C] font-semibold flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-[#AA8B62]" />
                    <span>Suite Lumens Calibration:</span>
                  </p>
                  <span className="text-[10px] text-[#AA8B62] font-mono font-medium">{activeAmbiance.lumens}</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setAmbientLight("golden")}
                    className={`px-2 py-2 rounded-sm text-xs text-center transition-all cursor-pointer ${
                      ambientLight === "golden"
                        ? "bg-[#1C1917] text-[#FAF7F2] font-semibold shadow-md"
                        : "bg-white/80 hover:bg-white text-[#715A3B] border border-[#C2A784]/20"
                    }`}
                  >
                    Golden 2700K
                  </button>
                  <button
                    onClick={() => setAmbientLight("daylight")}
                    className={`px-2 py-2 rounded-sm text-xs text-center transition-all cursor-pointer ${
                      ambientLight === "daylight"
                        ? "bg-[#1C1917] text-[#FAF7F2] font-semibold shadow-md"
                        : "bg-white/80 hover:bg-white text-[#715A3B] border border-[#C2A784]/20"
                    }`}
                  >
                    Daylight CRI 98
                  </button>
                  <button
                    onClick={() => setAmbientLight("candle")}
                    className={`px-2 py-2 rounded-sm text-xs text-center transition-all cursor-pointer ${
                      ambientLight === "candle"
                        ? "bg-[#1C1917] text-[#FAF7F2] font-semibold shadow-md"
                        : "bg-white/80 hover:bg-white text-[#715A3B] border border-[#C2A784]/20"
                    }`}
                  >
                    Candle 2200K
                  </button>
                </div>
              </div>

              {/* Real-time next slot */}
              <div className="mt-4 flex items-center justify-between text-xs text-[#715A3B] px-1 pt-1">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#AA8B62]" />
                  <span>Next Open Suite: Today at 2:00 PM</span>
                </span>
                <button
                  onClick={onOpenBooking}
                  className="text-[#1C1917] hover:text-[#AA8B62] font-semibold underline underline-offset-4 cursor-pointer"
                >
                  Claim Sanctuary →
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
