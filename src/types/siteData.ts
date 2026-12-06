export interface ImageAsset {
  id: string;
  label: string;
  category: 'hero' | 'application' | 'technology' | 'lab';
  url: string;
  fallbackUrl?: string;
  alt: string;
  credit: string;
  sourceUrl?: string;
}

export interface ImageCatalog {
  heroShowcase: ImageAsset;
  applications: {
    smartphones: ImageAsset;
    automotive: ImageAsset;
    medical: ImageAsset;
    industrial: ImageAsset;
    aerospace: ImageAsset;
    arvr: ImageAsset;
  };
  technologies: {
    oca: ImageAsset;
    ocr: ImageAsset;
  };
}

export interface HeroLayer {
  id: string;
  name: string;
  thickness: string;
  material: string;
  role: string;
  color: string;
}

export interface HeroData {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  imageUrl: string;
  imageAlt: string;
  layers: HeroLayer[];
}

export interface BenefitItem {
  id: string;
  icon: 'eye' | 'hand' | 'shield' | 'layers' | 'sun' | 'droplets' | 'sparkles' | 'zap';
  title: string;
  metric: string;
  description: string;
}

export interface ComparisonSide {
  title: string;
  badge: string;
  points: string[];
}

export interface ComparisonData {
  conventional: ComparisonSide;
  fullLamination: ComparisonSide;
}

export interface ApplicationItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  detail: string;
}

export interface TechDetail {
  id: 'oca' | 'ocr';
  shortName: string;
  fullName: string;
  badge: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  characteristics: string[];
  processSteps: ProcessStep[];
}

export interface ComparisonRow {
  id: string;
  feature: string;
  oca: string;
  ocr: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export interface SpectrumPoint {
  nm: number;
  transmittance: number;
}

export interface SpectrumConfig {
  sectionTag: string;
  sectionTitle: string;
  sectionSubtitle: string;
  chartTitle: string;
  materialName: string;
  thicknessUm: number;
  minNm: number;
  maxNm: number;
  lineColor: string;
  showUvCutoffGuide: boolean;
  sourceFileName: string;
  points: SpectrumPoint[];
}

export interface ContactData {
  sectionTag: string;
  title: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  workingHours: string;
}

export interface BrandData {
  name: string;
  tagline: string;
  copyright: string;
}

export type Locale = 'zh-CN' | 'en' | 'ja';

export interface ProductGrade {
  id: string;
  code: string;
  name: string;
  adhesiveType: 'OCA' | 'OCR';
  chemistry: string;
  thicknessUm: string;
  transmittance: string;
  uvCut: boolean;
  uvSpec: string;
  applications: string;
  notes: string;
  linkedToSpectrum?: boolean;
}

export interface BondingConfig {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedGrade: string;
}

export interface SiteData {
  version: number;
  updatedAt: string;
  brand: BrandData;
  hero: HeroData;
  benefits: BenefitItem[];
  comparison: ComparisonData;
  applications: ApplicationItem[];
  products: ProductGrade[];
  bondingConfigs: BondingConfig[];
  technologies: {
    oca: TechDetail;
    ocr: TechDetail;
  };
  comparisonTable: ComparisonRow[];
  stats: StatItem[];
  spectrum: SpectrumConfig;
  contact: ContactData;
}

export interface LocalizedSiteStore {
  version: 2;
  activeLocale: Locale;
  sharedSpectrumPoints: SpectrumPoint[];
  sharedSpectrumFileName: string;
  locales: Record<Locale, SiteData>;
}
