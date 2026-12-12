"use client";

import { TESTIMONIALS } from "@/data/faq";
import { useScrollReveal, useCountUp } from "@/hooks/useAnimeParallax";

export default function MinimalVoices() {
  const voices = TESTIMONIALS.slice(0, 2);

  // Quote blocks slide in from their respective sides
  const quoteLeftRef = useScrollReveal<HTMLDivElement>({
    delay: 0,
    translateY: 0,
    duration: 1000,
  });
  const quoteRightRef = useScrollReveal<HTMLDivElement>({
    delay: 180,
    translateY: 0,
    duration: 1000,
  });

  // Stat section fades in
  const statsRef = useScrollReveal<HTMLDivElement>({
    stagger: 160,
    delay: 100,
    translateY: 30,
    childSelector: "div",
  });

  // Count-up refs
  const count1Ref = useCountUp<HTMLSpanElement>(5, ".0", 1600);
  const count2Ref = useCountUp<HTMLSpanElement>(128, "", 1800);
  const count3Ref = useCountUp<HTMLSpanElement>(100, "%", 1400);

  return (
    <section className="py-32 lg:py-48 bg-[#1C1917]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Label */}
        <div className="flex items-center gap-6 mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#AA8B62] font-medium">
            Patron Reflections
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Quotes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-t border-white/10">
          {/* Quote 1 */}
          <div
            ref={quoteLeftRef}
            className="py-12 lg:py-16 lg:pr-16 border-b lg:border-b-0 lg:border-r border-white/10"
          >
            <span className="font-editorial text-[80px] leading-none text-[#AA8B62]/30 block mb-2 -ml-1">
              &ldquo;
            </span>
            <blockquote className="font-editorial text-xl sm:text-2xl lg:text-3xl text-white/90 font-light leading-relaxed italic mb-10 -mt-6">
              {voices[0].quote}
            </blockquote>
            <div className="flex flex-col gap-1">
              <p className="text-sm text-white font-medium">{voices[0].author}</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#AA8B62]">{voices[0].role}</p>
            </div>
          </div>

          {/* Quote 2 */}
          <div ref={quoteRightRef} className="py-12 lg:py-16 lg:pl-16">
            <span className="font-editorial text-[80px] leading-none text-[#AA8B62]/30 block mb-2 -ml-1">
              &ldquo;
            </span>
            <blockquote className="font-editorial text-xl sm:text-2xl lg:text-3xl text-white/90 font-light leading-relaxed italic mb-10 -mt-6">
              {voices[1].quote}
            </blockquote>
            <div className="flex flex-col gap-1">
              <p className="text-sm text-white font-medium">{voices[1].author}</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#AA8B62]">{voices[1].role}</p>
            </div>
          </div>
        </div>

        {/* Count-up Stats */}
        <div
          ref={statsRef}
          className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12"
        >
          <div>
            <p className="font-editorial text-5xl text-white font-light">
              <span ref={count1Ref}>5.0</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#78716C] mt-1">
              Average patron rating
            </p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-white/15" />
          <div>
            <p className="font-editorial text-5xl text-white font-light">
              <span ref={count2Ref}>128</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#78716C] mt-1">
              Verified audits
            </p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-white/15" />
          <div>
            <p className="font-editorial text-5xl text-white font-light">
              <span ref={count3Ref}>100</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#78716C] mt-1">
              Private, single-guest sessions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
