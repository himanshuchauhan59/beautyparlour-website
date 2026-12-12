"use client";

import { useState } from "react";
import { FAQ_DATA } from "@/data/faq";
import { MapPin, Clock, Phone, ChevronDown, HelpCircle, Car, ShieldCheck } from "lucide-react";

export default function LocationAndHours() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-28 sm:py-36 bg-[#FAF7F2] relative overflow-hidden">
      {/* Background Radiance */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#C2A784]/12 via-[#E6DBCB]/20 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Location, Arrival, Concierge */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
                <MapPin className="w-3.5 h-3.5 text-[#AA8B62]" />
                <span>The Sanctuary Grounds & Pavilion</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-4 font-normal leading-[1.1]">
                Discreet Arrival & <span className="italic text-gold-gradient">Concierge</span>
              </h2>

              <p className="text-sm sm:text-base text-[#6B645C] font-light leading-relaxed mb-8">
                Nestled within a private gated pavilion, ÉLAN provides tranquil refuge away from public observation. Private subterranean parking and elevator transit are standard for all guests.
              </p>

              {/* Detail Blocks in Glass Panels */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-5 rounded-2xl glass-panel shadow-sm">
                  <MapPin className="w-5 h-5 text-[#AA8B62] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                      Sanctuary Address
                    </h3>
                    <p className="text-xs text-[#57534E] mt-1 font-light leading-relaxed">
                      448 Heritage Lane, Sanctuary Pavilion No. 4<br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl glass-panel shadow-sm">
                  <Clock className="w-5 h-5 text-[#AA8B62] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                      Sanctuary Hours
                    </h3>
                    <p className="text-xs text-[#57534E] mt-1 font-light leading-relaxed">
                      Tuesday – Saturday: 9:00 AM – 7:00 PM<br />
                      Sunday: Reserved Exclusively for Bridal Buyouts<br />
                      Monday: Closed for Formulary Compounding
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl glass-panel shadow-sm">
                  <Car className="w-5 h-5 text-[#AA8B62] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                      Private Subterranean Valet
                    </h3>
                    <p className="text-xs text-[#57534E] mt-1 font-light leading-relaxed">
                      Complimentary covered valet via Gate B. Direct private elevator leads directly into our reception vestibule with zero street exposure.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl glass-panel shadow-sm">
                  <Phone className="w-5 h-5 text-[#AA8B62] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                      Direct Concierge Desk
                    </h3>
                    <p className="text-xs text-[#57534E] mt-1 font-light leading-relaxed">
                      Telephone: +1 (555) 849-ÉLAN (+1 555-849-3526)<br />
                      Encrypted Inquiries: concierge@elan-parlor.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
              <HelpCircle className="w-3.5 h-3.5 text-[#AA8B62]" />
              <span>Etiquette & Answers</span>
            </div>

            <h3 className="font-editorial text-3xl sm:text-4xl text-[#1C1917] font-medium mb-8 leading-tight">
              Frequently Addressed Curations
            </h3>

            <div className="space-y-4">
              {FAQ_DATA.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={index}
                    className="rounded-2xl glass-panel overflow-hidden transition-all duration-300 border border-white/80 shadow-md"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/90 transition-colors"
                    >
                      <span className="font-editorial text-xl text-[#1C1917] font-medium leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#AA8B62] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 text-sm text-[#57534E] font-light leading-relaxed border-t border-[#EAE2D5]/70 bg-white/40">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Discretion Assurance */}
            <div className="mt-8 p-5 rounded-2xl glass-panel flex items-center gap-3.5 text-xs text-[#715A3B]">
              <ShieldCheck className="w-5 h-5 text-[#529E72] shrink-0" />
              <span>
                Need an advance Non-Disclosure Agreement (NDA) or custom security protocol? Contact our concierge desk directly prior to booking.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
