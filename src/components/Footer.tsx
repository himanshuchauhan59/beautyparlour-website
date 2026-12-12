"use client";

import { useState } from "react";
import { Sparkles, ShieldCheck, Phone, MessageCircle } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#12100E] text-[#FAF7F2] border-t border-[#C2A784]/25 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Dispatch Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-6">
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#C2A784] block mb-2">
              The Atelier Journal
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl text-white font-normal mb-3">
              Receive Private Seasonal Formularies & Priority Windows
            </h3>
            <p className="text-xs sm:text-sm text-[#A8A29E] font-light max-w-md leading-relaxed">
              Dispatches on rare cold-pressed botanical harvests, cellular skin health insights, and priority booking allocations. Published monthly, never unsolicited.
            </p>
          </div>

          <div className="lg:col-span-6 flex items-center">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="w-full flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletterEmail" className="sr-only">Personal Email Address</label>
                <input
                  type="email"
                  id="newsletterEmail"
                  required
                  placeholder="Enter your personal email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="grow px-5 py-3.5 rounded-sm bg-white/5 border border-[#C2A784]/40 text-xs text-white placeholder-[#78716C] focus:outline-hidden focus:border-[#C2A784]"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-sm bg-[#C2A784] hover:bg-[#AA8B62] text-[#12100E] text-xs uppercase tracking-[0.2em] font-medium transition-colors shrink-0 cursor-pointer"
                >
                  Join Dispatch
                </button>
              </form>
            ) : (
              <div className="p-4 rounded-sm bg-white/5 border border-[#C2A784]/40 text-[#E6DBCB] text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C2A784]" />
                <span>You are now inscribed in The Atelier Journal. Welcome.</span>
              </div>
            )}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14 border-b border-white/10 text-xs">
          {/* Col 1 */}
          <div>
            <p className="font-editorial text-lg text-white mb-4 tracking-wider">ÉLAN Atelier</p>
            <p className="text-[11px] text-[#A8A29E] font-light leading-relaxed mb-4">
              Private, single-chair aesthetic sanctuary for women seeking quiet luxury, bespoke rituals, and unhurried calm.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#C2A784]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Strictly By Private Appointment</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C2A784] font-medium mb-4">
              Aesthetic Curations
            </p>
            <ul className="space-y-2.5 text-[#A8A29E] font-light">
              <li><a href="#rituals" className="hover:text-white transition-colors">Cellular Facial Sculpting</a></li>
              <li><a href="#rituals" className="hover:text-white transition-colors">Imperial Japanese Head Spa</a></li>
              <li><a href="#customizer" className="hover:text-white transition-colors">Bespoke Session Builder</a></li>
              <li><a href="#transformations" className="hover:text-white transition-colors">Radiance Transformations</a></li>
              <li><a href="#bridal" className="hover:text-white transition-colors">Bridal Couture Trials</a></li>
              <li><a href="#circle" className="hover:text-white transition-colors">The Patron Circle Keys</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C2A784] font-medium mb-4">
              Sanctuary Suites
            </p>
            <ul className="space-y-2.5 text-[#A8A29E] font-light">
              <li><a href="#suites" className="hover:text-white transition-colors">Suite I · The Alabaster Salon</a></li>
              <li><a href="#suites" className="hover:text-white transition-colors">Suite II · The Botanical Head Spa</a></li>
              <li><a href="#bridal" className="hover:text-white transition-colors">The Grand Bridal Wing</a></li>
              <li><a href="#suites" className="hover:text-white transition-colors">Acoustic Isolation (STC 55)</a></li>
              <li><a href="#difference" className="hover:text-white transition-colors">The Atelier Difference</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C2A784] font-medium mb-4">
              Private Concierge
            </p>
            <p className="text-[#A8A29E] font-light leading-relaxed mb-2">
              448 Heritage Lane, Pavilion 4<br />
              Beverly Hills, CA 90210
            </p>
            <div className="space-y-1 mb-3">
              <a href="tel:+15558493526" className="flex items-center gap-1.5 text-[#E6DBCB] hover:text-white">
                <Phone className="w-3.5 h-3.5 text-[#C2A784]" />
                <span>+1 (555) 849-ÉLAN</span>
              </a>
              <a
                href="https://wa.me/15558493526"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#529E72] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Encrypted Concierge WhatsApp</span>
              </a>
            </div>
            <p className="text-[11px] text-[#A8A29E] font-light">
              Valet Gate B · Direct Elevator
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#78716C] gap-4">
          <p>© 2026 ÉLAN Private Beauty Atelier LLC. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Discretion & Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Sanctuary Terms & Grace Period</a>
            <a href="#" className="hover:text-white transition-colors">Non-Disclosure Protocol</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
