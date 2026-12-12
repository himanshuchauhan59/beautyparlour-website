"use client";

import { useState } from "react";
import { MessageSquare, X, Send, Sparkles, Shield, Phone, MessageCircle } from "lucide-react";

interface FAQQuickAnswer {
  q: string;
  a: string;
}

const QUICK_ANSWERS: FAQQuickAnswer[] = [
  {
    q: "How does subterranean valet & discretion work?",
    a: "Enter via Gate B on Heritage Lane. Our private valet attendant will take your vehicle and guide you through an unmonitored private elevator straight into our reception vestibule with zero public exposure.",
  },
  {
    q: "Can I request an NDA for high-profile visits?",
    a: "Yes. Simply tick 'Request Confidentiality Agreement' in our booking concierge drawer, and our legal team will dispatch a mutual NDA prior to your suite arrival.",
  },
  {
    q: "Are the botanical facials and head spas pregnancy-safe?",
    a: "Our Le Lift Cellulaire and Rose Petal Foot Rituals have dedicated pregnancy-safe adaptations with cold-pressed rosehip and gentle lymphatic drainage without essential oils or retinol.",
  },
  {
    q: "How do I book a full bridal party buyout?",
    a: "Select 'Private Atelier Sanctuary Full Buyout' or reach out to our concierge below. The entire pavilion will be closed to the public with concurrent master artists and champagne service.",
  },
];

export default function DiscreetConciergeChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<FAQQuickAnswer | null>(null);
  const [customMsg, setCustomMsg] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customMsg.trim()) {
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        setCustomMsg("");
      }, 4000);
    }
  };

  return (
    <>
      {/* Floating Trigger Pill on bottom-left */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full glass-panel-dark text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 shadow-2xl hover:scale-105 border border-[#C2A784]/40 cursor-pointer"
          aria-label="Open Discreet Concierge Inquiries"
        >
          <span className="w-2 h-2 rounded-full bg-[#C2A784] animate-pulse"></span>
          <MessageSquare className="w-4 h-4 text-[#C2A784]" />
          <span className="hidden sm:inline">Discreet Concierge</span>
          <span className="sm:hidden">Concierge</span>
        </button>
      </div>

      {/* Floating Concierge Popover Drawer */}
      {isOpen && (
        <div className="fixed bottom-22 left-4 sm:left-6 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[580px] rounded-3xl glass-panel-dark text-[#FAF7F2] shadow-2xl z-50 overflow-hidden flex flex-col border border-[#C2A784]/40 animate-in fade-in-50 slide-in-from-bottom-5">
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C2A784]/20 border border-[#C2A784]/40 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#C2A784]" />
              </div>
              <div>
                <h4 className="text-sm font-editorial text-white font-medium">
                  ÉLAN Private Concierge
                </h4>
                <p className="text-[10px] text-[#529E72] flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#529E72]"></span>
                  Direct Desk Active
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-[#A8A29E] hover:text-white cursor-pointer"
              aria-label="Close Concierge"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-5 overflow-y-auto space-y-4 grow">
            <p className="text-xs text-[#D5C2A7] font-light leading-relaxed">
              Welcome to ÉLAN. How may our concierge team assist your private visit today?
            </p>

            {/* Quick Inquiries List */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-[#A8A29E] font-semibold block">
                Frequently Inquired Topics:
              </span>
              {QUICK_ANSWERS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedQuestion(item)}
                  className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-[#E6DBCB] transition-colors cursor-pointer flex items-center justify-between"
                >
                  <span className="truncate">{item.q}</span>
                  <span className="text-[#C2A784] text-xs ml-2">→</span>
                </button>
              ))}
            </div>

            {/* Answer Display */}
            {selectedQuestion && (
              <div className="p-4 rounded-xl bg-[#C2A784]/15 border border-[#C2A784]/30 space-y-2 animate-in fade-in-50">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold text-white">
                    {selectedQuestion.q}
                  </span>
                  <button
                    onClick={() => setSelectedQuestion(null)}
                    className="text-[10px] text-[#A8A29E] hover:text-white ml-2 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-xs text-[#E6DBCB] font-light leading-relaxed">
                  {selectedQuestion.a}
                </p>
              </div>
            )}

            {/* Custom Inquiry Form */}
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-widest text-[#A8A29E] font-semibold block mb-2">
                Encrypted Direct Note:
              </span>
              {!isSent ? (
                <form onSubmit={handleSendCustom} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask our concierge anything..."
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    className="grow px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder-[#78716C] focus:outline-hidden focus:border-[#C2A784]"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-[#C2A784] text-[#12100E] hover:bg-[#AA8B62] transition-colors cursor-pointer"
                    aria-label="Send Note"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="p-3 rounded-xl bg-[#529E72]/20 border border-[#529E72]/40 text-xs text-[#529E72] flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>Note dispatched to private duty concierge desk.</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer Contact Actions */}
          <div className="p-4 border-t border-white/10 bg-black/40 grid grid-cols-2 gap-2 text-xs">
            <a
              href="tel:+15558493526"
              className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C2A784]" />
              <span>Call Concierge</span>
            </a>
            <a
              href="https://wa.me/15558493526?text=Hello%20%C3%89LAN%20Concierge,%20I%20am%20inquiring%20about%20a%20private%20sanctuary%20session."
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-[#529E72]/20 hover:bg-[#529E72]/30 border border-[#529E72]/40 text-[#529E72] flex items-center justify-center gap-2 font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}

