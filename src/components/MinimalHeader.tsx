"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Menu } from "lucide-react";

export default function MinimalHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF8F5]/96 backdrop-blur-sm border-b border-[#E7E2D9]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link href="/" aria-label="ÉLAN Home" className="flex flex-col leading-none group">
            <span className="font-editorial text-xl tracking-[0.28em] text-[#1C1917] group-hover:text-[#AA8B62] transition-colors duration-300">
              É L A N
            </span>
            <span className="text-[9px] tracking-[0.35em] uppercase text-[#AA8B62] font-medium mt-0.5">
              Private Atelier
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
            <a
              href="/#services"
              className="text-[11px] uppercase tracking-[0.2em] text-[#1C1917]/70 hover:text-[#1C1917] transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="/#philosophy"
              className="text-[11px] uppercase tracking-[0.2em] text-[#1C1917]/70 hover:text-[#1C1917] transition-colors font-medium"
            >
              Philosophy
            </a>
            <a
              href="/#visit"
              className="text-[11px] uppercase tracking-[0.2em] text-[#1C1917]/70 hover:text-[#1C1917] transition-colors font-medium"
            >
              Visit
            </a>
          </nav>

          {/* CTA + Mobile trigger */}
          <div className="flex items-center gap-4">
            <Link
              href="/reserve"
              className="hidden sm:inline-flex text-[11px] uppercase tracking-[0.22em] font-medium text-[#FAF8F5] bg-[#1C1917] hover:bg-[#AA8B62] px-6 py-2.5 transition-colors duration-300 cursor-pointer"
            >
              Reserve
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-1 text-[#1C1917]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#FAF8F5] flex flex-col px-8 py-10">
          <div className="flex justify-between items-start mb-16">
            <span className="font-editorial text-xl tracking-[0.28em] text-[#1C1917]">
              É L A N
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-1 text-[#1C1917]"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-8">
            {[
              { label: "Services", href: "/#services" },
              { label: "Philosophy", href: "/#philosophy" },
              { label: "Visit", href: "/#visit" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-4xl text-[#1C1917]/80 hover:text-[#1C1917] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto">
            <Link
              href="/reserve"
              onClick={() => setMenuOpen(false)}
              className="block text-center w-full py-4 text-[11px] uppercase tracking-[0.25em] font-medium text-[#FAF8F5] bg-[#1C1917] hover:bg-[#AA8B62] transition-colors cursor-pointer"
            >
              Reserve a Suite
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

