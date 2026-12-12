"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { RITUALS_DATA, Ritual } from "@/data/rituals";
import { useScrollReveal, useParallaxY, useTextReveal } from "@/hooks/useAnimeParallax";

const FEATURED = RITUALS_DATA.filter((r) => r.featured).slice(0, 3);

interface ServiceRowProps {
  ritual: Ritual;
  index: number;
}

function ServiceZigZagItem({ ritual, index }: ServiceRowProps) {
  const isEven = index % 2 === 0;

  // Parallax subtle drift on image
  const imgParallaxRef = useParallaxY<HTMLDivElement>(isEven ? -0.14 : -0.18);

  // Scroll reveal for text column
  const textRevealRef = useScrollReveal<HTMLDivElement>({
    delay: 80,
    translateY: 35,
    duration: 900,
  });

  return (
    <div className="py-20 sm:py-28 lg:py-36 border-t border-[#E7E2D9] first:border-t-0 last:border-b">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-24 items-center">
        
        {/* Image Column (Zig-Zag order: Even = Left, Odd = Right on desktop; Always top on mobile) */}
        <div
          className={`lg:col-span-6 order-1 ${
            isEven ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="relative group overflow-hidden bg-[#F0EAE1] aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] rounded-xs shadow-xs">
            {/* Parallax inner image */}
            <div
              ref={imgParallaxRef}
              className="absolute -inset-y-12 inset-x-0 scale-110 transition-transform duration-1000 ease-out group-hover:scale-115"
            >
              <Image
                src={ritual.image}
                alt={ritual.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Subtle luxury ambient tint */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

            {/* Suite identification tag */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between pointer-events-none text-white">
              <span className="text-[9px] uppercase tracking-[0.3em] font-medium px-3 py-1.5 bg-black/45 backdrop-blur-md border border-white/15">
                {ritual.suite}
              </span>
              <span className="text-[10px] tracking-[0.25em] font-light text-white/80">
                0{index + 1} / 0{FEATURED.length}
              </span>
            </div>
          </div>
        </div>

        {/* Text Content Column (Zig-Zag order: Even = Right, Odd = Left on desktop) */}
        <div
          ref={textRevealRef}
          className={`lg:col-span-6 order-2 flex flex-col justify-center ${
            isEven
              ? "lg:order-2 lg:pl-6 xl:pl-10"
              : "lg:order-1 lg:pr-6 xl:pr-10"
          }`}
        >
          {/* Eyebrow & Index */}
          <div className="flex items-center gap-4 mb-4">
            <span className="font-editorial text-xs tracking-[0.3em] text-[#C2A784]">
              NO. 0{index + 1}
            </span>
            <span className="w-6 h-px bg-[#C2A784]/60" />
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#AA8B62] font-medium">
              {ritual.category === "facials"
                ? "Cellular Facial Sculpting"
                : ritual.category === "headspa"
                ? "Imperial Japanese Head Spa"
                : "Haute Bridal Coiffure"}
            </p>
          </div>

          {/* Title */}
          <h3 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1C1917] font-light leading-[1.12] tracking-tight mb-4">
            {ritual.title}
          </h3>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#8C827A] italic font-light mb-6">
            {ritual.subtitle}
          </p>

          {/* Hairline */}
          <div className="w-12 h-px bg-[#E7E2D9] mb-6" />

          {/* Narrative Description */}
          <p className="text-sm sm:text-base text-[#57534E] font-light leading-relaxed mb-8 max-w-lg">
            {ritual.description}
          </p>

          {/* Active Botanicals Compounded */}
          <div className="mb-8 pt-4 border-t border-[#EAE2D5]/70">
            <p className="text-[9px] uppercase tracking-[0.3em] text-[#A8A29E] font-medium mb-3">
              Freshly Compounded Actives
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#715A3B] font-light">
              {ritual.botanicals.map((botanical, bIdx) => (
                <span key={bIdx} className="inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#C2A784]" />
                  <span>{botanical}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Metrics & Action Row */}
          <div className="pt-6 border-t border-[#E7E2D9] flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <div>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A29E] block mb-1">
                  Session
                </span>
                <span className="font-editorial text-xl text-[#1C1917] font-normal flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#AA8B62]" />
                  {ritual.duration}
                </span>
              </div>
              <div className="w-px h-8 bg-[#E7E2D9]" />
              <div>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A29E] block mb-1">
                  Investment
                </span>
                <span className="font-editorial text-xl text-[#1C1917] font-normal">
                  {ritual.price}
                </span>
              </div>
            </div>

            <Link
              href={`/reserve?ritual=${ritual.id}`}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF8F5] text-[10px] uppercase tracking-[0.25em] font-medium transition-colors duration-300 group cursor-pointer"
            >
              <span>Reserve Sanctuary</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function MinimalServices() {
  // Section heading word reveal
  const headRef = useTextReveal<HTMLHeadingElement>("words", 100);
  
  // Interstitial image parallax
  const bannerParallaxRef = useParallaxY<HTMLDivElement>(-0.22);
  
  // Quote text reveal
  const quoteRef = useScrollReveal<HTMLParagraphElement>({ delay: 200, translateY: 20 });

  return (
    <section id="services" className="pt-32 lg:pt-44 pb-0 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Label */}
        <div className="flex items-center gap-6 mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#AA8B62] font-medium">
            The Formulary
          </span>
          <div className="flex-1 h-px bg-[#E7E2D9]" />
        </div>

        {/* Intro headline */}
        <div className="max-w-xl mb-16 lg:mb-24">
          <h2
            ref={headRef}
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C1917] font-light leading-[1.08] tracking-tight mb-4"
          >
            Rituals composed for you alone.
          </h2>
          <p className="text-sm sm:text-base text-[#6B645C] font-light leading-relaxed">
            Every session is performed inside your dedicated, acoustically sealed private suite.
            Actives are freshly blended moments prior to your arrival.
          </p>
        </div>

        {/* Zig-Zag Service Cards */}
        <div className="space-y-0">
          {FEATURED.map((ritual, i) => (
            <ServiceZigZagItem
              key={ritual.id}
              ritual={ritual}
              index={i}
            />
          ))}
        </div>

        {/* Foot Note */}
        <div className="py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#A8A29E] font-light tracking-wide">
          <p>
            Additional formularies — haute coiffure, restorative body & hands — available upon private consultation.
          </p>
          <span className="text-[#C2A784] uppercase tracking-[0.2em] font-medium text-[10px]">
            Strictly 1:1 Dedication
          </span>
        </div>
      </div>

      {/* Full-bleed Parallax Interstitial Quote Banner */}
      <div className="relative h-[50vh] lg:h-[60vh] mt-16 overflow-hidden">
        <div
          ref={bannerParallaxRef}
          className="absolute inset-0 scale-125"
        >
          <Image
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2000&q=80"
            alt="ÉLAN Ritual — Cellular Facial"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-[#1C1917]/40 pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p
            ref={quoteRef}
            className="font-editorial text-white/90 text-3xl sm:text-5xl lg:text-6xl font-light italic tracking-tight text-center px-6 max-w-4xl"
          >
            &ldquo;Unhurried. Undivided. Unmatched.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
