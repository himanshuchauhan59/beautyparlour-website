"use client";

import { useState } from "react";
import { RITUALS_DATA, SUITES, RITUAL_ADDONS, Ritual, RitualAddon } from "@/data/rituals";
import {
  X,
  CheckCircle2,
  Lock,
  Calendar as CalendarIcon,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRitual?: Ritual | null;
  preselectedSuite?: string | null;
  preselectedAddons?: RitualAddon[] | null;
  customTotalPrice?: number | null;
}

export default function BookingModal({
  isOpen,
  onClose,
  preselectedRitual,
  preselectedSuite,
  preselectedAddons,
  customTotalPrice,
}: BookingModalProps) {
  // Controlled user overrides on top of preselected props
  const [userRitualId, setUserRitualId] = useState<string | null>(null);
  const [userSuite, setUserSuite] = useState<string | null>(null);
  const [userAddons, setUserAddons] = useState<string[] | null>(null);

  const selectedRitualId = userRitualId ?? preselectedRitual?.id ?? RITUALS_DATA[0].id;
  const selectedSuite = userSuite ?? preselectedSuite ?? "Suite I · The Alabaster Salon";
  const selectedAddons = userAddons ?? (preselectedAddons ? preselectedAddons.map((a) => a.id) : []);

  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("11:30 AM");
  const [aroma, setAroma] = useState<string>("Organic Damask Rose & White Tea");
  const [beverage, setBeverage] = useState<string>("Ceremonial Uji Matcha");
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [requestNda, setRequestNda] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confCode, setConfCode] = useState<string>("");
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>("");

  if (!isOpen) return null;

  const currentRitual =
    RITUALS_DATA.find((r) => r.id === selectedRitualId) || RITUALS_DATA[0];

  const timeSlots = [
    { time: "09:30 AM", status: "Available" },
    { time: "11:30 AM", status: "Priority" },
    { time: "02:00 PM", status: "Filling" },
    { time: "04:30 PM", status: "Available" },
    { time: "06:30 PM", status: "Reserved" },
  ];

  const activeAddonsList = RITUAL_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const addonsTotal = activeAddonsList.reduce((acc, curr) => acc + curr.price, 0);
  const calculatedTotal = customTotalPrice || (currentRitual.priceNumeric + addonsTotal);

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setUserAddons(selectedAddons.filter((item) => item !== id));
    } else {
      setUserAddons([...selectedAddons, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!guestName.trim()) {
      setFormError("Please enter your title and full name.");
      return;
    }
    if (!guestPhone.trim() || guestPhone.length < 7) {
      setFormError("Please provide a valid private telephone contact for gate access.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const code = "ELN-" + Math.floor(100000 + Math.random() * 900000);
      setConfCode(code);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(confCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    }
  };

  // Google Calendar Link generator
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`ÉLAN Sanctuary Reservation: ${currentRitual.title}`);
    const details = encodeURIComponent(
      `Conf Code: ${confCode}\nSanctuary: ${selectedSuite}\nRitual: ${currentRitual.title} (${currentRitual.price})\nAromatherapy: ${aroma}\nRefreshment: ${beverage}\nArrival: Subterranean Gate B (Heritage Lane). Attendant will direct you to Private Vestibule No. 4.`
    );
    const location = encodeURIComponent("448 Heritage Lane, Pavilion 4, Beverly Hills, CA 90210");
    const dateFormatted = date.replace(/-/g, "");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dateFormatted}T113000Z/${dateFormatted}T130000Z`;
  };

  const handleReset = () => {
    setUserRitualId(null);
    setUserSuite(null);
    setUserAddons(null);
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in-50">
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-2xl border border-[#C2A784]/40 shadow-2xl overflow-hidden my-6 flex flex-col max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="bg-[#1C1917] text-[#FAF7F2] px-6 py-4 flex items-center justify-between border-b border-[#C2A784]/30 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#529E72] animate-pulse"></span>
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#E6DBCB]">
              Private Sanctuary Reservation Concierge
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#E6DBCB] hover:text-white transition-colors cursor-pointer"
            aria-label="Close Booking Dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Header inside modal */}
              <div className="border-b border-[#C2A784]/20 pb-4">
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1917] font-medium">
                  Bespoke Appointment Concierge
                </h3>
                <p className="text-xs text-[#78716C] mt-1 font-light">
                  Your designated private suite and master aesthetician will be reserved exclusively for your selected window.
                </p>
              </div>

              {/* Inline Validation Alert */}
              {formError && (
                <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between">
                  <span>{formError}</span>
                  <button
                    type="button"
                    onClick={() => setFormError("")}
                    className="text-red-900 font-bold ml-2"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Ritual Selector */}
              <div>
                <label
                  htmlFor="ritualSelect"
                  className="block text-[11px] uppercase tracking-[0.18em] font-medium text-[#715A3B] mb-2"
                >
                  1. Select Aesthetic Ritual:
                </label>
                <select
                  id="ritualSelect"
                  value={selectedRitualId}
                  onChange={(e) => setUserRitualId(e.target.value)}
                  className="w-full px-4 py-3 rounded-md bg-white border border-[#C2A784]/40 text-xs sm:text-sm text-[#1C1917] focus:outline-hidden focus:border-[#AA8B62] font-medium"
                >
                  {RITUALS_DATA.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} — {r.duration} ({r.price})
                    </option>
                  ))}
                </select>
                <div className="mt-2 p-3 rounded-md bg-[#F4EFE6] border border-[#C2A784]/20 flex items-center justify-between text-xs text-[#57534E]">
                  <span>
                    <strong className="text-[#1C1917]">Assigned Location:</strong> {currentRitual.suite}
                  </span>
                  <span className="font-semibold text-[#1C1917]">{currentRitual.price}</span>
                </div>
              </div>

              {/* Preferred Private Suite */}
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] font-medium text-[#715A3B] mb-2">
                  2. Sanctuary Suite Preference:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SUITES.map((s) => (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => setUserSuite(s.name)}
                      className={`p-3 rounded-md text-left border text-xs transition-all cursor-pointer ${
                        selectedSuite === s.name
                          ? "border-[#AA8B62] bg-[#EAE2D5]/70 font-semibold text-[#1C1917] shadow-xs"
                          : "border-[#C2A784]/30 bg-white text-[#78716C] hover:border-[#AA8B62]"
                      }`}
                    >
                      <p className="font-medium text-[11px] truncate">{s.name}</p>
                      <p className="text-[10px] text-[#8C827A] truncate mt-0.5">{s.status}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Add-on Boosters */}
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] font-medium text-[#715A3B] mb-2">
                  3. Optional Cellular Boosters:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {RITUAL_ADDONS.slice(0, 4).map((addon) => {
                    const isSelected = selectedAddons.includes(addon.id);
                    return (
                      <button
                        type="button"
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-2.5 rounded-lg border text-left text-xs transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-white border-[#AA8B62] shadow-xs"
                            : "bg-white/60 border-[#EAE2D5] text-[#78716C]"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span
                            className={`w-4 h-4 rounded-sm flex items-center justify-center shrink-0 border ${
                              isSelected
                                ? "bg-[#1C1917] text-white border-[#1C1917]"
                                : "border-[#C2A784]"
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                          <span className="font-medium text-[11px] text-[#1C1917] truncate">
                            {addon.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-[#AA8B62] ml-2 shrink-0">
                          +${addon.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date & Time with past-date prevention */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="bookingDate"
                    className="block text-[11px] uppercase tracking-[0.18em] font-medium text-[#715A3B] mb-2"
                  >
                    4. Preferred Date:
                  </label>
                  <input
                    type="date"
                    id="bookingDate"
                    required
                    min="2026-01-01"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md bg-white border border-[#C2A784]/40 text-xs text-[#1C1917] focus:outline-hidden focus:border-[#AA8B62]"
                  />
                  <span className="text-[10px] text-[#8C827A] mt-1 block">
                    Appointments available Tuesday through Saturday.
                  </span>
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] font-medium text-[#715A3B] mb-2">
                    5. Arrival Window:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {timeSlots.map((slot) => {
                      const isSelected = timeSlot === slot.time;
                      const isFull = slot.status === "Reserved";
                      return (
                        <button
                          type="button"
                          key={slot.time}
                          disabled={isFull}
                          onClick={() => setTimeSlot(slot.time)}
                          className={`py-2 px-1 text-[11px] rounded-md border text-center transition-all ${
                            isFull
                              ? "bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed line-through"
                              : isSelected
                              ? "bg-[#1C1917] text-[#FAF7F2] font-semibold cursor-pointer shadow-xs"
                              : "bg-white border-[#C2A784]/30 text-[#715A3B] hover:border-[#AA8B62] cursor-pointer"
                          }`}
                        >
                          <div>{slot.time}</div>
                          <div className="text-[9px] opacity-80">{slot.status}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sensory Personalization */}
              <div className="p-4 rounded-xl bg-white border border-[#C2A784]/30 space-y-3">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#AA8B62] block">
                  Suite Sensory Personalization
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="aromaSelect" className="text-[11px] text-[#78716C] block mb-1">
                      Aromatherapy Profile:
                    </label>
                    <select
                      id="aromaSelect"
                      value={aroma}
                      onChange={(e) => setAroma(e.target.value)}
                      className="w-full p-2 text-xs rounded-sm bg-[#FAF7F2] border border-[#C2A784]/30 text-[#1C1917]"
                    >
                      <option>Organic Damask Rose & White Tea</option>
                      <option>Smoked Hinoki Cypress & Cedar</option>
                      <option>Pure & Fragrance-Free (Hypoallergenic)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="beverageSelect" className="text-[11px] text-[#78716C] block mb-1">
                      Welcome Refreshment:
                    </label>
                    <select
                      id="beverageSelect"
                      value={beverage}
                      onChange={(e) => setBeverage(e.target.value)}
                      className="w-full p-2 text-xs rounded-sm bg-[#FAF7F2] border border-[#C2A784]/30 text-[#1C1917]"
                    >
                      <option>Ceremonial Uji Matcha</option>
                      <option>Chilled Vintage Champagne</option>
                      <option>Iced Lavender & Mint Water</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Guest Details with Accessible Labels */}
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#AA8B62] block">
                  Guest Contact & Discretion
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="guestName" className="block text-[11px] text-[#78716C] mb-1">
                      Guest Title & Name <span className="text-red-500">*</span>:
                    </label>
                    <input
                      type="text"
                      id="guestName"
                      required
                      placeholder="e.g. Lady Vivienne Spencer"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md bg-white border border-[#C2A784]/40 text-xs text-[#1C1917] focus:outline-hidden focus:border-[#AA8B62]"
                    />
                  </div>

                  <div>
                    <label htmlFor="guestPhone" className="block text-[11px] text-[#78716C] mb-1">
                      Private Telephone (For Valet Gate SMS) <span className="text-red-500">*</span>:
                    </label>
                    <input
                      type="tel"
                      id="guestPhone"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md bg-white border border-[#C2A784]/40 text-xs text-[#1C1917] focus:outline-hidden focus:border-[#AA8B62]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="guestEmail" className="block text-[11px] text-[#78716C] mb-1">
                    Discreet Email (For Booking Confirmation Dossier):
                  </label>
                  <input
                    type="email"
                    id="guestEmail"
                    placeholder="patron@private-domain.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md bg-white border border-[#C2A784]/40 text-xs text-[#1C1917] focus:outline-hidden focus:border-[#AA8B62]"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="nda"
                    checked={requestNda}
                    onChange={(e) => setRequestNda(e.target.checked)}
                    className="rounded-sm border-[#C2A784] text-[#1C1917] focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="nda" className="text-xs text-[#57534E] cursor-pointer flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#AA8B62]" />
                    <span>Request Confidentiality Agreement & Subterranean Valet Escort</span>
                  </label>
                </div>
              </div>

              {/* Total Investment & Submit */}
              <div className="pt-4 border-t border-[#C2A784]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] text-[#78716C] block">Estimated Session Investment:</span>
                  <span className="font-editorial text-2xl font-bold text-[#1C1917]">
                    ${calculatedTotal}
                  </span>
                  <span className="text-[10px] text-[#529E72] block font-medium">
                    No upfront charge · 48-hr grace period
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.22em] font-medium transition-all shadow-md cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? "Dispatching Dossier..." : "Confirm Suite Reservation"}
                </button>
              </div>
            </form>
          ) : (
            /* Confirmation Screen with Calendar & Dossier Export */
            <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-[#529E72]/15 text-[#3D7C58] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-[#AA8B62] block mb-1">
                  Private Sanctuary Confirmed
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#1C1917] font-medium">
                  We Await Your Arrival, {guestName}.
                </h3>
                <p className="text-xs sm:text-sm text-[#78716C] mt-2 max-w-md mx-auto font-light">
                  Your reservation dossier has been dispatched. Our concierge will prepare your private suite and compound fresh botanicals prior to your arrival.
                </p>
              </div>

              {/* Dossier Card */}
              <div className="max-w-md mx-auto p-5 rounded-xl bg-white border border-[#C2A784]/40 text-left space-y-3 shadow-sm">
                <div className="flex justify-between items-center pb-3 border-b border-[#EAE2D5] text-xs">
                  <span className="text-[#8C827A] uppercase tracking-wider">Sanctuary Reference Code:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-base text-[#1C1917]">{confCode}</span>
                    <button
                      onClick={handleCopyCode}
                      className="p-1 rounded-sm hover:bg-[#FAF7F2] text-[#AA8B62] cursor-pointer"
                      title="Copy Reference"
                    >
                      {copiedCode ? <Check className="w-4 h-4 text-[#529E72]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="text-xs space-y-1.5 text-[#57534E]">
                  <p>
                    <strong className="text-[#1C1917]">Ritual:</strong> {currentRitual.title} (${calculatedTotal})
                  </p>
                  <p>
                    <strong className="text-[#1C1917]">Sanctuary:</strong> {selectedSuite}
                  </p>
                  <p>
                    <strong className="text-[#1C1917]">Date & Time:</strong> {date} at {timeSlot}
                  </p>
                  <p>
                    <strong className="text-[#1C1917]">Scent & Refreshment:</strong> {aroma} · {beverage}
                  </p>
                  {activeAddonsList.length > 0 && (
                    <p>
                      <strong className="text-[#1C1917]">Add-Ons:</strong>{" "}
                      {activeAddonsList.map((a) => a.name).join(", ")}
                    </p>
                  )}
                  {requestNda && (
                    <p className="text-[#AA8B62] font-medium flex items-center gap-1 mt-1">
                      <Lock className="w-3.5 h-3.5" /> Confidentiality Protocol & Subterranean Escort Active
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#EAE2D5] text-[11px] text-[#78716C] leading-snug">
                  <strong>Arrival Protocol:</strong> Enter via Subterranean Gate B (Heritage Lane). Attendant will direct you to Private Vestibule No. 4 with zero public exposure.
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-white border border-[#C2A784]/50 hover:bg-[#FAF7F2] text-xs uppercase tracking-wider text-[#1C1917] font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalendarIcon className="w-3.5 h-3.5 text-[#AA8B62]" />
                  <span>Add to Google Calendar</span>
                </a>

                <a
                  href={`https://wa.me/15558493526?text=Hello%20Concierge,%20I%20have%20confirmed%20my%20reservation%20under%20code%20${confCode}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-[#529E72]/15 hover:bg-[#529E72]/25 border border-[#529E72]/40 text-xs uppercase tracking-wider text-[#2D6A4F] font-medium flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Notify via WhatsApp</span>
                </a>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                >
                  Return to Atelier
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
