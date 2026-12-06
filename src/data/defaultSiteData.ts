import type { Locale, LocalizedSiteStore, SiteData } from '../types/siteData';
import { DEFAULT_SPECTRUM_POINTS } from './defaultSpectrum';
import { EN_SITE_DATA } from './locales/en';
import { JA_SITE_DATA } from './locales/ja';
import { ZH_CN_SITE_DATA } from './locales/zhCN';

export const DEFAULT_SITE_DATA_BY_LOCALE: Record<Locale, SiteData> = {
  'zh-CN': ZH_CN_SITE_DATA,
  en: EN_SITE_DATA,
  ja: JA_SITE_DATA,
};

export const DEFAULT_SITE_DATA: SiteData = DEFAULT_SITE_DATA_BY_LOCALE['zh-CN'];

export function createDefaultLocalizedStore(initialLocale: Locale = 'zh-CN'): LocalizedSiteStore {
  return {
    version: 2,
    activeLocale: initialLocale,
    sharedSpectrumPoints: DEFAULT_SPECTRUM_POINTS.map((p) => ({ ...p })),
    sharedSpectrumFileName: 'data1.xlsx',
    locales: {
      'zh-CN': {
        ...ZH_CN_SITE_DATA,
        spectrum: {
          ...ZH_CN_SITE_DATA.spectrum,
          points: DEFAULT_SPECTRUM_POINTS.map((p) => ({ ...p })),
        },
      },
      en: {
        ...EN_SITE_DATA,
        spectrum: {
          ...EN_SITE_DATA.spectrum,
          points: DEFAULT_SPECTRUM_POINTS.map((p) => ({ ...p })),
        },
      },
      ja: {
        ...JA_SITE_DATA,
        spectrum: {
          ...JA_SITE_DATA.spectrum,
          points: DEFAULT_SPECTRUM_POINTS.map((p) => ({ ...p })),
        },
      },
    },
  };
}
