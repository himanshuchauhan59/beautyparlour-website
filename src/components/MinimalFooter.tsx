"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function MinimalFooter() {
  return (
    <footer className="bg-[#F7F3EC] border-t border-[#E7E2D9] py-12">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <span className="font-editorial text-lg tracking-[0.28em] text-[#1C1917]">
              É L A N
            </span>
            <p className="text-[9px] tracking-[0.35em] uppercase text-[#AA8B62] font-medium mt-0.5">
              Private Beauty Atelier
            </p>
          </div>

          {/* Contact Links */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 text-[11px] text-[#78716C] font-light">
            <a
              href="tel:+15558493526"
              className="flex items-center gap-1.5 hover:text-[#1C1917] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#AA8B62]" />
              <span>+1 (555) 849-ÉLAN</span>
            </a>
            <span className="hidden sm:block w-px h-3 bg-[#E7E2D9]" />
            <a
              href="https://wa.me/15558493526"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#1C1917] transition-colors"
            >
              <MessageCircle className="w-3 h-3 text-[#AA8B62]" />
              <span>Concierge WhatsApp</span>
            </a>
          </div>

          {/* Legal */}
          <div className="flex items-center gap-6 text-[10px] text-[#A8A29E]">
            <a href="#" className="hover:text-[#78716C] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#78716C] transition-colors">Terms</a>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="mt-10 pt-6 border-t border-[#E7E2D9]">
          <p className="text-[10px] text-[#B8B0A6] tracking-wide">
            © 2026 ÉLAN Private Beauty Atelier LLC · 448 Heritage Lane, Beverly Hills, CA 90210 · Strictly by private appointment
          </p>
        </div>
      </div>
    </footer>
  );
}

