"use client";

import Link from "next/link";
import { useScrollReveal } from "@/hooks/useAnimeParallax";

export default function MinimalVisit() {
  // Left column slides in
  const leftRef = useScrollReveal<HTMLDivElement>({
    delay: 0,
    translateY: 50,
    duration: 1000,
  });
  // Right column slides in slightly after
  const rightRef = useScrollReveal<HTMLDivElement>({
    delay: 200,
    translateY: 50,
    duration: 1000,
  });

  return (
    <section id="visit" className="py-32 lg:py-48 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Label */}
        <div className="flex items-center gap-6 mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#AA8B62] font-medium">
            Visit
          </span>
          <div className="flex-1 h-px bg-[#E7E2D9]" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-t border-[#E7E2D9]">

          {/* Address + Hours */}
          <div ref={leftRef} className="lg:col-span-5 py-14 lg:pr-16">
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C1917] font-light leading-tight mb-10">
              The Sanctuary
            </h2>

            <div className="space-y-8 text-sm text-[#57534E] font-light leading-relaxed">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] mb-2">Address</p>
                <p>448 Heritage Lane, Pavilion No. 4<br />Beverly Hills, CA 90210</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] mb-2">Hours</p>
                <p>
                  Tuesday – Saturday &nbsp;&nbsp;9:00 AM – 7:00 PM<br />
                  Sunday &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Bridal Buyouts Only<br />
                  Monday &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Formulary Compounding
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] mb-2">Arrival</p>
                <p>
                  Complimentary subterranean valet via Gate B.<br />
                  Private elevator directly to the reception vestibule.
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Contact + Reserve */}
          <div
            ref={rightRef}
            className="lg:col-span-6 py-14 lg:pl-16 lg:border-l border-[#E7E2D9] border-t lg:border-t-0 flex flex-col justify-between gap-14"
          >
            <div className="space-y-8 text-sm font-light">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] mb-2">Concierge</p>
                <div className="space-y-2 text-[#57534E]">
                  <a href="tel:+15558493526" className="block hover:text-[#1C1917] transition-colors">
                    +1 (555) 849-ÉLAN
                  </a>
                  <a href="mailto:concierge@elan-parlor.com" className="block hover:text-[#1C1917] transition-colors">
                    concierge@elan-parlor.com
                  </a>
                  <a
                    href="https://wa.me/15558493526"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:text-[#1C1917] transition-colors"
                  >
                    Encrypted WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] mb-3">
                  High-Profile Arrangements
                </p>
                <p className="text-sm text-[#78716C] font-light leading-relaxed max-w-sm">
                  Discreet rear entrance, NDA arrangements, and security detail coordination
                  available. Contact our concierge before booking.
                </p>
              </div>
            </div>

            {/* Reserve CTA */}
            <div className="space-y-4">
              <Link
                href="/reserve"
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF8F5] text-[11px] uppercase tracking-[0.25em] font-medium transition-colors duration-300 cursor-pointer"
              >
                Reserve a Private Suite
              </Link>
              <p className="text-[10px] text-[#A8A29E] tracking-wide">
                Strictly by private appointment · 1–3 weeks recommended in advance
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
