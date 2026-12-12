export interface FAQItem {
  question: string;
  answer: string;
  category: "booking" | "experience" | "bridal" | "etiquette";
}

export const FAQ_DATA: FAQItem[] = [
  {
    category: "experience",
    question: "How does ÉLAN differ from a traditional luxury beauty salon?",
    answer: "At ÉLAN, we have eliminated open salon floors, noisy overlapping hair dryers, and double-booked chairs. Every treatment occurs inside an acoustically insulated, private suite dedicated solely to you and your master practitioner. You will never see strangers walking through your treatment space."
  },
  {
    category: "booking",
    question: "Do you accept walk-in clients?",
    answer: "To ensure absolute privacy and prepare bespoke botanical formulations fresh for each arrival, ÉLAN operates strictly by private appointment. We recommend reserving your preferred date 1 to 3 weeks in advance."
  },
  {
    category: "bridal",
    question: "What is included in a Bridal Atelier Buyout?",
    answer: "A Bridal Atelier Buyout gives you exclusive, private access to our entire facility or our dedicated Grand Bridal Wing. You and your wedding party receive concurrent dedicated artists, champagne bar service, catered organic refreshments, private dressing chambers, and zero external interruptions."
  },
  {
    category: "experience",
    question: "Can I customize the room ambiance and sensory elements?",
    answer: "Yes. Upon your arrival (or via our digital booking concierge), you select your preferred suite scent profile (e.g., Damask Rose & White Tea, Smoked Hinoki, or Fragrance-Free), ambient audio frequency (binaural delta waves, classical strings, or silence), and refreshment choice."
  },
  {
    category: "booking",
    question: "What is your cancellation and rescheduling policy?",
    answer: "Because an entire private suite and master artist are reserved exclusively for your time, we require 48 hours notice for individual ritual rescheduling and 14 days for bridal party buyouts."
  },
  {
    category: "etiquette",
    question: "Are private entrances or NDA arrangements available for high-profile guests?",
    answer: "Yes. We maintain a discreet rear subterranean entrance with direct elevator access and can coordinate with security details or execute non-disclosure agreements prior to your arrival."
  }
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  ritual: string;
  verified: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The Japanese head spa in Suite II completely transformed my scalp and dissolved three weeks of chronic travel fatigue. Stepping into ÉLAN feels like crossing into a calm private sanctuary in Kyoto.",
    author: "Elena Rostova",
    role: "Architectural Designer & Patron",
    ritual: "Imperial Japanese Head Spa & Scalp Detox",
    verified: true
  },
  {
    quote: "For my wedding day, I refused the chaotic hotel room scramble. Having the entire Bridal Atelier with my mother and bridesmaids was the calmest, most luxurious morning of my life. My skin looked porcelain all night.",
    author: "Camille Laurent-Vance",
    role: "Haute Couture Bride",
    ritual: "The Grand Bridal Trial & Buyout",
    verified: true
  },
  {
    quote: "The 24K Collagen and buccal facial sculpting chiseled my jawline without a single needle. Their botanical formulations smell sublime, and the complete privacy is unmatched anywhere in the city.",
    author: "Dr. Vivienne Chen",
    role: "Dermatologist & Collector",
    ritual: "Le Lift Cellulaire & 24K Collagen Infusion",
    verified: true
  }
];

