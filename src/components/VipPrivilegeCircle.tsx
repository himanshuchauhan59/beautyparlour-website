"use client";

import { Crown, Check, Sparkles, ArrowRight } from "lucide-react";
import { VIP_MEMBERSHIP_TIERS } from "@/data/rituals";

interface VipPrivilegeCircleProps {
  onInquireMembership: (tierName: string) => void;
}

export default function VipPrivilegeCircle({ onInquireMembership }: VipPrivilegeCircleProps) {
  return (
    <section id="circle" className="py-28 sm:py-36 bg-[#12100E] text-[#FAF7F2] relative overflow-hidden">
      {/* Background Radiance & Gold Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-r from-[#C2A784]/15 via-[#8D704A]/10 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#C2A784]/40 text-xs font-medium text-[#E6DBCB] uppercase tracking-[0.2em] mb-4 shadow-sm">
            <Crown className="w-3.5 h-3.5 text-[#C2A784]" />
            <span>Private Patron Society · Strictly Capped</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-white tracking-tight mb-4 font-normal leading-[1.1]">
            The ÉLAN Circle & <span className="italic text-gold-bright">Private Keys</span>
          </h2>
          <p className="text-base text-[#D5C2A7] font-light leading-relaxed">
            For discerning patrons who regard their self-restoration not as an occasional indulgence, but as an indispensable physical and mental discipline. Limited to 40 patrons annually.
          </p>
        </div>

        {/* Tiers Grid with Weightless 3D Lift */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {VIP_MEMBERSHIP_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-500 relative ${
                tier.popular
                  ? "bg-gradient-to-b from-[#241E1A] to-[#161311] border-2 border-[#C2A784] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(194,167,132,0.25)] scale-100 lg:-translate-y-3"
                  : "bg-white/5 border border-[#C2A784]/30 hover:border-[#C2A784]/60 hover:-translate-y-1.5 hover:shadow-2xl"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-[#C2A784] text-[#12100E] text-[10px] uppercase tracking-[0.22em] font-bold shadow-xl flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Most Commanded Membership</span>
                </div>
              )}

              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C2A784] font-semibold block mb-1">
                  Private Allocation
                </span>
                <h3 className="font-editorial text-3xl text-white font-medium mb-1.5">
                  {tier.name}
                </h3>
                <p className="text-xs text-[#A8A29E] italic mb-6">
                  {tier.tagline}
                </p>

                <div className="pb-6 mb-6 border-b border-white/10">
                  <span className="font-editorial text-4xl text-white font-semibold">
                    {tier.investment}
                  </span>
                  <p className="text-[11px] text-[#A8A29E] mt-1.5 font-light">
                    Billed automatically · Cancel anytime with 30-day notice
                  </p>
                </div>

                <div className="space-y-3.5 mb-8">
                  <p className="text-[11px] uppercase tracking-wider text-[#C2A784] font-semibold">
                    Guaranteed Privileges:
                  </p>
                  <ul className="space-y-3">
                    {tier.privileges.map((priv, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#E6DBCB] font-light leading-relaxed">
                        <Check className="w-4 h-4 text-[#C2A784] shrink-0 mt-0.5" />
                        <span>{priv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="p-4 rounded-xl bg-black/50 border border-white/10 text-xs text-[#D5C2A7] mb-6 font-light leading-relaxed">
                  <strong className="text-white font-medium">Curated For:</strong> {tier.bestFor}
                </div>

                <button
                  onClick={() => onInquireMembership(tier.name)}
                  className={`w-full py-4 rounded-sm text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${
                    tier.popular
                      ? "bg-[#C2A784] hover:bg-[#AA8B62] text-[#12100E] shadow-xl hover:shadow-2xl hover:scale-[1.01]"
                      : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                  }`}
                >
                  <span>Inquire Private Key</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Private Guarantee Banner */}
        <div className="mt-16 p-6 rounded-2xl bg-white/5 border border-white/10 text-center max-w-2xl mx-auto flex items-center justify-center gap-3 text-xs text-[#D5C2A7] shadow-inner">
          <span className="w-2 h-2 rounded-full bg-[#529E72] animate-pulse"></span>
          <span>
            Patronage capped strictly at 40 active keys to ensure instantaneous suite availability on demand.
          </span>
        </div>
      </div>
    </section>
  );
}
