# ÉLAN · The Private Beauty Atelier & Luxury Parlor

A quiet luxury, scroll-crafted flagship website built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4** for an exclusive, appointment-only beauty parlor and aesthetic sanctuary.

Designed for discerning clientele seeking privacy, bespoke botanical formulations, Japanese head spa therapy, cellular facial sculpting, and couture bridal coiffure.

---

## 🌟 Key Features & Experience

### 1. Architectural & Aesthetic Design (UI-UX-Pro-Max Aligned)
- **Single-Chair Sanctuary Concept**: Contrasts the open, noisy floor of traditional high-street salons with acoustically insulated private suites (STC 55 isolation, CRI 98 calibrated daylight mirrors).
- **Curated Editorial Photography**: High-definition curated photography across all treatments, private suites, and bridal transformations.
- **Atmospheric Lighting Simulation**: Interactive lighting calibrations (Golden Hour 2700K, Museum Daylight CRI 98, Candlelight Stillness 2200K) with live room telemetry.
- **Continuous Ribbon Marquee**: Smooth, paused-on-hover luxury ticker highlighting parlor tenets (`animate-marquee`).
- **Interactive Multi-Sensory Soundscape**: Built-in Web Audio API synthesizer generating peaceful harmonic frequencies (432Hz Cellular Tone, Kyoto Water Cascade, Atelier Stillness) directly in the browser with zero external audio dependencies.

### 2. Interactive Systems & Features
- **Filterable & Searchable Rituals Formulary**:
  - Live search bar by treatment, botanical ingredient, or target concern.
  - Multi-tag concern filters (Contour & Sculpting, Stress & Scalp Reset, Glass Skin, Bridal Preparation, Silk Hair).
  - Treatment cards featuring high-res imagery, active botanicals, and assigned artisan credentials.
- **Protocol Deep Dive Modal**:
  - 4-phase treatment architecture walkthrough for each ritual.
  - Active botanical breakdown, ideal candidate profile, and private suite guarantees.
- **Radiance Transformations (Before & After Showcase)**:
  - Interactive Baseline vs. Post-Ritual comparison slider and dual-view.
  - Documented clinical aesthetic outcomes and technique notes.
- **Bespoke Session Builder & Add-On Calculator**:
  - Interactive treatment customizer allowing patrons to combine foundational rituals with luxury add-ons (Cryo-Sculpting Globes, 24K Gold Eye Contour, Hinoki Scalp Steam, NASA LED Panels, Grand Cru Champagne Flight).
  - Real-time dynamic duration and investment calculations.
- **The ÉLAN Circle (VIP Patron Society)**:
  - Tiered private membership allocations (L'Aura, Le Privé, Haute Sanctuary Buyout Key) with guaranteed booking windows and private compounding.
- **Interactive 3-Step Ritual Diagnosis Quiz**:
  - Questionnaire analyzing intention, sensory preferences, and available duration to calculate a 99.4% formulatory match with 1-click booking.
- **The Atelier Difference**:
  - Direct side-by-side comparison matrix contrasting traditional salons with ÉLAN's private sanctuary standards.
- **Enhanced Booking Concierge Drawer**:
  - Accessible form labels and instant inline validation (zero native browser `alert()` popups).
  - Past-date prevention and live window slot tags.
  - Instant Google Calendar integration, reference code clipboard copy, and direct WhatsApp concierge notification.

### 3. SEO & Structured Data
- **High-Impact Target Keywords**:
  - `luxury beauty parlor`, `private beauty salon`, `exclusive bridal makeup parlor`, `bespoke facial sculpting`, `cranial head spa`, `biologique cellular facial`, `haute coiffure studio`, `appointment only beauty salon`, `couture beauty atelier`, `quiet luxury salon`.
- **JSON-LD Schema Markup**: Integrated `BeautySalon` and `OfferCatalog` structured data for Google Search rich snippets.
- **OpenGraph & Metadata**: Social share cards, canonical headers, and search bot directives.

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v20+` or `v24+`
- npm, pnpm, or yarn

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

### Linting
```bash
npm run lint
```

---

## 📂 Project Structure
```text
D:\PROJECTS\beauty-parlor/
├── src/
│   ├── app/
│   │   ├── globals.css                       # Tailwind v4 theme, marquee animations, luxury glassmorphism
│   │   ├── layout.tsx                        # Root layout, Cormorant Garamond & Geist fonts, SEO metadata
│   │   └── page.tsx                          # Complete composed landing experience with booking state
│   ├── components/
│   │   ├── Header.tsx                        # Frosted glass nav, Soundscape player, mobile drawer
│   │   ├── SoundscapePlayer.tsx              # Web Audio API multi-sensory ambient synthesizer
│   │   ├── Hero.tsx                          # Layered spatial hero with real imagery & ambient lighting switch
│   │   ├── AtmosphereBar.tsx                 # Smooth continuous marquee ribbon of parlor tenets
│   │   ├── RitualsMenu.tsx                   # Searchable & filterable treatment menu with protocol triggers
│   │   ├── RitualDetailModal.tsx             # 4-phase treatment journey deep-dive drawer
│   │   ├── RadianceTransformations.tsx       # Interactive Before & After clinical telemetry showcase
│   │   ├── SanctuarySuites.tsx               # Private suite tours with STC 55 acoustic specs & photography
│   │   ├── RitualCustomizer.tsx              # Bespoke treatment builder & dynamic price/duration calculator
│   │   ├── TheAtelierDifference.tsx          # Side-by-side salon comparison matrix
│   │   ├── BridalCouture.tsx                 # Haute bridal wing & 12-week preparation protocol
│   │   ├── VipPrivilegeCircle.tsx            # Private patron society tiers & membership keys
│   │   ├── InteractiveConsultationQuiz.tsx   # 3-step personalized ritual diagnosis engine
│   │   ├── ClientVoices.tsx                  # Verified society patron reviews & ratings
│   │   ├── LocationAndHours.tsx              # Discreet arrival, valet gate, and FAQ accordion
│   │   ├── BookingModal.tsx                  # Elevated reservation drawer with Calendar export & WhatsApp
│   │   ├── Footer.tsx                        # Atelier journal subscription & discrete concierge links
│   │   └── SchemaOrg.tsx                     # JSON-LD BeautySalon rich snippet markup
│   └── data/
│       ├── rituals.ts                        # Treatments, add-ons, suites, transformations & membership data
│       └── faq.ts                            # Etiquette, bridal buyouts, and client testimonials
├── package.json
└── tsconfig.json
```
