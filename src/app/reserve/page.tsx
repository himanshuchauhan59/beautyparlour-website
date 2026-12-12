"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Calendar as CalendarIcon,
  ShieldCheck,
  MapPin,
  Phone,
  Copy,
  Sparkles,
  MessageCircle,
  Volume2,
  Wind,
} from "lucide-react";
import { RITUALS_DATA, RITUAL_ADDONS, Ritual, RitualAddon } from "@/data/rituals";

const SUITES = [
  {
    id: "suite-1",
    name: "Suite I · The Alabaster Salon",
    type: "Cellular Facial Sculpting & Dermal Care",
    acoustic: "STC 55 Soundproof",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80",
    desc: "Heated Italian recline chair, pure daylight CRI 98 calibration, damask rose cryo-diffuser.",
  },
  {
    id: "suite-2",
    name: "Suite II · The Botanical Head Spa",
    type: "Japanese Scalp Trichology & Cranial Reset",
    acoustic: "STC 55 Soundproof",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
    desc: "Continuous warm herbal waterfall basin, Hinoki ozone steam canopy, zero-gravity recline.",
  },
  {
    id: "suite-3",
    name: "The Grand Bridal Wing",
    type: "Haute Bridal Coiffure & Couture Buyouts",
    acoustic: "STC 55 Soundproof",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
    desc: "Private 3-chamber pavilion with heirloom dressing mirrors, champagne bar, private vestibule.",
  },
];

const TIME_SLOTS = [
  { time: "09:30 AM", label: "Morning Stillness" },
  { time: "11:30 AM", label: "Priority Window" },
  { time: "02:00 PM", label: "Afternoon Light" },
  { time: "04:30 PM", label: "Twilight Session" },
];

const SCENT_PROFILES = [
  "Damask Rose & White Tea Distillate",
  "Smoked Hinoki Cypress & Cold Mint",
  "Wild Lavender & Warm Beeswax",
  "Unscented / Pure Hypoallergenic Air",
];

const SOUNDSCAPES = [
  "432Hz Binaural Delta Waves (Deep Rest)",
  "Solo Classical Cello & Japanese Koto",
  "Gentle Waterfall & Rain Resonance",
  "Absolute Silence (Acoustic STC 55)",
];

