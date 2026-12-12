export interface ProtocolStep {
  phase: string;
  name: string;
  detail: string;
}

export interface Ritual {
  id: string;
  title: string;
  category: "facials" | "coiffure" | "headspa" | "bridal" | "restorative";
  subtitle: string;
  duration: string;
  durationMinutes: number;
  price: string;
  priceNumeric: number;
  description: string;
  botanicals: string[];
  bestFor: string;
  suite: "Suite I · Alabaster" | "Suite II · Botanical" | "The Bridal Atelier";
  featured?: boolean;
  image: string;
  concerns: string[];
  artisan: string;
  protocolSteps: ProtocolStep[];
}

export interface RitualAddon {
  id: string;
  name: string;
  category: string;
  price: number;
  durationMinutes: number;
  description: string;
}

export interface Suite {
  id: string;
  name: string;
  tagline: string;
  description: string;
  amenities: string[];
  status: string;
  image: string;
  specs: { label: string; value: string }[];
  highlight: string;
}

export interface Transformation {
  id: string;
  title: string;
  ritual: string;
  duration: string;
  clientProfile: string;
  beforeNotes: string;
  afterNotes: string;
  beforeImage: string;
  afterImage: string;
  technique: string;
}

export const RITUAL_CATEGORIES = [
  { id: "all", label: "All Curations" },
  { id: "facials", label: "Cellular Facials" },
  { id: "coiffure", label: "Haute Coiffure" },
  { id: "headspa", label: "Cranial Head Spa" },
  { id: "bridal", label: "Bridal Couture" },
  { id: "restorative", label: "Restorative Body & Hands" },
] as const;

export const CONCERN_FILTERS = [
  { id: "all", label: "All Concerns" },
  { id: "lift", label: "Contour & Sculpting" },
  { id: "stress", label: "Stress & Scalp Reset" },
  { id: "glow", label: "Glass Skin & Radiance" },
  { id: "wedding", label: "Bridal Preparation" },
  { id: "hair", label: "Silk Hair Restoration" },
] as const;

export const RITUAL_ADDONS: RitualAddon[] = [
  {
    id: "addon-cryo",
    name: "Sub-Zero Cryo-Sculpting Globes",
    category: "Facial Booster",
    price: 55,
    durationMinutes: 15,
    description: "Anti-inflammatory sub-zero quartz globes to seal cellular peptides and flush lingering morning puffiness.",
  },
  {
    id: "addon-gold-eye",
    name: "24K Bio-Collagen Eye Architecture",
    category: "Eye Contour",
    price: 65,
    durationMinutes: 20,
    description: "Pure medical-grade 24-karat gold micro-sheets to smooth peri-orbital fine lines and brighten dark circles.",
  },
  {
    id: "addon-scalp-steam",
    name: "Hinoki Scalp Canopy Steam Infusion",
    category: "Trichology",
    price: 75,
    durationMinutes: 20,
    description: "Ozone micro-mist steam chamber with wild Hinoki cypress extracts to deeply hydrate hair roots.",
  },
  {
    id: "addon-led-light",
    name: "NASA Clinical Multi-Wave LED Panel",
    category: "Cellular Tech",
    price: 60,
    durationMinutes: 20,
    description: "Targeted 630nm red & 830nm near-infrared photobiomodulation to trigger deep fibroblastic collagen synthesis.",
  },
  {
    id: "addon-champagne",
    name: "Grand Cru Champagne & Organic Caviar Flight",
    category: "Sanctuary Indulgence",
    price: 95,
    durationMinutes: 0,
    description: "A half-bottle of chilled vintage champagne served alongside artisanal botanical blinis and organic pearls.",
  },
];

