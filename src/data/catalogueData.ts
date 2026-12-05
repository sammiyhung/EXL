export type CollectionKey =
  | 'womens'
  | 'mens'
  | 'travel'
  | 'work-tech'
  | 'everyday'
  | 'specialty'
  | 'custom';

export interface ProductPiece {
  id: string;
  name: string;
  collection: CollectionKey;
  category: string;
  description: string;
  availableColours: string[];
  materialDetails: string;
  dimensions: string;
  priceLabel: string;
  availability: 'Showcase Piece' | 'Configurable on Order' | 'Bespoke Commission';
  variations: string[];
  galleryImages: string[];
  featuredInVault?: boolean;
  carryProfiles: string[];
}

export interface CollectionWorld {
  key: CollectionKey;
  label: string;
  shortLabel: string;
  subtitle: string;
  backdropImage: string;
  accentTone: string;
  categories: string[];
  note?: string;
}

export const IMAGES = {
  chamber: '/src/assets/images/exl_hero_leather_chamber_1796387916776.jpg',
  stitchMacro: '/src/assets/images/exl_craft_stitching_macro_1796387917128.jpg',
  womensBag: '/src/assets/images/exl_womens_structured_bag_1796387917246.jpg',
  mensPair: '/src/assets/images/exl_mens_briefcase_weekender_1796387918429.jpg',
  travelStage: '/src/assets/images/exl_travel_atelier_stage_1796387918224.jpg',
  techEveryday: '/src/assets/images/exl_tech_everyday_carriers_1796387918332.jpg',
};

