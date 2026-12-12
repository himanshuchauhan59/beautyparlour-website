"use client";

import { useScrollReveal, useTextReveal } from "@/hooks/useAnimeParallax";

export default function MinimalPhilosophy() {
  const pillars = [
    {
      num: "I",
      title: "Complete Seclusion",
      body: "No open salon floor. No shared chairs. Each ritual unfolds inside a private, acoustically insulated suite — a space that belongs only to you for the duration of your appointment.",
    },
    {
      num: "II",
      title: "Undivided Craft",
      body: "One master practitioner. One guest. Zero interruptions. Our artisans do not work divided between chairs. The entire depth of their attention is yours from the first moment to the last.",
    },
    {
      num: "III",
      title: "Fresh Formulation",
      body: "Botanical actives are cold-pressed and compounded moments before your arrival, never pre-mixed or stored. The formulation prepared for you today exists for you alone.",
    },
  ];

  // Heading reveal
  const headRef = useTextReveal<HTMLHeadingElement>("words", 100);
  // Staggered pillar cards
  const pillarsRef = useScrollReveal<HTMLDivElement>({
    stagger: 180,
    delay: 80,
    translateY: 48,
    duration: 1000,
    childSelector: ".pillar",
  });

  return (
    <section id="philosophy" className="py-32 lg:py-48 bg-[#F7F3EC]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Label */}
        <div className="flex items-center gap-6 mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#AA8B62] font-medium">
            The Atelier Difference
          </span>
          <div className="flex-1 h-px bg-[#E0D9CE]" />
        </div>

        {/* Lede */}
        <div className="max-w-2xl mb-24 lg:mb-32">
          <h2
            ref={headRef}
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C1917] font-light leading-[1.1] tracking-tight"
          >
            We rebuilt what a beauty salon could be.
          </h2>
        </div>

        {/* Three Pillars */}
        <div
          ref={pillarsRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-[#E0D9CE]"
        >
          {pillars.map((p) => (
            <div
              key={p.num}
              className="pillar py-12 lg:py-16 lg:pr-12 border-b lg:border-b-0 lg:border-r border-[#E0D9CE] last:border-0 last:pr-0 lg:pl-12 lg:first:pl-0"
            >
              <span className="font-editorial text-xs tracking-[0.4em] text-[#C2A784] mb-6 block">
                {p.num}
              </span>
              <h3 className="font-editorial text-2xl text-[#1C1917] font-light mb-5 leading-snug">
                {p.title}
              </h3>
              <p className="text-sm text-[#78716C] font-light leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
