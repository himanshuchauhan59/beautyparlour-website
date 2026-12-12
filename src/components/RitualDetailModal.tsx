"use client";

import Image from "next/image";
import { Ritual } from "@/data/rituals";
import { X, Clock, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";

interface RitualDetailModalProps {
  ritual: Ritual | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (ritual: Ritual) => void;
}

export default function RitualDetailModal({
  ritual,
  isOpen,
  onClose,
  onBook,
}: RitualDetailModalProps) {
  if (!isOpen || !ritual) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in-50">
      <div className="relative w-full max-w-3xl bg-[#FAF7F2] rounded-2xl border border-[#C2A784]/40 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#1C1917] text-[#FAF7F2] px-6 py-4 flex items-center justify-between border-b border-[#C2A784]/30 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C2A784]" />
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#E6DBCB]">
              Atelier Protocol Deep Dive
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#E6DBCB] hover:text-white transition-colors cursor-pointer"
            aria-label="Close Protocol View"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Top Banner with Image and Meta */}
          <div className="relative h-60 sm:h-72 rounded-xl overflow-hidden border border-[#C2A784]/30">
            <Image
              src={ritual.image}
              alt={ritual.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C2A784] font-medium mb-1">
                {ritual.suite} · {ritual.artisan}
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl text-white font-medium">
                {ritual.title}
              </h2>
              <div className="flex items-center gap-4 text-xs text-[#E6DBCB] mt-2">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#C2A784]" />
                  <span>{ritual.duration}</span>
                </span>
                <span>•</span>
                <span className="font-semibold text-white text-sm">{ritual.price}</span>
              </div>
            </div>
          </div>

          {/* Narrative Description */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] font-medium text-[#715A3B] mb-2">
              Ritual Intention & Philosophy:
            </h3>
            <p className="text-sm text-[#57534E] font-light leading-relaxed">
              {ritual.description}
            </p>
          </div>

          {/* Step-by-Step Protocol Journey */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] font-medium text-[#715A3B] mb-4">
              The 4-Phase Treatment Architecture:
            </h3>
            <div className="space-y-3">
              {ritual.protocolSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#C2A784]/30 shadow-xs flex items-start gap-3.5"
                >
                  <span className="px-2 py-0.5 rounded-sm bg-[#1C1917] text-[#FAF7F2] text-[10px] uppercase tracking-widest font-mono shrink-0 mt-0.5">
                    {step.phase}
                  </span>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#1C1917]">
                      {step.name}
                    </h4>
                    <p className="text-xs text-[#6B645C] font-light mt-0.5 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compounded Botanicals */}
          <div className="p-5 rounded-xl bg-[#F4EFE6] border border-[#C2A784]/30">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#715A3B] mb-2">
              Freshly Compounded Active Ingredients:
            </h3>
            <div className="flex flex-wrap gap-2">
              {ritual.botanicals.map((botanical, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-sm bg-white border border-[#C2A784]/30 text-[#1C1917] text-xs font-light"
                >
                  {botanical}
                </span>
              ))}
            </div>
          </div>

          {/* Target & Discretion */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-white border border-[#EAE2D5]">
              <span className="text-[#8C827A] uppercase tracking-wider text-[10px] block mb-1">
                Ideal Candidate Profile
              </span>
              <p className="text-[#1C1917] font-medium">{ritual.bestFor}</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#EAE2D5] flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#529E72] shrink-0" />
              <div>
                <span className="text-[#8C827A] uppercase tracking-wider text-[10px] block mb-0.5">
                  Private Suite Guarantee
                </span>
                <p className="text-[#1C1917] text-xs">Zero outside interruptions or shared mirrors.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#FAF7F2] px-6 py-4 border-t border-[#C2A784]/30 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-[#78716C]">
            <span>Investment: </span>
            <span className="font-editorial text-xl font-semibold text-[#1C1917]">
              {ritual.price}
            </span>
            <span className="text-[#8C827A]"> ({ritual.duration})</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-sm border border-[#C2A784]/40 text-xs text-[#715A3B] hover:text-[#1C1917] cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBook(ritual);
              }}
              className="grow sm:grow-0 px-7 py-2.5 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium transition-colors shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Reserve Suite Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

