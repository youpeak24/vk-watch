export type WatchMovementType = 'Automatic' | 'Mechanical' | 'Quartz' | 'Chronograph';
export type WatchGender = 'Men' | 'Women' | 'Unisex';
export type WatchCaseMaterial = '316L Stainless Steel' | '904L Oystersteel' | 'Titanium Grade 5' | 'Rose Gold PVD' | 'Ceramic' | 'Platinum Plated';
export type WatchCrystal = 'Sapphire Crystal (Anti-Reflective)' | 'Domed Sapphire Crystal' | 'Hardened Mineral Crystal';
export type WatchStrapMaterial = 'Full-Grain Italian Leather' | 'Alligator-Embossed Leather' | 'Solid Stainless Steel Link' | 'Milanese Mesh' | 'Silicone Sport' | 'Suede Calfskin';
export type WatchDialFinish = 'Sunburst Brushed' | 'Enamel Lacquer' | 'Matte Velveteen' | 'Open Heart Skeleton' | 'Guilloché' | 'Aventurine Textured';

export interface WatchSpecifications {
  // General
  brand: string;
  modelName: string;
  modelNumber: string;
  sku: string;
  collection: string;
  gender: WatchGender;
  watchType: string;
  countryOfOrigin: string;

  // Movement
  movementType: WatchMovementType;
  movementManufacturer: string;
  calibre: string;
  powerSource: string;
  powerReserve: string;
  accuracy: string;
  frequency: string;
  jewelCount: number;

  // Case
  caseMaterial: WatchCaseMaterial;
  caseDiameterMm: number;
  caseThicknessMm: number;
  caseShape: 'Round' | 'Square' | 'Tonneau' | 'Cushion';
  caseColour: string;
  caseFinish: string;
  bezelMaterial: string;
  caseBackType: 'Exhibition Sapphire' | 'Solid Engraved Screwed' | 'Snap-on';
  crownType: 'Push/Pull Fluted' | 'Screw-down with Embossed VK Logo';
  lugToLugMm: number;

  // Dial
  dialColour: string;
  dialFinish: WatchDialFinish;
  displayType: 'Analog 3-Hand' | 'Analog Chronograph' | 'Analog Small Seconds' | 'Dual Time';
  hourMarkers: string;
  handMaterial: string;
  luminousIndicators: string;
  dateDisplay: boolean;
  dayDisplay: boolean;
  subDials: number;

  // Crystal
  crystalMaterial: WatchCrystal;
  antiReflectiveCoating: boolean;

  // Strap
  strapMaterial: WatchStrapMaterial;
  strapColour: string;
  strapWidthMm: number;
  lugWidthMm: number;
  braceletConstruction: string;
  claspType: 'Deployant Butterfly Clasp' | 'Pin Buckle' | 'Folding Safety Clasp';
  interchangeableStrap: boolean;

  // Resistance
  waterResistanceAtm: number;
  waterResistanceMeters: number;
  shockResistance: boolean;
  magneticResistance: string;

  // Additional Features
  chronograph?: boolean;
  tachymeter?: boolean;
  gmt?: boolean;
  moonPhase?: boolean;
  skeletonDial?: boolean;
  exhibitionCaseBack?: boolean;

  // Commercial / Physical
  productWeightGrams: number;
  wristSizeRangeMm: [number, number];
  packageContents: string[];
  careInstructions: string;
}

export interface WatchVariant {
  id: string;
  productId: string;
  sku: string;
  dialColour: string;
  strapColour: string;
  strapMaterial: WatchStrapMaterial;
  imageUrls: string[];
}

export interface WatchProduct {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  collectionSlug: string;
  collectionName: string;
  category: string;
  gender: WatchGender;
  movementType: WatchMovementType;
  caseDiameterMm: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestseller: boolean;
  isLimitedEdition: boolean;
  editionLimit?: number;
  primaryImage: string;
  secondaryImage: string;
  galleryImages: string[];
  specifications: WatchSpecifications;
  variants: WatchVariant[];
  createdAt: string;
  updatedAt: string;
}

export interface WatchCollection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  thumbnailImage: string;
  productCount: number;
  accentQuote?: string;
  aestheticTone: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  readingTimeMinutes: number;
  publishedAt: string;
  category: 'Craftsmanship' | 'Horology' | 'Style Guide' | 'Maintenance' | 'Brand Story';
  coverImage: string;
  tags: string[];
}
