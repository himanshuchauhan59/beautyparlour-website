"use client";

import Image from "next/image";
import { Crown, Check, Calendar, Sparkles } from "lucide-react";

interface BridalCoutureProps {
  onOpenBooking: (ritualId?: string) => void;
}

export default function BridalCouture({ onOpenBooking }: BridalCoutureProps) {
  const steps = [
    {
      period: "12 Weeks Prior",
      title: "Cellular Skin Architecture & Trichology",
      desc: "Comprehensive skin telemetry, facial contour mapping, and deep follicle treatment to establish a luminous, pore-refined canvas.",
    },
    {
      period: "4 Weeks Prior",
      title: "The 3-Hour Grand Atelier Trial",
      desc: "Full hair architecture, veil anchoring, custom color-matched foundation under 4 distinct lighting calibrations (Candle, Golden Hour, Church Daylight, Flash Photography).",
    },
    {
      period: "48 Hours Prior",
      title: "The Pre-Gown Cranial & Lymphatic Reset",
      desc: "Japanese head spa herbal waterfall rinse, tension release massage, and buccal drainage to remove water retention and ensure radiant ease.",
    },
    {
      period: "Wedding Morning",
      title: "The Sanctuary Buyout & Quiet Elegance",
      desc: "The entire atelier is closed to the outside world. Dedicated concurrent master artists, vintage champagne service, and tranquil dressing chambers.",
    },
  ];

  return (
    <section id="bridal" className="py-28 sm:py-36 bg-[#161311] text-[#FAF7F2] relative overflow-hidden">
      {/* Decorative Warm Lighting */}
      <div className="absolute -top-32 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#C2A784]/15 via-[#8D704A]/10 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>
      <div className="absolute -bottom-32 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#C2A784]/15 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float-reverse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#C2A784]/40 text-xs font-medium text-[#E6DBCB] uppercase tracking-[0.2em] mb-8 shadow-sm">
              <Crown className="w-3.5 h-3.5 text-[#C2A784]" />
              <span>Haute Bridal Atelier · The Private Pavilion</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.08] mb-6 font-normal">
              A Morning of Unhurried <br />
              <span className="italic text-gold-bright">Bridal Splendor.</span>
            </h2>

            <p className="text-base text-[#D5C2A7] font-light leading-relaxed mb-8">
              We believe a bride should never spend her wedding morning in a chaotic, noisy hotel room with artists tripping over luggage. Our Grand Bridal Suite is a serene private pavilion with daylight-balanced mirrors, couture dressing chambers, and dedicated champagne service.
            </p>

            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Check className="w-4 h-4 text-[#C2A784] shrink-0 mt-1" />
                <p className="text-sm text-[#E6DBCB] font-light leading-relaxed">
                  <strong className="text-white font-medium">Veil & Heirloom Crown Engineering:</strong> Custom structural pinning that withstands movement, weather, and hours of celebration.
                </p>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Check className="w-4 h-4 text-[#C2A784] shrink-0 mt-1" />
                <p className="text-sm text-[#E6DBCB] font-light leading-relaxed">
                  <strong className="text-white font-medium">Flash & Daylight Calibration:</strong> Makeup formulated to look hyper-natural in person while photographing without flashback or chalkiness.
                </p>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Check className="w-4 h-4 text-[#C2A784] shrink-0 mt-1" />
                <p className="text-sm text-[#E6DBCB] font-light leading-relaxed">
                  <strong className="text-white font-medium">Full Atelier Buyout Options:</strong> Privacy for up to 8 companions with private catering and dedicated styling stations.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onOpenBooking("couture-bridal-preview")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm bg-[#C2A784] hover:bg-[#AA8B62] text-[#12100E] text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-xl hover:shadow-2xl cursor-pointer hover:scale-[1.01]"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Bridal Trial</span>
              </button>

              <button
                onClick={() => onOpenBooking("trousseau-day-buyout")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm bg-transparent hover:bg-white/10 border border-[#C2A784]/50 text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-all cursor-pointer"
              >
                <span>Inquire Full Buyout</span>
              </button>
            </div>
          </div>

          {/* Right: The Bridal Protocol Timeline + Curated Bridal Image */}
          <div className="lg:col-span-6 space-y-6">
            {/* Visual Photography Accent */}
            <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden border border-[#C2A784]/40 shadow-2xl group">
              <Image
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
                alt="Haute Bridal Atelier Preparation"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-8">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C2A784] font-medium flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>The Grand Bridal Pavilion</span>
                  </span>
                  <p className="font-editorial text-2xl sm:text-3xl text-white font-medium leading-snug">
                    Sanctuary Dressing Chambers & Daylight Vanity
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline Container in Glass Panel */}
            <div className="rounded-3xl glass-panel-dark p-7 sm:p-9 border border-[#C2A784]/35 shadow-xl">
              <h3 className="font-editorial text-2xl sm:text-3xl text-white font-medium mb-1">
                The Couture Bridal Preparation Protocol
              </h3>
              <p className="text-xs text-[#C2A784] uppercase tracking-wider mb-8">
                Curated by our Master Bridal Concierge
              </p>

              <div className="space-y-7 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-[#C2A784]/40">
                {steps.map((step, idx) => (
                  <div key={idx} className="relative pl-9">
                    <span className="absolute left-1.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#12100E] border-2 border-[#C2A784] shadow-sm"></span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#C2A784] font-semibold block">
                      {step.period}
                    </span>
                    <h4 className="font-editorial text-xl text-white font-medium mt-1">
                      {step.title}
                    </h4>
                    <p className="text-xs text-[#D5C2A7]/90 leading-relaxed mt-1.5 font-light">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
