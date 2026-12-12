"use client";

import { useState, useEffect } from "react";
import { Calendar, Menu, X, Phone, ShieldCheck, MessageCircle } from "lucide-react";
import SoundscapePlayer from "./SoundscapePlayer";

interface HeaderProps {
  onOpenBooking: (ritualId?: string) => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Rituals Formulary", href: "#rituals" },
    { label: "Transformations", href: "#transformations" },
    { label: "Sanctuary Suites", href: "#suites" },
    { label: "Session Builder", href: "#customizer" },
    { label: "Apothecary Lab", href: "#apothecary" },
    { label: "Bridal Atelier", href: "#bridal" },
    { label: "Patron Circle", href: "#circle" },
    { label: "Concierge & FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#C2A784]/25 shadow-xs py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Identity */}
          <a href="#" className="flex flex-col group" aria-label="ÉLAN Private Beauty Atelier Home">
            <span className="font-editorial text-2xl sm:text-3xl tracking-[0.2em] font-medium text-[#1C1917] group-hover:text-[#AA8B62] transition-colors">
              É L A N
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#AA8B62] font-medium">
              Private Beauty Parlor & Spa
            </span>
          </a>

          {/* Center Navigation - Desktop */}
          <nav className="hidden xl:flex items-center space-x-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.16em] text-[#1C1917]/80 hover:text-[#AA8B62] transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action & Live Status */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Ambient Soundscape Player */}
            <SoundscapePlayer />

            {/* Availability Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE2D5]/50 border border-[#C2A784]/30 text-[11px] text-[#715A3B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#529E72] animate-pulse"></span>
              <span className="tracking-wide">Suite Available Today</span>
            </div>

            {/* Reserve CTA */}
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reserve Suite</span>
            </button>
          </div>

          {/* Mobile menu and quick reserve button */}
          <div className="flex items-center gap-2 lg:hidden">
            <SoundscapePlayer />
            <button
              onClick={() => onOpenBooking()}
              className="px-3 py-1.5 rounded-sm bg-[#1C1917] text-[#FAF7F2] text-[11px] uppercase tracking-wider font-medium"
            >
              Reserve
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1C1917] hover:text-[#AA8B62] focus:outline-hidden"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-b border-[#C2A784]/30 px-6 py-6 shadow-xl animate-in slide-in-from-top-2">
          <div className="flex items-center gap-2 pb-4 mb-4 border-b border-[#C2A784]/20 text-xs text-[#715A3B]">
            <ShieldCheck className="w-4 h-4 text-[#AA8B62]" />
            <span>Strictly by Private Appointment Only · 100% Acoustic Quiet</span>
          </div>
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.16em] text-[#1C1917] hover:text-[#AA8B62] font-medium py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-6 mt-6 border-t border-[#C2A784]/20 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-sm bg-[#1C1917] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium text-center cursor-pointer"
            >
              Reserve Private Suite
            </button>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href="tel:+15558493526"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-sm bg-white border border-[#C2A784]/40 text-xs text-[#715A3B] tracking-wider"
              >
                <Phone className="w-3.5 h-3.5 text-[#AA8B62]" />
                <span>Call Desk</span>
              </a>
              <a
                href="https://wa.me/15558493526?text=Hello%20%C3%89LAN%20Concierge,%20I%20would%20like%20to%20inquire%20about%20a%20private%20suite%20reservation."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-sm bg-[#529E72]/15 border border-[#529E72]/40 text-xs text-[#2D6A4F] tracking-wider font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
