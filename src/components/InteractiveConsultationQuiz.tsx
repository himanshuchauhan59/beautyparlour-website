"use client";

import { useState } from "react";
import Image from "next/image";
import { RITUALS_DATA, Ritual } from "@/data/rituals";
import { Sparkles, ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";

interface InteractiveConsultationQuizProps {
  onSelectRitual: (ritual: Ritual) => void;
}

export default function InteractiveConsultationQuiz({
  onSelectRitual,
}: InteractiveConsultationQuizProps) {
  const [step, setStep] = useState<number>(1);
  const [goal, setGoal] = useState<string>("facial");
  const [sensory, setSensory] = useState<string>("rose");
  const [duration, setDuration] = useState<string>("90");

  const getMatchedRitual = (): Ritual => {
    if (goal === "bridal") {
      return RITUALS_DATA.find((r) => r.id === "couture-bridal-preview") || RITUALS_DATA[2];
    }
    if (goal === "headspa") {
      return RITUALS_DATA.find((r) => r.id === "cranial-reset-head-spa") || RITUALS_DATA[1];
    }
    if (goal === "restorative") {
      return RITUALS_DATA.find((r) => r.id === "botanical-manicure-pedicure") || RITUALS_DATA[4];
    }
    if (goal === "coiffure") {
      return RITUALS_DATA.find((r) => r.id === "haute-botanical-glaze") || RITUALS_DATA[3];
    }
    return RITUALS_DATA.find((r) => r.id === "biologique-cellular-lift") || RITUALS_DATA[0];
  };

  const matched = getMatchedRitual();

  const resetQuiz = () => {
    setStep(1);
    setGoal("facial");
    setSensory("rose");
    setDuration("90");
  };

  return (
    <section id="quiz" className="py-28 sm:py-36 bg-[#FAF7F2] relative overflow-hidden">
      {/* Background Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#C2A784]/15 via-[#E6DBCB]/25 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span>Interactive Parlor Diagnosis</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-4 font-normal leading-[1.1]">
            Find Your <span className="italic text-gold-gradient">Signature Ritual</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light max-w-xl mx-auto leading-relaxed">
            Answer three quick questions about your physical focus and sensory needs. Our formulary algorithm will calculate your ideal private sanctuary session.
          </p>
        </div>

        {/* Quiz Container with Glassmorphism */}
        <div className="rounded-3xl glass-panel p-7 sm:p-12 shadow-2xl border border-white/90">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#EAE2D5]">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#AA8B62]">
              {step <= 3 ? `Diagnostic Step 0${step} of 03` : "Ritual Prescription Ready"}
            </span>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`w-9 h-1.5 rounded-full transition-all duration-300 ${
                    step >= s ? "bg-[#1C1917]" : "bg-[#EAE2D5]"
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Step 1: Goal */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-medium leading-snug">
                1. What is your primary aesthetic or wellness intention today?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    id: "facial",
                    title: "Cellular Facial Sculpting & Lift",
                    desc: "Lymphatic drainage, collagen sheet infusion & jawline definition.",
                  },
                  {
                    id: "headspa",
                    title: "Japanese Cranial Head Spa & Scalp Detox",
                    desc: "Warm herbal waterfall cascade & profound mental tension release.",
                  },
                  {
                    id: "bridal",
                    title: "Bridal Architecture & Couture Artistry",
                    desc: "Veil placement, flawless photography finish & complete wedding styling.",
                  },
                  {
                    id: "coiffure",
                    title: "Haute Color Glaze & Silk Keratin",
                    desc: "Ammonia-free dimensional tone and liquid silk retexturing.",
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setGoal(opt.id);
                      setStep(2);
                    }}
                    className={`p-6 rounded-2xl text-left border transition-all cursor-pointer ${
                      goal === opt.id
                        ? "border-[#AA8B62] bg-white shadow-md ring-1 ring-[#AA8B62]/30 scale-[1.01]"
                        : "border-[#EAE2D5] hover:border-[#C2A784] bg-white/70 hover:bg-white"
                    }`}
                  >
                    <p className="font-editorial text-xl text-[#1C1917] font-medium mb-1.5">
                      {opt.title}
                    </p>
                    <p className="text-xs text-[#78716C] font-light leading-relaxed">
                      {opt.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Sensory Profile */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-medium leading-snug">
                2. Which sensory aroma and tactile element calls to you?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    id: "rose",
                    title: "Damask Rose & White Tea",
                    desc: "Sweet botanical milk, cooling cryo-mists, and soft hydration.",
                  },
                  {
                    id: "hinoki",
                    title: "Smoked Hinoki & Bergamot",
                    desc: "Deep grounding cedarwood notes with herbal waterfall cascade.",
                  },
                  {
                    id: "clean",
                    title: "Pure & Fragrance-Free",
                    desc: "Hypoallergenic cellular peptides with absolute clinical calm.",
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setSensory(opt.id);
                      setStep(3);
                    }}
                    className={`p-6 rounded-2xl text-left border transition-all cursor-pointer ${
                      sensory === opt.id
                        ? "border-[#AA8B62] bg-white shadow-md ring-1 ring-[#AA8B62]/30 scale-[1.01]"
                        : "border-[#EAE2D5] hover:border-[#C2A784] bg-white/70 hover:bg-white"
                    }`}
                  >
                    <p className="font-editorial text-lg text-[#1C1917] font-medium mb-1.5">
                      {opt.title}
                    </p>
                    <p className="text-xs text-[#78716C] font-light leading-relaxed">
                      {opt.desc}
                    </p>
                  </button>
                ))}
              </div>
              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs uppercase tracking-wider text-[#78716C] hover:text-[#1C1917] cursor-pointer font-medium"
                >
                  ← Back to Step 1
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Duration */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-medium leading-snug">
                3. How much time can you dedicate to your sanctuary retreat?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    id: "60",
                    title: "60 to 75 Minutes",
                    desc: "An intensive restorative reset that fits seamlessly into your day.",
                  },
                  {
                    id: "90",
                    title: "90 to 120 Minutes",
                    desc: "The classic unhurried immersion with dual treatment phases.",
                  },
                  {
                    id: "180",
                    title: "Half-Day / Full Buyout",
                    desc: "Complete private suite reservation with champagne & catering.",
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setDuration(opt.id);
                      setStep(4);
                    }}
                    className={`p-6 rounded-2xl text-left border transition-all cursor-pointer ${
                      duration === opt.id
                        ? "border-[#AA8B62] bg-white shadow-md ring-1 ring-[#AA8B62]/30 scale-[1.01]"
                        : "border-[#EAE2D5] hover:border-[#C2A784] bg-white/70 hover:bg-white"
                    }`}
                  >
                    <p className="font-editorial text-lg text-[#1C1917] font-medium mb-1.5">
                      {opt.title}
                    </p>
                    <p className="text-xs text-[#78716C] font-light leading-relaxed">
                      {opt.desc}
                    </p>
                  </button>
                ))}
              </div>
              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="text-xs uppercase tracking-wider text-[#78716C] hover:text-[#1C1917] cursor-pointer font-medium"
                >
                  ← Back to Step 2
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Matched Prescription */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in-50 duration-500">
              <div className="p-6 sm:p-9 rounded-2xl bg-gradient-to-br from-white via-[#FAF7F2] to-[#F4EFE6] border border-[#C2A784]/40 shadow-lg">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#EAE2D5]">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#529E72]/15 text-[#2D6A4F] text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>99.4% Formulatory Match</span>
                  </div>
                  <span className="font-editorial text-3xl font-semibold text-[#1C1917]">
                    {matched.price}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
                  <div className="md:col-span-8">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#AA8B62] block mb-1">
                      Prescribed Sanctuary: {matched.suite} · {matched.artisan}
                    </span>

                    <h3 className="font-editorial text-3xl font-medium text-[#1C1917] mb-2 leading-snug">
                      {matched.title}
                    </h3>
                    <p className="text-xs text-[#8C827A] italic mb-4">
                      {matched.subtitle} ({matched.duration})
                    </p>

                    <p className="text-sm text-[#57534E] font-light leading-relaxed mb-4">
                      {matched.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {matched.botanicals.map((bot, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-white border border-[#C2A784]/25 text-[11px] text-[#715A3B]">
                          {bot}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-4 relative h-52 rounded-2xl overflow-hidden border border-[#C2A784]/30 shadow-md">
                    <Image
                      src={matched.image}
                      alt={matched.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-[#C2A784]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={resetQuiz}
                    className="flex items-center gap-1.5 text-xs text-[#78716C] hover:text-[#1C1917] cursor-pointer font-medium"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Diagnosis</span>
                  </button>

                  <button
                    onClick={() => onSelectRitual(matched)}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Reserve This Ritual</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
