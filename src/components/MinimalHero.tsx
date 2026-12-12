"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useParallaxY, useTextReveal, useScrollReveal } from "@/hooks/useAnimeParallax";

export default function MinimalHero() {
  // Right image drifts up at 20% scroll speed — classic parallax
  const imgParallaxRef = useParallaxY<HTMLDivElement>(-0.18);
  // Headline words cascade in
  const headlineRef = useTextReveal<HTMLHeadingElement>("words", 200);
  // Metrics row fades in with stagger
  const metricsRef = useScrollReveal<HTMLDivElement>({
    delay: 400,
    stagger: 120,
    translateY: 24,
    childSelector: "div",
  });
  // Sub-text + buttons reveal
  const bodyRef = useScrollReveal<HTMLDivElement>({
    delay: 100,
    stagger: 100,
    translateY: 30,
    childSelector: "p, div",
  });

  return (
    <section className="relative min-h-screen flex flex-col lg:grid lg:grid-cols-2 overflow-hidden bg-[#FAF8F5]">
      {/* Left — Editorial Text Column */}
      <div className="relative z-10 flex flex-col justify-end px-8 sm:px-14 lg:px-20 pt-40 pb-16 lg:py-32">
        {/* Eyebrow */}
        <p className="text-[10px] uppercase tracking-[0.4em] text-[#AA8B62] font-medium mb-8">
          Beverly Hills · By Private Appointment Only
        </p>

        {/* Headline — word-by-word stagger */}
        <h1
          ref={headlineRef}
          className="font-editorial text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-[#1C1917] leading-[1.0] tracking-tight mb-8"
        >
          Beauty as a private ritual.
        </h1>

        {/* Divider */}
        <div className="w-12 h-px bg-[#C2A784] mb-8" />

        {/* Body content */}
        <div ref={bodyRef} className="flex flex-col gap-8">
          <p className="text-[#57534E] font-light text-base sm:text-lg leading-relaxed max-w-sm">
            An appointment-only sanctuary. Single-chair, acoustically isolated suites
            where every ritual is composed solely for you.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Link
              href="/reserve"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF8F5] text-[11px] uppercase tracking-[0.25em] font-medium transition-colors duration-300 cursor-pointer"
            >
              <span>Reserve a Suite</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="#services"
              className="inline-flex items-center text-[11px] uppercase tracking-[0.2em] text-[#78716C] hover:text-[#1C1917] font-medium transition-colors py-4"
            >
              View Formulary
            </a>
          </div>
        </div>

        {/* Sparse Metrics — staggered on scroll */}
        <div
          ref={metricsRef}
          className="mt-16 pt-8 border-t border-[#E7E2D9] grid grid-cols-3 gap-6"
        >
          {[
            { stat: "1 : 1", label: "Dedicated Attention" },
            { stat: "STC 55", label: "Acoustic Isolation" },
            { stat: "CRI 98", label: "True-Tone Light" },
          ].map(({ stat, label }) => (
            <div key={label}>
              <p className="font-editorial text-2xl text-[#1C1917] font-normal">{stat}</p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#78716C] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right — Parallax Image */}
      <div className="relative h-72 lg:h-auto lg:min-h-screen overflow-hidden">
        {/* Inner wrapper is what actually moves */}
        <div
          ref={imgParallaxRef}
          className="absolute inset-0 scale-110" /* slightly over-scale to prevent edge gaps during parallax */
        >
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=85"
            alt="ÉLAN Private Sanctuary Suite"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        {/* Vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#FAF8F5]/20 lg:via-transparent lg:to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