export const COLLECTION_WORLDS: CollectionWorld[] = [
  {
    key: 'womens',
    label: "A. Women's Collection",
    shortLabel: "Women's",
    subtitle: 'Architectural silhouettes sculpted for poise, balance, and tactile presence.',
    backdropImage: IMAGES.womensBag,
    accentTone: 'from-[#F7EFE4]/92 via-[#F2E6D5]/88 to-[#EADAC4]/94',
    categories: [
      'Luxury handbags',
      'Shoulder bags',
      'Tote bags',
      'Crossbody bags',
      'Clutch bags',
      'Evening bags',
      'Mini bags',
      'Hobo bags',
      'Bucket bags',
      'Satchel bags',
      'Top-handle bags',
      'Work handbags',
      'Structured handbags',
      'Travel handbags',
      'Wallets',
      'Purse bags',
      'Cardholders',
      'Cosmetic bags',
      'Makeup pouches',
      'Jewellery organisers',
      'Leather organisers',
    ],
  },
  {
    key: 'mens',
    label: "B. Men's Collection",
    shortLabel: "Men's",
    subtitle: 'Commanding proportions, reinforced handles, and disciplined compartment geometry.',
    backdropImage: IMAGES.mensPair,
    accentTone: 'from-[#F4EFE7]/92 via-[#EAE2D6]/90 to-[#E2D6C5]/94',
    categories: [
      "Men's leather handbags",
      'Messenger bags',
      'Crossbody bags',
      'Briefcases',
      'Office bags',
      'Laptop bags',
      'Executive bags',
      'Leather backpacks',
      'Duffle bags',
      'Weekender bags',
      'Travel bags',
      'Sling bags',
      'Chest bags',
      'Waist bags',
      'Wallets',
      'Cardholders',
      'Document holders',
      'Leather organisers',
    ],
  },
  {
    key: 'travel',
    label: 'C. Travel & Luggage Collection',
    shortLabel: 'Travel & Luggage',
    subtitle: 'Long-haul companions engineered for effortless transit and coordinated stowage.',
    backdropImage: IMAGES.travelStage,
    accentTone: 'from-[#FAF6EE]/92 via-[#F2E9DB]/88 to-[#E7DAC6]/94',
    categories: [
      'Travel duffle bags',
      'Weekend bags',
      'Overnight bags',
      'Carry-on bags',
      'Travel organisers',
      'Passport holders',
      'Luggage tags',
      'Toiletry bags',
      'Travel pouches',
      'Garment bags',
      'Luggage accessories',
      'Shoe bags',
      'Multi-compartment travel bags',
    ],
  },
  {
    key: 'work-tech',
    label: 'D. Work, Business & Technology',
    shortLabel: 'Work & Tech',
    subtitle: 'Padded protective chambers tailored for precision instruments, optics, and laptops.',
    backdropImage: IMAGES.techEveryday,
    accentTone: 'from-[#F5F0E8]/92 via-[#EBE3D6]/90 to-[#E3D8C8]/94',
    categories: [
      'Laptop bags',
      'Laptop sleeves',
      'Tablet sleeves',
      'MacBook bags',
      'Office briefcases',
      'Executive document bags',
      'File organisers',
      'Business messenger bags',
      'Professional backpacks',
      'Cable organisers',
      'Tech accessory pouches',
      'Camera bags',
      'Camera backpacks',
      'Lens pouches',
      'Photography equipment bags',
      'Equipment organisers',
    ],
  },
  {
    key: 'everyday',
    label: 'E. Everyday & Lifestyle Carriers',
    shortLabel: 'Everyday Carry',
    subtitle: 'Agile hands-free carryall formats for daily movement and modular organisation.',
    backdropImage: IMAGES.techEveryday,
    accentTone: 'from-[#F8F2E8]/92 via-[#EFE5D5]/88 to-[#E5D7C3]/94',
    categories: [
      'Everyday carry bags',
      'Mini backpacks',
      'Leather backpacks',
      'Tote bags',
      'Shopper bags',
      'Sling bags',
      'Utility bags',
      'Belt bags',
      'Fanny packs',
      'Phone pouches',
      'Wristlets',
      'Small organisers',
      'Multipurpose pouches',
      'Drawstring bags',
    ],
  },
  {
    key: 'specialty',
    label: 'F. Specialty & Professional Bags',
    shortLabel: 'Specialty',
    subtitle: 'Configurable catalogue architecture for technical professions and custom-fit equipment.',
    backdropImage: IMAGES.stitchMacro,
    accentTone: 'from-[#F4ECE0]/94 via-[#ECE1D1]/90 to-[#E3D4BF]/95',
    note: 'Specialty equipment carriers are presented as configurable catalogue categories and custom-order possibilities confirmed directly with the EXL atelier.',
    categories: [
      'Medical equipment bags',
      'Tool bags',
      'Artist & designer portfolios',
      'Craft storage bags',
      'Document carriers',
      'Musical instrument accessory bags',
      'Grooming kits',
      "Barbers' & makeup artists' equipment bags",
      'Leather storage cases',
      'Protective carrying cases',
      'Custom equipment carriers',
    ],
  },
  {
    key: 'custom',
    label: 'G. Custom & Bespoke Collection',
    shortLabel: 'Bespoke',
    subtitle: 'Commissioned colourways, monogrammed hardware, tailored interiors, and institutional editions.',
    backdropImage: IMAGES.chamber,
    accentTone: 'from-[#FAF6EE]/92 via-[#EFE4D4]/90 to-[#E5D5C0]/95',
    categories: [
      'Personalised leather bags',
      'Corporate leather gifts',
      'Branded executive bags',
      'Custom-sized bags',
      'Special colour combinations',
      'Monogrammed products',
      'Custom interior compartments',
      'Special-purpose carrying cases',
      'Matching bags & accessories',
      'Bulk & institutional orders',
    ],
  },
];