export const RITUALS_DATA: Ritual[] = [
  {
    id: "biologique-cellular-lift",
    title: "Le Lift Cellulaire & 24K Collagen Infusion",
    category: "facials",
    subtitle: "Non-invasive facial contour sculpting & deep micro-current rejuvenation",
    duration: "90 min",
    durationMinutes: 90,
    price: "$340",
    priceNumeric: 340,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    description: "An intensive sculpt and drain ritual combining buccal intra-oral muscle tension release, cryogenic oxygen therapy, and pure 24K biological collagen sheets to firm and illuminate facial architecture.",
    botanicals: ["Hydrolyzed Marine Collagen", "Niacinamide 5%", "White Truffle Ferment", "Damask Rose Cryo-Mist"],
    bestFor: "Dull skin, loss of facial contour, pre-gala preparation",
    concerns: ["lift", "glow"],
    suite: "Suite I · Alabaster",
    artisan: "Master Aesthetic Sculptor",
    featured: true,
    protocolSteps: [
      { phase: "Phase I", name: "Purification & Enzymatic Peeling", detail: "Warm damask rose milk cleansing followed by gentle fermented papaya fruit enzymes to dissolve cellular debris." },
      { phase: "Phase II", name: "Buccal & Lymphatic Muscle Architecture", detail: "Deep intra-oral tissue sculpting to release jaw clenching tension, lift cheekbones, and drain lymphatic stagnation." },
      { phase: "Phase III", name: "Cryogenic Hyperbaric Oxygen Mist", detail: "Pure compressed oxygen carries low-molecular marine peptides 2mm into dermal layers." },
      { phase: "Phase IV", name: "24K Biological Collagen Sheet Placement", detail: "Pure collagen matrix leaves the complexion illuminated, taut, and porcelain-smooth." },
    ],
  },
  {
    id: "cranial-reset-head-spa",
    title: "Imperial Japanese Head Spa & Scalp Detox",
    category: "headspa",
    subtitle: "Holistic cranial pressure therapy with warm herbal waterfall cascade",
    duration: "75 min",
    durationMinutes: 75,
    price: "$280",
    priceNumeric: 280,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    description: "A restorative ritual using micro-camera follicle diagnostics, carbonated mineral rinse, pressure-point cranial acupressure, and continuous warm herbal infusion to dissolve nervous exhaustion.",
    botanicals: ["Hinoki Cypress Bark", "Rosemary Leaf Distillate", "Organic Camellia Seed Oil", "Biotin Peptides"],
    bestFor: "Migraines, scalp congestion, chronic mental fatigue, hair vitality",
    concerns: ["stress", "hair"],
    suite: "Suite II · Botanical",
    artisan: "Senior Japanese Trichology Master",
    featured: true,
    protocolSteps: [
      { phase: "Phase I", name: "High-Magnification Telemetry Scan", detail: "200x digital trichological camera analysis of scalp pores, sebum balance, and follicle elasticity." },
      { phase: "Phase II", name: "Botanical Scrub & Ozone Steaming", detail: "Exfoliating volcanic pumice cream and Hinoki smoke canopy loosen deep mineral build-up." },
      { phase: "Phase III", name: "Warm Herbal Waterfall Cascade", detail: "Continuous 38°C organic tea rinse flowing over the crown while neck and shoulders are cradled." },
      { phase: "Phase IV", name: "Acupressure Cranial Tension Release", detail: "Rhythmic meridian thumb therapy along occipital ridges to melt headaches and mental strain." },
    ],
  },
  {
    id: "couture-bridal-preview",
    title: "The Grand Bridal Trial & Skinveil Curation",
    category: "bridal",
    subtitle: "Complete couture hair architecture, veil placement & bespoke makeup mapping",
    duration: "180 min",
    durationMinutes: 180,
    price: "$650",
    priceNumeric: 650,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    description: "Exclusive 3-hour private suite buyout for the bride. Includes comprehensive skin barrier analysis, custom foundation color-matching, hair sculpting with heirloom accessories, and lighting calibration.",
    botanicals: ["Crushed Pearl Essence", "Hyaluronic Micro-Spheres", "French Lavender Water"],
    bestFor: "Brides seeking flawless, long-lasting wedding day perfection and calm",
    concerns: ["wedding", "glow"],
    suite: "The Bridal Atelier",
    artisan: "Couture Bridal Director",
    featured: true,
    protocolSteps: [
      { phase: "Phase I", name: "Skin Hydration Architecture", detail: "Cold-pressed botanical compress to prime dermal canvas for seamless 16-hour foundation adherence." },
      { phase: "Phase II", name: "Couture Hair & Veil Engineering", detail: "Structural pin placement, heirloom tiara balance, and weightless volume architecture." },
      { phase: "Phase III", name: "Four-Light Calibration Test", detail: "Evaluation under Daylight (5500K), Golden Hour (2700K), Church Candlelight, and Direct Flash Photography." },
      { phase: "Phase IV", name: "Bespoke Bridal Telemetry Dossier", detail: "Recorded formulation swatches, custom lip oil sample, and wedding morning timeline handover." },
    ],
  },
  {
    id: "haute-botanical-glaze",
    title: "Sublime Gloss & Silk Keratin Re-Texture",
    category: "coiffure",
    subtitle: "Ammonia-free dimensional glaze with liquid silk protein infusion",
    duration: "105 min",
    durationMinutes: 105,
    price: "$310",
    priceNumeric: 310,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    description: "Tailored color formulation blended under natural daylight mirrors. We infuse low-molecular weight silk proteins and organic abyssinian oil to restore mirror-like sheen and weightless movement.",
    botanicals: ["Abyssinian Seed Oil", "Vegan Silk Peptides", "Organic Golden Jojoba", "Bamboo Bio-Ferment"],
    bestFor: "Dry, color-treated hair seeking hyper-gloss finish and restorative strength",
    concerns: ["hair", "glow"],
    suite: "Suite I · Alabaster",
    artisan: "Master Colorist & Coiffeur",
    protocolSteps: [
      { phase: "Phase I", name: "Daylight Color Mapping", detail: "Precision inspection of undertones under CRI 98 museum lights to balance brassiness." },
      { phase: "Phase II", name: "Ammonia-Free Organic Glaze", detail: "Hand-blended pigment elixirs fortified with squalane and jojoba to seal the cuticle." },
      { phase: "Phase III", name: "Hydro-Keratin Bonding Bath", detail: "Thermal heat infusion locks silk proteins into the cortex for up to 8 weeks of mirror gloss." },
      { phase: "Phase IV", name: "Acoustic Quiet Blowout", detail: "Sculpted with ultra-quiet Japanese negative ion dryers for featherlight texture." },
    ],
  },
  {
    id: "botanical-manicure-pedicure",
    title: "Sovereign Rose Petal & Obsidian Stone Foot Ritual",
    category: "restorative",
    subtitle: "Warm stone reflexology, cuticular therapy & organic plant-based lacquer",
    duration: "80 min",
    durationMinutes: 80,
    price: "$195",
    priceNumeric: 195,
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=80",
    description: "Hands and feet are immersed in warm Bulgarian rose milk, followed by gentle sugar-enzyme polish, hot volcanic stone tendon therapy, and nontoxic breathable French polish.",
    botanicals: ["Organic Bulgarian Rose", "Wild Shea Butter", "Volcanic Black Obsidian", "Sweet Almond Lipids"],
    bestFor: "Tired extremities, dry cuticles, complete limb relaxation",
    concerns: ["stress", "glow"],
    suite: "Suite II · Botanical",
    artisan: "Senior Nail Artisan & Reflexologist",
    protocolSteps: [
      { phase: "Phase I", name: "Rose Milk & Botanical Soak", detail: "Feet immersed in warm floral infusion rich in lactic acid and organic rose petals." },
      { phase: "Phase II", name: "Gentle Sugar Enzyme Micro-Buff", detail: "Non-abrasive buffing eliminates roughness without compromising delicate skin barriers." },
      { phase: "Phase III", name: "Volcanic Obsidian Stone Reflexology", detail: "Heated basalt stones align foot meridian lines and stimulate lymphatic circulation." },
      { phase: "Phase IV", name: "Clean 10-Free Breathable Finish", detail: "Plant-derived lacquer cure with high-shine topcoat and organic cuticle nectar." },
    ],
  },
  {
    id: "lymphatic-contour-face",
    title: "Gua Sha Obsidian & Cryo-Sculpting Facial",
    category: "facials",
    subtitle: "Manual lymphatic drainage paired with sub-zero cryo-wand contouring",
    duration: "60 min",
    durationMinutes: 60,
    price: "$260",
    priceNumeric: 260,
    image: "https://images.unsplash.com/photo-1512290900672-1f02a5c43d2c?auto=format&fit=crop&w=1200&q=80",
    description: "Targeted facial massage designed to drain lymphatic puffiness, chisel jawline contour, and boost microcirculation. Finishes with high-potency Vitamin C lipid quench.",
    botanicals: ["Kakadu Plum (Vitamin C)", "Cold-pressed Squalane", "Frankincense Resin"],
    bestFor: "Puffiness, morning water retention, jawline definition",
    concerns: ["lift", "glow"],
    suite: "Suite I · Alabaster",
    artisan: "Facial Sculpting Practitioner",
    protocolSteps: [
      { phase: "Phase I", name: "Colloidal Silver Cleansing", detail: "Gentle purifying wash to clarify the pores without stripping natural lipids." },
      { phase: "Phase II", name: "Sculpting Black Obsidian Gua Sha", detail: "Hand-carved volcanic stone strokes sculpted along jawline, neck, and clavicle." },
      { phase: "Phase III", name: "Sub-Zero Thermal Wand Shock", detail: "-4°C cooling contact tightens pores and stimulates sudden cellular micro-circulation." },
      { phase: "Phase IV", name: "Kakadu Vitamin C Bio-Lipid Shield", detail: "Antioxidant concentrate locks in radiant moisture and shields against environmental stress." },
    ],
  },
  {
    id: "trousseau-day-buyout",
    title: "Private Atelier Sanctuary Full Buyout",
    category: "bridal",
    subtitle: "Complete parlor privatization for bride and up to 4 companions",
    duration: "Full Day (6 hrs)",
    durationMinutes: 360,
    price: "$2,800",
    priceNumeric: 2800,
    image: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?auto=format&fit=crop&w=1200&q=80",
    description: "The entire ÉLAN atelier is closed to the public. Includes champagne service, custom light gourmet refreshments, concurrent hair and makeup artists, and private dressing suite access.",
    botanicals: ["Champagne Aromatics", "Artisanal Herbal Elixirs", "Private Florals"],
    bestFor: "Wedding morning preparations, intimate VIP celebrations",
    concerns: ["wedding", "stress"],
    suite: "The Bridal Atelier",
    artisan: "Master Bridal Team (3 Artists)",
    featured: true,
    protocolSteps: [
      { phase: "Morning", name: "Exclusive Sanctuary Reception", detail: "Private valet arrival, chilled champagne flight, and morning botanical infusion." },
      { phase: "Mid-Day", name: "Concurrent Hair & Makeup Stations", detail: "Bride and bridesmaids receive concurrent styling without waiting or rushing." },
      { phase: "Afternoon", name: "Veil Anchoring & Gown Chamber Access", detail: "Photographer access inside our private daylight suite for heirloom prep photos." },
      { phase: "Departure", name: "Subterranean Escort to Carriage", detail: "Valet ensures immaculate departure with zero public exposure or wind disturbance." },
    ],
  },
  {
    id: "scalp-follicle-laser",
    title: "Phototherapy Trichology & Scalp Bio-Infusion",
    category: "headspa",
    subtitle: "Low-level LED red light therapy combined with peptide micro-misting",
    duration: "60 min",
    durationMinutes: 60,
    price: "$240",
    priceNumeric: 240,
    image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=1200&q=80",
    description: "Clinical-grade trichology treatment using targeted 650nm red light wavelengths to stimulate dormant hair follicles, paired with an invigorating peppermint-zinc scalp elixir.",
    botanicals: ["Peppermint Leaf Extract", "Copper Tripeptide-1", "Saw Palmetto Complex"],
    bestFor: "Thinning hair, seasonal shedding, scalp inflammation",
    concerns: ["stress", "hair"],
    suite: "Suite II · Botanical",
    artisan: "Clinical Trichology Specialist",
    protocolSteps: [
      { phase: "Phase I", name: "Micro-Camera Follicle Mapping", detail: "Pinpoints localized follicle miniaturization and lipid buildup." },
      { phase: "Phase II", name: "Copper Tripeptide Micro-Misting", detail: "High-pressure micronized serum delivers cellular growth factors deep into root papillae." },
      { phase: "Phase III", name: "650nm Clinical LED Phototherapy", detail: "Increases ATP cellular energy inside bulb cells to accelerate the growth cycle." },
      { phase: "Phase IV", name: "Cryo-Peppermint Cooling Seal", detail: "Tightens the pores and locks in active peptides with refreshing botanical calm." },
    ],
  },
];

