import type { BenefitItem, Locale } from '../../types/siteData';
import { PALETTE } from '../../styles/palette';

export type DrawerTabId =
  | 'hero'
  | 'benefits'
  | 'applications'
  | 'products'
  | 'technology'
  | 'stats'
  | 'spectrum'
  | 'settings';

export const DRAWER_TAB_IDS: DrawerTabId[] = [
  'hero',
  'benefits',
  'applications',
  'products',
  'technology',
  'stats',
  'spectrum',
  'settings',
];

export const BENEFIT_ICONS: Record<Locale, { value: BenefitItem['icon']; label: string }[]> = {
  'zh-CN': [
    { value: 'eye', label: '光学清晰 (Eye)' },
    { value: 'hand', label: '触控响应 (Hand)' },
    { value: 'shield', label: '防护耐用 (Shield)' },
    { value: 'layers', label: '轻薄叠构 (Layers)' },
    { value: 'sun', label: '强光可读 (Sun)' },
    { value: 'droplets', label: '防雾防潮 (Droplets)' },
    { value: 'sparkles', label: '高透光率 (Sparkles)' },
    { value: 'zap', label: '快速固化 (Zap)' },
  ],
  en: [
    { value: 'eye', label: 'Optical Clarity (Eye)' },
    { value: 'hand', label: 'Touch Response (Hand)' },
    { value: 'shield', label: 'Durability (Shield)' },
    { value: 'layers', label: 'Slim Stack (Layers)' },
    { value: 'sun', label: 'Sunlight Readability (Sun)' },
    { value: 'droplets', label: 'Anti-Fog Sealing (Droplets)' },
    { value: 'sparkles', label: 'High Transmittance (Sparkles)' },
    { value: 'zap', label: 'Fast UV Cure (Zap)' },
  ],
  ja: [
    { value: 'eye', label: '高視認性 (Eye)' },
    { value: 'hand', label: 'タッチ応答 (Hand)' },
    { value: 'shield', label: '耐久・保護 (Shield)' },
    { value: 'layers', label: '薄型積層 (Layers)' },
    { value: 'sun', label: '外光視認性 (Sun)' },
    { value: 'droplets', label: '防曇・防湿 (Droplets)' },
    { value: 'sparkles', label: '高透過率 (Sparkles)' },
    { value: 'zap', label: '高速硬化 (Zap)' },
  ],
};

export const SPECTRUM_COLOR_SWATCHES = [PALETTE.cyan, PALETTE.uvBright, '#34d399', '#f59e0b', PALETTE.teal];