export const INITIAL_PRODUCTS: ProductPiece[] = [
  {
    id: 'exl-atelier-top-handle',
    name: 'EXL Architectural Top-Handle Satchel',
    collection: 'womens',
    category: 'Top-handle bags',
    description:
      'Sculpted trapezoid silhouette with chamfered flap geometry, articulated top handle, and signature EXL turn-lock clasp.',
    availableColours: ['Warm Cognac', 'Deep Espresso', 'Obsidian Black', 'Warm Ivory'],
    materialDetails: 'Full-grain hide options · Material specification confirmed on enquiry',
    dimensions: 'Configurable proportions · Standard & Petite silhouettes',
    priceLabel: 'Available on Enquiry',
    availability: 'Showcase Piece',
    variations: ['Top-Handle + Removable Strap', 'Brushed Champagne Brass Clasp', 'Burnished Bronze Clasp'],
    galleryImages: [IMAGES.womensBag, IMAGES.stitchMacro, IMAGES.chamber],
    featuredInVault: true,
    carryProfiles: ['everyday', 'accessories', 'work'],
  },
  {
    id: 'exl-executive-brief',
    name: 'EXL Executive Twin-Buckle Briefcase',
    collection: 'mens',
    category: 'Briefcases',
    description:
      'Structured dual-gusset office briefcase designed with reinforced rolled handles, twin front utility pockets, and padded folio bay.',
    availableColours: ['Deep Espresso', 'Obsidian Black', 'Warm Cognac'],
    materialDetails: 'Structured leather body · Solid cast metal buckles · Details confirmed on order',
    dimensions: 'Accommodates up to 16" laptop & A4 folios (exact sizing on spec sheet)',
    priceLabel: 'Available on Enquiry',
    availability: 'Showcase Piece',
    variations: ['14" Compact Folio', '16" Executive Twin-Gusset', 'Custom Interior Divider'],
    galleryImages: [IMAGES.mensPair, IMAGES.chamber, IMAGES.stitchMacro],
    featuredInVault: true,
    carryProfiles: ['work', 'travel'],
  },
  {
    id: 'exl-grand-weekender',
    name: 'EXL Meridian Leather Weekender',
    collection: 'travel',
    category: 'Weekend bags',
    description:
      'Supple wide-aperture duffle paired with matching luggage tag, full-length zip closure, and balanced shoulder carry strap.',
    availableColours: ['Obsidian Black', 'Warm Ivory', 'Deep Espresso'],
    materialDetails: 'Supple grained hide · Reinforced base studs · Confirmed on order',
    dimensions: 'Cabin-ready weekender format · Dimensions provided per edition',
    priceLabel: 'Available on Enquiry',
    availability: 'Showcase Piece',
    variations: ['Overnight Format', 'Grand Weekender', 'Matched Passport & Tag Set'],
    galleryImages: [IMAGES.travelStage, IMAGES.mensPair, IMAGES.chamber],
    featuredInVault: true,
    carryProfiles: ['travel'],
  },
  {
    id: 'exl-optic-camera-carrier',
    name: 'EXL Precision Optics & Camera Carrier',
    collection: 'work-tech',
    category: 'Camera bags',
    description:
      'Structured dual-tone camera and creator equipment carrier featuring a quick-access top grip, weather-lipped flap, and modular padded inserts.',
    availableColours: ['Obsidian & Cognac', 'Deep Espresso', 'Matte Black'],
    materialDetails: 'Protective structured leather shell · Padded adjustable dividers',
    dimensions: 'Modular camera body + 2 lens bay layout',
    priceLabel: 'Available on Enquiry',
    availability: 'Showcase Piece',
    variations: ['Rangefinder Compact', 'Pro Mirrorless Kit', 'Detachable Lens Pouch Set'],
    galleryImages: [IMAGES.techEveryday, IMAGES.stitchMacro],
    featuredInVault: true,
    carryProfiles: ['photography', 'work'],
  },
  {
    id: 'exl-macbook-folio-sleeve',
    name: 'EXL Envelope Laptop & Folio Sleeve',
    collection: 'work-tech',
    category: 'Laptop sleeves',
    description:
      'Slim two-tone protective sleeve combining a clean envelope flap with perimeter piping and soft anti-scratch interior lining.',
    availableColours: ['Obsidian & Cognac', 'Warm Cognac', 'Deep Espresso'],
    materialDetails: 'Two-tone calfskin finish · Micro-suede interior lining',
    dimensions: 'Tailored to 13", 14", or 16" notebooks',
    priceLabel: 'Available on Enquiry',
    availability: 'Showcase Piece',
    variations: ['13"–14" Sleeve', '16" Executive Sleeve', 'Integrated Cable Pouch Pairing'],
    galleryImages: [IMAGES.techEveryday, IMAGES.chamber],
    featuredInVault: true,
    carryProfiles: ['work', 'everyday'],
  },
  {
    id: 'exl-vertical-crossbody-sling',
    name: 'EXL Vertical Utility Sling',
    collection: 'everyday',
    category: 'Sling bags',
    description:
      'Ergonomic vertical sling with diagonal quick-draw zip pocket, buckled shoulder strap, and dedicated compartments for daily essentials.',
    availableColours: ['Obsidian Black', 'Deep Espresso', 'Warm Cognac'],
    materialDetails: 'Smooth structured leather · Brushed brass buckle hardware',
    dimensions: 'Compact everyday carry profile',
    priceLabel: 'Available on Enquiry',
    availability: 'Showcase Piece',
    variations: ['Left/Right Convertible Strap', 'Integrated Phone & Card Bay'],
    galleryImages: [IMAGES.techEveryday, IMAGES.mensPair],
    featuredInVault: true,
    carryProfiles: ['everyday', 'accessories'],
  },
  {
    id: 'exl-travel-concierge-set',
    name: 'EXL Passport, Tag & Carry-On Suite',
    collection: 'travel',
    category: 'Travel organisers',
    description:
      'Coordinated transit ensemble pairing structured leather carry-on luggage with blind-embossed passport folios and buckle luggage tags.',
    availableColours: ['Warm Ivory & Espresso', 'Deep Espresso', 'Obsidian Black'],
    materialDetails: 'Matching hide batch · Configurable monogram stamping',
    dimensions: 'Cabin upright + pocket travel accessories',
    priceLabel: 'Available on Enquiry',
    availability: 'Configurable on Order',
    variations: ['Passport + Tag Duo', 'Carry-On + Weekender Pairing', 'Corporate Travel Gift Box'],
    galleryImages: [IMAGES.travelStage, IMAGES.chamber],
    featuredInVault: false,
    carryProfiles: ['travel', 'accessories'],
  },
  {
    id: 'exl-specialty-equipment-case',
    name: 'EXL Configurable Specialty Equipment Case',
    collection: 'specialty',
    category: 'Custom equipment carriers',
    description:
      'Made-to-specification carrying architecture for medical instruments, grooming & barber kits, designer portfolios, or precision tools.',
    availableColours: ['Confirmed per Commission'],
    materialDetails: 'Heavy-duty leather & reinforced partition options confirmed with EXL',
    dimensions: 'Built to exact equipment measurements',
    priceLabel: 'Custom Quotation',
    availability: 'Configurable on Order',
    variations: [
      'Medical Equipment Layout',
      'Barber / Makeup Artist Kit',
      'Artist Portfolio Sleeve',
      'Protective Instrument Case',
    ],
    galleryImages: [IMAGES.stitchMacro, IMAGES.chamber],
    featuredInVault: true,
    carryProfiles: ['tools', 'photography'],
  },
  {
    id: 'exl-bespoke-institutional-edition',
    name: 'EXL Bespoke & Institutional Commission',
    collection: 'custom',
    category: 'Corporate leather gifts',
    description:
      'Custom colour combinations, blind-embossed or metallic EXL + partner monograms, tailored compartments, and matched executive sets.',
    availableColours: ['Custom Palette & Hardware Pairing'],
    materialDetails: 'Curated hide & hardware pairing confirmed during consultation',
    dimensions: 'Bespoke or existing EXL silhouette',
    priceLabel: 'Bespoke Quotation',
    availability: 'Bespoke Commission',
    variations: ['Single Personalised Commission', 'Executive Gift Edition', 'Institutional Bulk Order'],
    galleryImages: [IMAGES.chamber, IMAGES.womensBag, IMAGES.travelStage],
    featuredInVault: true,
    carryProfiles: ['work', 'accessories', 'tools'],
  },
];