export const SUITES: Suite[] = [
  {
    id: "suite-1",
    name: "Suite I · The Alabaster Salon",
    tagline: "Cellular Aesthetics & Haute Color Lab",
    description: "Engineered with acoustic stone dampening, diffused CRI 98 museum-grade lighting, and an Italian ergonomic recline lounger with heated memory foam.",
    amenities: [
      "Bespoke Aromatherapy Diffuser",
      "Private Wardrobe & Powder Room",
      "Curated Soundscape Controls",
      "CRI 98 Calibrated Daylight Vanity",
    ],
    status: "Private 1-on-1 Sanctuary",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    highlight: "STC 55 Acoustic Isolation & Heated Italian Lounger",
    specs: [
      { label: "Acoustic Rating", value: "STC 55 (Zero Bleed)" },
      { label: "Vanity Illumination", value: "CRI 98 Daylight (2700K - 5500K)" },
      { label: "Capacity", value: "Single Patron (Total Seclusion)" },
    ],
  },
  {
    id: "suite-2",
    name: "Suite II · The Botanical Head Spa",
    tagline: "Trichology, Warm Waterfall Rinse & Cranial Reset",
    description: "A tranquil sanctuary outfitted with a dedicated Japanese Yume wash-lounger, heated herbal scalp waterfall basin, and micro-steaming canopy.",
    amenities: [
      "Warm Herbal Cascade System",
      "Volcanic Stone Heating Elements",
      "Zero-Gravity Layback Recline",
      "Japanese Carbonated Water System",
    ],
    status: "Private 1-on-1 Sanctuary",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    highlight: "Warm Herbal Waterfall Cascade & Carbonated Rinse",
    specs: [
      { label: "Water System", value: "Continuous 38°C Botanical Cascade" },
      { label: "Recline Type", value: "Zero-Gravity Heated Yume Lounger" },
      { label: "Aroma Profile", value: "Smoked Hinoki & Organic Camellia" },
    ],
  },
  {
    id: "suite-3",
    name: "The Grand Bridal Atelier",
    tagline: "Couture Styling, Veil Architecture & Bridal Suites",
    description: "Our expansive private wing featuring full-length 3-way daylight mirrors, bridal party lounge seating, private dressing chamber, and champagne bar.",
    amenities: [
      "360° Daylight Calibration Mirrors",
      "Private Fitting Chamber & Garment Steamers",
      "Artisanal Refreshment Concierge",
      "Subterranean Private Valet Entry",
    ],
    status: "VIP Bridal & Party Buyouts",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    highlight: "Private Wing Buyout with Dedicated Artists & Champagne",
    specs: [
      { label: "Wing Layout", value: "1,200 sq ft Private Salon & Dressing Wing" },
      { label: "Simultaneous Artists", value: "Up to 4 Concurrent Masters" },
      { label: "Catering", value: "Champagne Flight & Artisanal Patisserie" },
    ],
  },
];

