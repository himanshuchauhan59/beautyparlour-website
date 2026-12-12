import { Sparkles, ShieldCheck, Heart, Leaf, Star, Moon } from "lucide-react";

export default function AtmosphereBar() {
  const tenets = [
    { icon: ShieldCheck, text: "Strictly By Private Appointment" },
    { icon: Moon, text: "Acoustically Insulated Suites" },
    { icon: Leaf, text: "Cold-Pressed Organic Botanicals" },
    { icon: Sparkles, text: "Single-Guest Master Artistry" },
    { icon: Star, text: "Japanese Head Spa Waterfall" },
    { icon: Heart, text: "Couture Bridal Party Buyouts" },
  ];

  return (
    <div className="bg-[#1C1917] text-[#FAF7F2] py-4 border-y border-[#C2A784]/30 overflow-hidden relative">
      <div className="flex whitespace-nowrap animate-marquee">
        <div className="flex items-center space-x-10 shrink-0">
          {tenets.map((tenet, idx) => {
            const Icon = tenet.icon;
            return (
              <div key={idx} className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase font-light text-[#E6DBCB]">
                <Icon className="w-3.5 h-3.5 text-[#C2A784]" />
                <span>{tenet.text}</span>
                <span className="text-[#C2A784]/40 font-serif text-sm">✦</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center space-x-10 shrink-0 ml-10">
          {tenets.map((tenet, idx) => {
            const Icon = tenet.icon;
            return (
              <div key={`dup-${idx}`} className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase font-light text-[#E6DBCB]">
                <Icon className="w-3.5 h-3.5 text-[#C2A784]" />
                <span>{tenet.text}</span>
                <span className="text-[#C2A784]/40 font-serif text-sm">✦</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

