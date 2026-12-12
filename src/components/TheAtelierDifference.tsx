import { Check, X, Shield, Sparkles } from "lucide-react";

export default function TheAtelierDifference() {
  const comparisons = [
    {
      feature: "Suite Architecture",
      standard: "Open bustling floor with 8-15 chairs, whirring dryers, and stranger foot traffic",
      elan: "Acoustically insulated private suite (STC 55) dedicated solely to you",
    },
    {
      feature: "Time & Pacing",
      standard: "Strict 45-min slots; practitioners often double-booked across chairs",
      elan: "Unhurried, spacious appointments with zero overlapping clients",
    },
    {
      feature: "Formulations & Actives",
      standard: "Standardized bulk bottles, synthetic silicones, and synthetic fragrance",
      elan: "Freshly compounded bio-actives, cold-pressed botanicals & pure 24K collagen",
    },
    {
      feature: "Master Attention",
      standard: "Stylist leaves during chemical processing to attend another client",
      elan: "100% undivided attention; your master artist remains present throughout",
    },
    {
      feature: "Sensory Environment",
      standard: "Loud salon pop music, phone alerts, and harsh solvent odors",
      elan: "Custom diffuser aroma, calibrated daylight lighting (CRI 98), binaural soundscape",
    },
    {
      feature: "Privacy & Discretion",
      standard: "Street-level glass windows completely exposed to sidewalk passersby",
      elan: "Discreet rear entrance, subterranean valet gate, and optional NDA protocol",
    },
  ];

  return (
    <section id="difference" className="py-28 sm:py-36 bg-[#FAF7F2] relative overflow-hidden">
      {/* Background Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#C2A784]/12 via-[#E6DBCB]/20 to-transparent rounded-full blur-3xl pointer-events-none antigravity-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] font-medium text-[#715A3B] uppercase tracking-[0.2em] mb-4 shadow-xs">
            <Shield className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span>The Parlor Philosophy & Standards</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#1C1917] tracking-tight mb-4 font-normal leading-[1.1]">
            The Standard Salon vs. <br />
            <span className="italic text-gold-gradient">The Élan Sanctuary</span>
          </h2>
          <p className="text-base text-[#6B645C] font-light leading-relaxed">
            We designed ÉLAN for the woman who values her mental calm as much as her aesthetic outcome. We removed every compromise of traditional salon culture.
          </p>
        </div>

        {/* Comparison Table in Refined Glass Panel */}
        <div className="rounded-3xl glass-panel overflow-hidden shadow-2xl border border-white/80 max-w-5xl mx-auto">
          {/* Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 bg-white/80 border-b border-[#C2A784]/25">
            <div className="hidden md:block md:col-span-3 p-6 text-xs uppercase tracking-[0.2em] text-[#78716C] font-semibold">
              Dimension
            </div>
            <div className="md:col-span-4 p-6 text-xs uppercase tracking-[0.2em] text-[#8C827A] font-semibold border-b md:border-b-0 md:border-r border-[#C2A784]/20 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400"></span>
              <span>Traditional High-Street Salon</span>
            </div>
            <div className="md:col-span-5 p-6 text-xs uppercase tracking-[0.2em] text-[#1C1917] font-semibold bg-[#FAF7F2]/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#529E72] animate-pulse"></span>
                <span className="text-gold-gradient font-bold text-sm tracking-wider">ÉLAN Private Atelier</span>
              </div>
              <span className="text-[10px] text-[#AA8B62] uppercase tracking-wider font-semibold">Our Standard</span>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#EAE2D5]">
            {comparisons.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 hover:bg-white/60 transition-colors"
              >
                {/* Mobile Dimension Label */}
                <div className="md:col-span-3 p-4 sm:p-6 flex items-center bg-[#FAF7F2]/40 md:bg-transparent border-b md:border-b-0 border-[#EAE2D5]">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]">
                    {row.feature}
                  </span>
                </div>

                {/* Standard Salon Column */}
                <div className="md:col-span-4 p-4 sm:p-6 flex items-start gap-3 text-xs sm:text-sm text-[#78716C] border-b md:border-b-0 md:border-r border-[#EAE2D5] font-light">
                  <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{row.standard}</span>
                </div>

                {/* ÉLAN Atelier Column */}
                <div className="md:col-span-5 p-4 sm:p-6 flex items-start gap-3 text-xs sm:text-sm text-[#1C1917] font-normal bg-[#FAF7F2]/30">
                  <Check className="w-4 h-4 text-[#AA8B62] shrink-0 mt-0.5" />
                  <span className="font-medium">{row.elan}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-[#715A3B] px-5 py-2 rounded-full glass-panel shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span>Guaranteed Zero Double-Booking · Full 48-Hour Rescheduling Grace Period</span>
          </div>
        </div>
      </div>
    </section>
  );
}