export const TRANSFORMATIONS_DATA: Transformation[] = [
  {
    id: "trans-1",
    title: "Buccal Facial Sculpt & 24K Lift",
    ritual: "Le Lift Cellulaire & 24K Collagen Infusion",
    duration: "90 Minutes Session",
    clientProfile: "38-year-old Executive, Post-Flight Facial Puffiness",
    beforeNotes: "Noticeable lymphatic stagnation along the jawline, fatigued eye contours, and dull skin texture from transatlantic travel.",
    afterNotes: "Instant 4mm perceived cheekbone elevation, defined jawline contour, and radiant glass-skin luminosity without injectables.",
    beforeImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    technique: "Buccal Intra-Oral Muscle Release + Cryo 24K Matrix",
  },
  {
    id: "trans-2",
    title: "Japanese Scalp Detox & Silk Hair Revival",
    ritual: "Imperial Japanese Head Spa & Scalp Detox",
    duration: "75 Minutes Session",
    clientProfile: "Client with Scalp Congestion & Chemical Build-Up",
    beforeNotes: "Dry inflamed scalp with micro-flaking and heavy sebum oxidation. Dull, brittle hair lacking elasticity.",
    afterNotes: "Immaculate pore-level scalp clarity, restored natural hydration barrier, and mirror-like hair gloss.",
    beforeImage: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    technique: "Carbonated Micro-Bubbles + Hinoki Herbal Waterfall",
  },
  {
    id: "trans-3",
    title: "Couture Bridal Skinveil & Veil Placement",
    ritual: "The Grand Bridal Trial & Skinveil Curation",
    duration: "180 Minutes Trial",
    clientProfile: "Bride Preparing for Napa Valley Wedding",
    beforeNotes: "Uneven undertones, sensitivity to heavy foundations, anxiety regarding veil weight slipping.",
    afterNotes: "Weightless velvet porcelain finish calibrated for 12-hour humidity, camera flash, and secure heirloom crown pinning.",
    beforeImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
    technique: "CRI 98 4-Light Calibration + Crushed Pearl Serum",
  },
];