export interface CraftHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
  specLabel: string;
}

export const LEATHER_CHAMBER_HOTSPOTS: CraftHotspot[] = [
  {
    id: 'saddle-stitch',
    xPercent: 34,
    yPercent: 56,
    title: 'Diagonal Waxed Seam Tension',
    detail:
      'Precision-spaced stitch channels lock each panel seam with balanced tension so structural stress distributes evenly along the leather edge.',
    specLabel: 'Seam Architecture',
  },
  {
    id: 'edge-burnish',
    xPercent: 44,
    yPercent: 39,
    title: 'Hand-Burnished Edge Seal',
    detail:
      'Cut leather edges are beveled, layered, and finished to a smooth, moisture-resistant espresso profile that protects the grain core.',
    specLabel: 'Edge Finishing',
  },
  {
    id: 'cast-hardware',
    xPercent: 67,
    yPercent: 44,
    title: 'Brushed Solid Metal Hardware',
    detail:
      'Directional brushed buckles, rivets, and load-bearing D-rings engineered to pair tactile warmth with enduring mechanical strength.',
    specLabel: 'Hardware Integration',
  },
  {
    id: 'hide-grain',
    xPercent: 18,
    yPercent: 66,
    title: 'Full-Grain Surface Memory',
    detail:
      'Supple yet structured hides selected for natural grain character, rich tonal depth under directional light, and graceful aging.',
    specLabel: 'Surface Selection',
  },
];