function ReserveContent() {
  const searchParams = useSearchParams();
  const initialRitualId = searchParams.get("ritual");

  const [selectedRitualId, setSelectedRitualId] = useState<string>(
    initialRitualId || RITUALS_DATA[0].id
  );
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>("suite-1");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("11:30 AM");
  const [scent, setScent] = useState<string>(SCENT_PROFILES[0]);
  const [soundscape, setSoundscape] = useState<string>(SOUNDSCAPES[0]);

  // Guest details
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [needNda, setNeedNda] = useState<boolean>(false);
  const [subterraneanValet, setSubterraneanValet] = useState<boolean>(true);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confCode, setConfCode] = useState<string>("");
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    if (initialRitualId) {
      const match = RITUALS_DATA.find((r) => r.id === initialRitualId);
      if (match) {
        setSelectedRitualId(match.id);
        if (match.category === "headspa") setSelectedSuiteId("suite-2");
        else if (match.category === "bridal") setSelectedSuiteId("suite-3");
        else setSelectedSuiteId("suite-1");
      }
    }
  }, [initialRitualId]);

  // Default date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const currentRitual =
    RITUALS_DATA.find((r) => r.id === selectedRitualId) || RITUALS_DATA[0];
  const currentSuite =
    SUITES.find((s) => s.id === selectedSuiteId) || SUITES[0];

  const activeAddons = RITUAL_ADDONS.filter((a) =>
    selectedAddonIds.includes(a.id)
  );
  const addonsTotal = activeAddons.reduce((sum, a) => sum + a.price, 0);
  const totalInvestment = currentRitual.priceNumeric + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim()) {
      setErrorMessage("Please enter your title and full name.");
      return;
    }
    if (!phone.trim() || phone.length < 7) {
      setErrorMessage("Please enter a private telephone contact for gate access.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const code = "ELN-" + Math.floor(100000 + Math.random() * 900000);
      setConfCode(code);
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 700);
  };

  const copyCodeToClipboard = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(confCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    }
  };

  const googleCalendarUrl = () => {
    const title = encodeURIComponent(`ÉLAN Sanctuary Reservation: ${currentRitual.title}`);
    const details = encodeURIComponent(
      `Inscription Code: ${confCode}\nSanctuary: ${currentSuite.name}\nRitual: ${currentRitual.title} (${currentRitual.price})\nAroma: ${scent}\nSoundscape: ${soundscape}\nArrival: Subterranean Gate B (Heritage Lane). Attendant will guide you directly to Private Vestibule No. 4.`
    );
    const location = encodeURIComponent("448 Heritage Lane, Pavilion 4, Beverly Hills, CA 90210");
    const dateFormatted = date.replace(/-/g, "");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dateFormatted}T113000Z/${dateFormatted}T130000Z`;
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] selection:bg-[#C2A784]/30 selection:text-[#1C1917]">
      {/* Top Navigation */}
      <header className="border-b border-[#E7E2D9] bg-[#FAF8F5]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#78716C] hover:text-[#1C1917] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Atelier</span>
          </Link>

          <Link href="/" className="flex flex-col items-center">
            <span className="font-editorial text-2xl tracking-[0.3em] text-[#1C1917]">
              É L A N
            </span>
            <span className="text-[9px] tracking-[0.35em] uppercase text-[#AA8B62] font-medium -mt-0.5">
              Sanctuary Inscription
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[#78716C]">
            <Phone className="w-3.5 h-3.5 text-[#AA8B62]" />
            <a href="tel:+15558493526" className="hover:text-[#1C1917] transition-colors">
              +1 (555) 849-ÉLAN
            </a>
          </div>
        </div>
      </header>

      {/* Main Reservation Container */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16 sm:py-24">
        {/* Confirmation Screen */}
        {isSubmitted ? (
          <div className="max-w-3xl mx-auto py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center mb-12">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#529E72]/15 text-[#2D6A4F] mb-6">
                <Check className="w-6 h-6 stroke-[2.5]" />
              </span>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#AA8B62] font-semibold mb-3">
                Reservation Inscribed
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C1917] font-light leading-tight mb-4">
                Your sanctuary has been prepared.
              </h1>
              <p className="text-sm sm:text-base text-[#6B645C] font-light max-w-lg mx-auto leading-relaxed">
                We have assigned your master practitioner and insulated your private suite for total acoustic quiet. A formal dossier has been sent to your private contact.
              </p>
            </div>

            {/* Inscription Dossier Slip */}
            <div className="bg-white border border-[#E7E2D9] p-8 sm:p-12 rounded-sm shadow-sm mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-[#E7E2D9] gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A29E] block mb-1">
                    Confidential Code
                  </span>
                  <p className="font-mono text-2xl text-[#1C1917] font-medium tracking-wider">
                    {confCode}
                  </p>
                </div>
                <button
                  onClick={copyCodeToClipboard}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#E7E2D9] hover:border-[#AA8B62] text-xs uppercase tracking-wider text-[#78716C] hover:text-[#1C1917] transition-colors self-start sm:self-auto cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#529E72]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm font-light">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#A8A29E] mb-1">
                    Patron
                  </p>
                  <p className="text-[#1C1917] font-medium">{name}</p>
                  <p className="text-xs text-[#78716C] mt-0.5">{phone}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#A8A29E] mb-1">
                    Schedule & Window
                  </p>
                  <p className="text-[#1C1917] font-medium">
                    {date || "Tomorrow"} · {timeSlot}
                  </p>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    Arrival 15 minutes prior recommended
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#A8A29E] mb-1">
                    Ritual
                  </p>
                  <p className="text-[#1C1917] font-medium">{currentRitual.title}</p>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    {currentRitual.duration} · {currentRitual.price}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#A8A29E] mb-1">
                    Assigned Sanctuary
                  </p>
                  <p className="text-[#1C1917] font-medium">{currentSuite.name}</p>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    Acoustic STC 55 · Undivided 1:1 Attention
                  </p>
                </div>

                {activeAddons.length > 0 && (
                  <div className="sm:col-span-2 pt-4 border-t border-[#E7E2D9]">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#A8A29E] mb-2">
                      Cellular Boosters Compounded
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeAddons.map((addon) => (
                        <span
                          key={addon.id}
                          className="px-3 py-1 bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#715A3B]"
                        >
                          {addon.name} (+${addon.price})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="sm:col-span-2 pt-4 border-t border-[#E7E2D9] flex items-center justify-between text-base">
                  <span className="font-editorial text-lg text-[#1C1917]">
                    Total Investment
                  </span>
                  <span className="font-editorial text-2xl text-[#1C1917] font-semibold">
                    ${totalInvestment}
                  </span>
                </div>
              </div>

              {/* Arrival Instructions */}
              <div className="mt-8 pt-8 border-t border-[#E7E2D9] flex items-start gap-4 text-xs text-[#78716C] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#AA8B62] shrink-0 mt-0.5" />
                <p>
                  <strong>Private Arrival:</strong> 448 Heritage Lane, Sanctuary Pavilion No. 4, Beverly Hills.
                  {subterraneanValet && " Gate B provides complimentary covered valet with direct elevator transit to our private reception vestibule with zero street exposure."}
                  {needNda && " A non-disclosure agreement will be executed confidentially upon arrival."}
                </p>
              </div>
            </div>

            {/* Confirmation Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <a
                href={googleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Add to Calendar</span>
              </a>

              <a
                href={`https://wa.me/15558493526?text=Hello%20%C3%89LAN%20Concierge,%20confirming%20my%20reservation%20${confCode}%20for%20${encodeURIComponent(name)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#529E72] bg-[#529E72]/10 hover:bg-[#529E72]/20 text-[#2D6A4F] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Notify Concierge WhatsApp</span>
              </a>

              <Link
                href="/"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#E7E2D9] hover:border-[#1C1917] text-xs uppercase tracking-[0.2em] text-[#1C1917] font-medium transition-colors"
              >
                Return to Atelier
              </Link>
            </div>
          </div>
        ) : (
          /* The Full Reservation Page Form */
          <div>
            {/* Page Header */}
            <div className="max-w-3xl mb-16 sm:mb-20">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#AA8B62] font-semibold">
                  By Private Appointment Only
                </span>
                <span className="w-8 h-px bg-[#C2A784]" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
                  Acoustic Seclusion
                </span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C1917] font-light leading-[1.08] tracking-tight mb-5">
                Reserve your sanctuary.
              </h1>
              <p className="text-sm sm:text-base text-[#6B645C] font-light leading-relaxed max-w-2xl">
                Every appointment unfolds within an acoustically insulated single-chair suite with 100% undivided master attention. Botanical formulations are compounded fresh moments prior to your arrival.
              </p>
            </div>

            {/* Split Grid: Left Form, Right Live Dossier */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Form Column (8 cols) */}
              <form onSubmit={handleReserveSubmit} className="lg:col-span-7 xl:col-span-8 space-y-16">

                {/* Step 1: Select Ritual */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#AA8B62] font-semibold">
                      01 · Select Aesthetic Ritual
                    </span>
                    <span className="text-[11px] text-[#A8A29E] font-light">
                      Freshly compounded actives
                    </span>
                  </div>

                  <div className="space-y-3">
                    {RITUALS_DATA.map((ritual) => {
                      const isSelected = selectedRitualId === ritual.id;
                      return (
                        <div
                          key={ritual.id}
                          onClick={() => {
                            setSelectedRitualId(ritual.id);
                            if (ritual.category === "headspa") setSelectedSuiteId("suite-2");
                            else if (ritual.category === "bridal") setSelectedSuiteId("suite-3");
                            else setSelectedSuiteId("suite-1");
                          }}
                          className={`p-5 sm:p-6 border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-white border-[#1C1917] shadow-sm"
                              : "bg-transparent border-[#E7E2D9] hover:border-[#C2A784] hover:bg-white/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1.5 grow">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-3 h-3 rounded-full border flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? "border-[#1C1917] bg-[#1C1917]"
                                      : "border-[#C2A784]"
                                  }`}
                                >
                                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </span>
                                <span className="text-[10px] uppercase tracking-[0.25em] text-[#AA8B62] font-medium">
                                  {ritual.category === "facials"
                                    ? "Cellular Facial Sculpting"
                                    : ritual.category === "headspa"
                                    ? "Imperial Head Spa"
                                    : ritual.category === "bridal"
                                    ? "Couture Bridal Wing"
                                    : "Haute Coiffure"}
                                </span>
                              </div>

                              <h3 className="font-editorial text-xl sm:text-2xl text-[#1C1917] font-light leading-snug pl-5">
                                {ritual.title}
                              </h3>

                              <p className="text-xs text-[#78716C] font-light pl-5 leading-relaxed">
                                {ritual.subtitle}
                              </p>
                            </div>

                            <div className="text-right shrink-0">
                              <span className="font-editorial text-xl sm:text-2xl text-[#1C1917] font-medium">
                                {ritual.price}
                              </span>
                              <p className="text-[10px] uppercase tracking-wider text-[#A8A29E] mt-0.5">
                                {ritual.duration}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Step 2: Select Suite */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#AA8B62] font-semibold">
                      02 · Sanctuary Suite Preference
                    </span>
                    <span className="text-[11px] text-[#A8A29E] font-light">
                      STC 55 Acoustic Isolation
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {SUITES.map((suite) => {
                      const isSelected = selectedSuiteId === suite.id;
                      return (
                        <div
                          key={suite.id}
                          onClick={() => setSelectedSuiteId(suite.id)}
                          className={`p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "bg-white border-[#1C1917] shadow-sm"
                              : "bg-transparent border-[#E7E2D9] hover:border-[#C2A784] hover:bg-white/40"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <span
                                className={`w-3 h-3 rounded-full border flex items-center justify-center ${
                                  isSelected
                                    ? "border-[#1C1917] bg-[#1C1917]"
                                    : "border-[#C2A784]"
                                }`}
                              >
                                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                              </span>
                              <span className="text-[9px] uppercase tracking-[0.2em] text-[#A8A29E]">
                                {suite.acoustic}
                              </span>
                            </div>

                            <h4 className="font-editorial text-lg text-[#1C1917] font-light leading-snug mb-1.5">
                              {suite.name}
                            </h4>

                            <p className="text-[11px] text-[#78716C] font-light leading-relaxed mb-3">
                              {suite.type}
                            </p>
                          </div>

                          <p className="text-[10px] text-[#A8A29E] italic border-t border-[#E7E2D9] pt-2">
                            {suite.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Step 3: Optional Cellular Boosters */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#AA8B62] font-semibold">
                      03 · Optional Cellular Boosters
                    </span>
                    <span className="text-[11px] text-[#A8A29E] font-light">
                      Select any to append to session
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {RITUAL_ADDONS.map((addon) => {
                      const isChecked = selectedAddonIds.includes(addon.id);
                      return (
                        <div
                          key={addon.id}
                          onClick={() => toggleAddon(addon.id)}
                          className={`p-4 border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                            isChecked
                              ? "bg-white border-[#1C1917] shadow-xs"
                              : "bg-transparent border-[#E7E2D9] hover:border-[#C2A784]"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 mt-0.5 ${
                                isChecked
                                  ? "bg-[#1C1917] border-[#1C1917] text-white"
                                  : "border-[#C2A784]"
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>

                            <div>
                              <p className="text-xs font-medium text-[#1C1917] leading-tight">
                                {addon.name}
                              </p>
                              <p className="text-[11px] text-[#78716C] font-light mt-1 leading-snug">
                                {addon.description}
                              </p>
                              {addon.durationMinutes > 0 && (
                                <span className="text-[9px] uppercase tracking-wider text-[#A8A29E] mt-1 inline-block">
                                  +{addon.durationMinutes} min
                                </span>
                              )}
                            </div>
                          </div>

                          <span className="font-editorial text-base text-[#1C1917] font-medium shrink-0">
                            +${addon.price}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Step 4: Schedule & Windows */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#AA8B62] font-semibold">
                      04 · Date & Arrival Window
                    </span>
                    <span className="text-[11px] text-[#A8A29E] font-light">
                      Tuesday – Saturday
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                    {/* Date Picker */}
                    <div className="sm:col-span-5 space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] block">
                        Preferred Date:
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-hidden focus:border-[#1C1917]"
                      />
                      <p className="text-[10px] text-[#A8A29E] font-light">
                        Sundays reserved exclusively for bridal buyouts.
                      </p>
                    </div>

                    {/* Time Window Pills */}
                    <div className="sm:col-span-7 space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] block">
                        Arrival Window:
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const isSelected = timeSlot === slot.time;
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              onClick={() => setTimeSlot(slot.time)}
                              className={`p-3 border text-left transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]"
                                  : "bg-white text-[#1C1917] border-[#E7E2D9] hover:border-[#AA8B62]"
                              }`}
                            >
                              <span className="font-editorial text-base block font-medium">
                                {slot.time}
                              </span>
                              <span
                                className={`text-[9px] uppercase tracking-wider block mt-0.5 ${
                                  isSelected ? "text-[#C2A784]" : "text-[#A8A29E]"
                                }`}
                              >
                                {slot.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Step 5: Sensory Ambiance Calibration */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#AA8B62] font-semibold">
                      05 · Sensory Ambiance Calibration
                    </span>
                    <span className="text-[11px] text-[#A8A29E] font-light">
                      Customized prior to arrival
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] flex items-center gap-1.5">
                        <Wind className="w-3.5 h-3.5 text-[#AA8B62]" />
                        <span>Suite Aromatherapy Profile:</span>
                      </label>
                      <select
                        value={scent}
                        onChange={(e) => setScent(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-hidden focus:border-[#1C1917]"
                      >
                        {SCENT_PROFILES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5 text-[#AA8B62]" />
                        <span>Acoustic Frequency:</span>
                      </label>
                      <select
                        value={soundscape}
                        onChange={(e) => setSoundscape(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-hidden focus:border-[#1C1917]"
                      >
                        {SOUNDSCAPES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </section>

                {/* Step 6: Guest Inscription Dossier */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#AA8B62] font-semibold">
                      06 · Patron Dossier
                    </span>
                    <span className="text-[11px] text-[#A8A29E] font-light">
                      Strict non-disclosure protocol
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] block">
                          Title & Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Lady Katherine Vance"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-[#E7E2D9] text-xs text-[#1C1917] placeholder-[#A8A29E] focus:outline-hidden focus:border-[#1C1917]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] block">
                          Private Telephone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 000-0000"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-[#E7E2D9] text-xs text-[#1C1917] placeholder-[#A8A29E] focus:outline-hidden focus:border-[#1C1917]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] block">
                        Confidential Email (Optional for Itinerary)
                      </label>
                      <input
                        type="email"
                        placeholder="personal@dossier.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#E7E2D9] text-xs text-[#1C1917] placeholder-[#A8A29E] focus:outline-hidden focus:border-[#1C1917]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#78716C] block">
                        Bespoke Skin/Scalp Considerations or Formulation Requests
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Any skin allergies, pressure sensitivities, or specific dietary requests..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#E7E2D9] text-xs text-[#1C1917] placeholder-[#A8A29E] focus:outline-hidden focus:border-[#1C1917]"
                      />
                    </div>

                    {/* Discretion Checkboxes */}
                    <div className="pt-2 space-y-3">
                      <label className="flex items-center gap-3 text-xs text-[#57534E] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={needNda}
                          onChange={(e) => setNeedNda(e.target.checked)}
                          className="w-4 h-4 accent-[#1C1917]"
                        />
                        <span>
                          Execute advance Non-Disclosure Agreement (NDA) for high-profile anonymity
                        </span>
                      </label>

                      <label className="flex items-center gap-3 text-xs text-[#57534E] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={subterraneanValet}
                          onChange={(e) => setSubterraneanValet(e.target.checked)}
                          className="w-4 h-4 accent-[#1C1917]"
                        />
                        <span>
                          Complimentary subterranean valet escort via Gate B (zero street exposure)
                        </span>
                      </label>
                    </div>
                  </div>
                </section>

                {errorMessage && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-4">
                    {errorMessage}
                  </p>
                )}

                {/* Submit Action */}
                <div className="pt-4 border-t border-[#E7E2D9]">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#1C1917] hover:bg-[#AA8B62] disabled:opacity-50 text-[#FAF8F5] text-xs uppercase tracking-[0.25em] font-medium transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Inscribing Sanctuary...</span>
                    ) : (
                      <>
                        <span>Confirm Sanctuary Inscription</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-[#A8A29E] mt-3 tracking-wide">
                    Strictly appointment-only · 48-hour complimentary rescheduling protocol
                  </p>
                </div>
              </form>

              {/* Sticky Summary / Sanctuary Dossier (4 cols) */}
              <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
                <div className="bg-white border border-[#E7E2D9] p-7 sm:p-8 rounded-xs shadow-xs space-y-6">
                  {/* Suite Image Preview */}
                  <div className="relative h-48 w-full overflow-hidden bg-stone-100 rounded-xs">
                    <Image
                      src={currentSuite.image}
                      alt={currentSuite.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between text-[10px] tracking-wider uppercase">
                      <span>{currentSuite.name}</span>
                      <span className="font-mono">{currentSuite.acoustic}</span>
                    </div>
                  </div>

                  {/* Sanctuary Dossier Header */}
                  <div className="border-b border-[#E7E2D9] pb-4">
                    <span className="text-[9px] uppercase tracking-[0.3em] text-[#AA8B62] font-semibold block mb-1">
                      Sanctuary Dossier
                    </span>
                    <h3 className="font-editorial text-2xl text-[#1C1917] font-light">
                      {currentRitual.title}
                    </h3>
                    <p className="text-xs text-[#78716C] mt-1 font-light flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-[#AA8B62]" />
                      <span>{currentRitual.duration} Master Dedication</span>
                    </p>
                  </div>

                  {/* Line item breakdown */}
                  <div className="space-y-3 text-xs font-light">
                    <div className="flex justify-between items-center text-[#57534E]">
                      <span>Ritual Investment</span>
                      <span className="text-[#1C1917] font-medium">{currentRitual.price}</span>
                    </div>

                    {activeAddons.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-[#E7E2D9]">
                        <span className="text-[10px] uppercase tracking-wider text-[#A8A29E] block">
                          Selected Boosters:
                        </span>
                        {activeAddons.map((addon) => (
                          <div
                            key={addon.id}
                            className="flex justify-between items-center text-[#78716C] pl-2 text-[11px]"
                          >
                            <span>+ {addon.name}</span>
                            <span>+${addon.price}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#E7E2D9] flex justify-between items-baseline">
                      <div>
                        <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#1C1917] block">
                          Total Investment
                        </span>
                        <span className="text-[10px] text-[#A8A29E]">All inclusive</span>
                      </div>
                      <span className="font-editorial text-3xl text-[#1C1917] font-semibold">
                        ${totalInvestment}
                      </span>
                    </div>
                  </div>

                  {/* Discretion Guarantees */}
                  <div className="pt-4 border-t border-[#E7E2D9] space-y-2.5 text-[11px] text-[#78716C] font-light">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#AA8B62]" />
                      <span>1:1 Single-Guest Dedication (Zero Overlap)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#AA8B62]" />
                      <span>Formulated Fresh Minutes Before Arrival</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#AA8B62]" />
                      <span>Subterranean Gate B Valet & Direct Elevator</span>
                    </div>
                  </div>
                </div>
              </aside>

            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E2D9] py-12 mt-20 text-center text-xs text-[#A8A29E] font-light">
        <p>© 2026 ÉLAN Private Beauty Atelier LLC · 448 Heritage Lane, Beverly Hills, CA 90210</p>
      </footer>
    </div>
  );
}

export default function ReservePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
          <p className="font-editorial text-2xl text-[#1C1917] tracking-widest uppercase">
            Loading Sanctuary Inscription...
          </p>
        </div>
      }
    >
      <ReserveContent />
    </Suspense>
  );
}