export const VIP_MEMBERSHIP_TIERS = [
  {
    id: "tier-aura",
    name: "L'Aura Sanctuary Circle",
    tagline: "Monthly restorative facial or head spa rhythm",
    investment: "$290 / month",
    privileges: [
      "1 Monthly 90-min Bespoke Ritual of your choice",
      "Complimentary Cryo or 24K Collagen add-on every visit",
      "Guaranteed suite reservation within 48 hours notice",
      "Private valet parking and welcome matcha or champagne",
    ],
    bestFor: "Women maintaining consistent facial contour & skin luminosity.",
  },
  {
    id: "tier-prive",
    name: "Le Privé Society",
    tagline: "Bi-weekly dual-treatment sanctuary allocation",
    investment: "$550 / month",
    privileges: [
      "2 Monthly Full Treatments (Facial Sculpting + Head Spa)",
      "Dedicated Assigned Master Aesthetician",
      "Custom Compounded Seasonal Botanicals prepared for home care",
      "Priority weekend booking windows with zero blackout dates",
      "Confidentiality & Non-Disclosure Protocol included",
    ],
    popular: true,
    bestFor: "Discerning patrons seeking complete cranial and dermal transformation.",
  },
  {
    id: "tier-couture",
    name: "Haute Sanctuary Buyout Key",
    tagline: "Exclusive annual private atelier access",
    investment: "$2,400 / quarter",
    privileges: [
      "Quarterly Full Atelier Wing Buyout for up to 6 companions",
      "Unlimited Bespoke Botanical compounding consultations",
      "Direct private line to Master Artistic Director",
      "VIP Sommelier champagne service & private gourmet catering",
      "Subterranean discreet elevator escort standard",
    ],
    bestFor: "High-profile clientele, bridal parties, and private family retreats.",
  },
];