export interface CarryProfileOption {
  id: string;
  title: string;
  prompt: string;
  recommendedCollections: CollectionKey[];
  compartmentFocus: string;
  suggestedSilhouettes: string[];
}

export const CARRY_LAB_PROFILES: CarryProfileOption[] = [
  {
    id: 'everyday',
    title: 'Everyday Essentials',
    prompt: 'Phone, wallet, keys, sunglasses, and agile daily movement',
    recommendedCollections: ['everyday', 'womens'],
    compartmentFocus: 'Quick-access exterior pockets with balanced crossbody or top-handle ergonomics',
    suggestedSilhouettes: ['Vertical Utility Sling', 'Structured Top-Handle', 'Mini Backpack', 'Tote & Shopper'],
  },
  {
    id: 'work',
    title: 'Work & Executive Equipment',
    prompt: 'Laptop, tablet, documents, chargers, and boardroom readiness',
    recommendedCollections: ['work-tech', 'mens', 'womens'],
    compartmentFocus: 'Padded 13"–16" device bay, upright folio dividers, and cable management pouches',
    suggestedSilhouettes: ['Twin-Buckle Briefcase', 'Envelope Laptop Sleeve', 'Work Handbag', 'Executive Backpack'],
  },
  {
    id: 'photography',
    title: 'Photography & Creator Gear',
    prompt: 'Camera bodies, prime lenses, batteries, and fragile optics',
    recommendedCollections: ['work-tech', 'specialty'],
    compartmentFocus: 'Shock-absorbing modular dividers, weather-lipped flaps, and quick-draw access',
    suggestedSilhouettes: ['Precision Camera Carrier', 'Camera Backpack', 'Lens Pouches', 'Tech Accessory Pouch'],
  },
  {
    id: 'travel',
    title: 'Travel & Overnight Belongings',
    prompt: 'Garments, footwear, passport, toiletries, and cabin transitions',
    recommendedCollections: ['travel', 'mens'],
    compartmentFocus: 'Wide-opening duffle aperture, garment fold protection, and exterior passport bays',
    suggestedSilhouettes: ['Meridian Weekender', 'Carry-On Upright', 'Passport & Tag Duo', 'Toiletry & Shoe Bags'],
  },
  {
    id: 'accessories',
    title: 'Personal Accessories & Organisers',
    prompt: 'Jewellery, cosmetics, cards, watches, and compact valuables',
    recommendedCollections: ['womens', 'everyday', 'travel'],
    compartmentFocus: 'Scratch-free micro-suede pockets, zip-secured zones, and slim pocket silhouettes',
    suggestedSilhouettes: ['Jewellery Organiser', 'Cosmetic Pouch', 'Cardholder & Wallet', 'Travel Organiser'],
  },
  {
    id: 'tools',
    title: 'Professional & Specialty Tools',
    prompt: 'Medical gear, grooming kits, artist portfolios, or bespoke instruments',
    recommendedCollections: ['specialty', 'custom'],
    compartmentFocus: 'Custom-measured interior bays, reinforced bases, and institutional durability',
    suggestedSilhouettes: ['Configurable Equipment Case', 'Artist Portfolio', 'Grooming & Barber Kit', 'Tool Bag'],
  },
];
