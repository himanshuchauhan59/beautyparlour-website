export interface Botanical {
  id: string;
  name: string;
  latinName: string;
  origin: string;
  harvestMethod: string;
  category: "floral" | "marine" | "wood" | "fruit" | "mineral";
  molecularActives: string[];
  skinScalpBenefits: string[];
  featuredInRituals: { id: string; name: string }[];
  scentNotes: string;
  image: string;
}

export const BOTANICALS_DATA: Botanical[] = [
  {
    id: "damask-rose",
    name: "Bulgarian Damask Rose Distillate",
    latinName: "Rosa damascena",
    origin: "Rose Valley, Kazanlak, Bulgaria",
    harvestMethod: "Hand-picked before dawn, steam hydro-distilled in copper alembics",
    category: "floral",
    molecularActives: ["Geraniol", "Citronellol", "Phenylethyl Alcohol", "Bioflavonoids"],
    skinScalpBenefits: [
      "Soothes micro-inflammation and reduces erythema",
      "Suppresses transepidermal water loss (TEWL)",
      "Refines dilated pores while protecting cellular lipids",
    ],
    featuredInRituals: [
      { id: "biologique-cellular-lift", name: "Le Lift Cellulaire & 24K Collagen Infusion" },
      { id: "botanical-manicure-pedicure", name: "Sovereign Rose Petal & Obsidian Foot Ritual" },
    ],
    scentNotes: "Sweet honeyed rose with crisp dewy morning undertones",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "hinoki-cypress",
    name: "Wild Kiso Hinoki Cypress Bark",
    latinName: "Chamaecyparis obtusa",
    origin: "Kiso Valley, Nagano Prefecture, Japan",
    harvestMethod: "Sustainable artisan bark harvesting from heritage cedar groves",
    category: "wood",
    molecularActives: ["Hinokitiol", "Alpha-Pinene", "Terpinolene", "Phytoncides"],
    skinScalpBenefits: [
      "Antimicrobial action against Malassezia scalp micro-flora",
      "Stimulates micro-capillary flow around hair root papillae",
      "Induces parasympathetic calm and lowers physical cortisol",
    ],
    featuredInRituals: [
      { id: "cranial-reset-head-spa", name: "Imperial Japanese Head Spa & Scalp Detox" },
      { id: "scalp-follicle-laser", name: "Phototherapy Trichology & Scalp Bio-Infusion" },
    ],
    scentNotes: "Smoked cedarwood, grounding resin, and cool forest mist",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "marine-collagen",
    name: "Low-Molecular Marine Collagen Peptides",
    latinName: "Hydrolyzed Piscine Matrix",
    origin: "Deep Atlantic Waters, Brittany, France",
    harvestMethod: "Cold-enzymatic cleavage under sterile laboratory standards",
    category: "marine",
    molecularActives: ["Proline-Hydroxyproline Dipeptides", "Type I Marine Collagen", "Glycine"],
    skinScalpBenefits: [
      "Penetrates stratum corneum to reinforce fibroblast scaffolding",
      "Imparts immediate 4-hour tensile firmness and plumpness",
      "Binds up to 1,000 times its molecular weight in cellular moisture",
    ],
    featuredInRituals: [
      { id: "biologique-cellular-lift", name: "Le Lift Cellulaire & 24K Collagen Infusion" },
      { id: "couture-bridal-preview", name: "The Grand Bridal Trial & Skinveil Curation" },
    ],
    scentNotes: "Neutral, unscented, pure clinical clarity",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kakadu-plum",
    name: "Wildcrafted Australian Kakadu Plum",
    latinName: "Terminalia ferdinandiana",
    origin: "Kimberley Wildlands, Western Australia",
    harvestMethod: "Ethically harvested by Indigenous elders, cold-vacuum extracted",
    category: "fruit",
    molecularActives: ["Ascorbic Acid (100x Orange)", "Ellagic Acid", "Gallic Acid"],
    skinScalpBenefits: [
      "Potent defense against free radical photo-oxidation",
      "Inhibits tyrosinase enzyme to brighten hyperpigmentation",
      "Restores luminous internal skin bounce and glass-like reflectiveness",
    ],
    featuredInRituals: [
      { id: "lymphatic-contour-face", name: "Gua Sha Obsidian & Cryo-Sculpting Facial" },
      { id: "haute-botanical-glaze", name: "Sublime Gloss & Silk Keratin Re-Texture" },
    ],
    scentNotes: "Crisp tart citrus with dry tart berry undertones",
    image: "https://images.unsplash.com/photo-1512290900672-1f02a5c43d2c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "obsidian-stone",
    name: "Volcanic Black Obsidian Minerals",
    latinName: "Siliceous Vitreous Basalt",
    origin: "Volcanic Ridge Terraces, Mount Etna, Sicily",
    harvestMethod: "Hand-carved and diamond-polished for ergonomic muscle contact",
    category: "mineral",
    molecularActives: ["Silicon Dioxide 70%", "Ferric Oxide", "Magnesium Matrix"],
    skinScalpBenefits: [
      "Retains thermal heat and cryogenic sub-zero temperatures evenly",
      "Releases deep myofascial tension along neck and jaw contour",
      "Flushes stagnant lymphatic fluid towards lymph nodes",
    ],
    featuredInRituals: [
      { id: "lymphatic-contour-face", name: "Gua Sha Obsidian & Cryo-Sculpting Facial" },
      { id: "botanical-manicure-pedicure", name: "Sovereign Rose Petal & Obsidian Foot Ritual" },
    ],
    scentNotes: "Clean mineral stillness and subterranean slate",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "camellia-oil",
    name: "Cold-Pressed Winter Camellia Tsubaki",
    latinName: "Camellia japonica",
    origin: "Izu Oshima Island, Japan",
    harvestMethod: "Slow single-press cold expeller of winter tea seeds",
    category: "floral",
    molecularActives: ["Oleic Acid 85%", "Squalene", "Vitamin E Tocopherol", "Polyphenols"],
    skinScalpBenefits: [
      "Matches human sebum lipid profile for weightless absorption",
      "Restores hair cuticle lipid layer without greasy residue",
      "Deeply nourishes dry scalp fissures and brittle hair tips",
    ],
    featuredInRituals: [
      { id: "cranial-reset-head-spa", name: "Imperial Japanese Head Spa & Scalp Detox" },
      { id: "haute-botanical-glaze", name: "Sublime Gloss & Silk Keratin Re-Texture" },
    ],
    scentNotes: "Delicate velvety tea blossom and nutty warmth",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
  },
];

