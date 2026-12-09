import type { Locale, LocalizedSiteStore, SiteData } from '../types/siteData';
import { migrateLegacyImageUrl } from '../data/imageCatalog';

export const STORAGE_KEY_V2 = 'fulllam_site_data_v2';
export const LEGACY_STORAGE_KEY_V1 = 'fulllam_site_data_v1';
export const STORAGE_KEY = STORAGE_KEY_V2;
export const SCHEMA_VERSION = 1;
export const STORE_VERSION = 2;

export interface SaveResult {
  ok: boolean;
  error?: string;
  errorCode?: 'quota' | 'unknown';
}

function isQuotaExceededError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const domErr = err as { name?: string; code?: number };
  return (
    domErr.name === 'QuotaExceededError' ||
    domErr.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    domErr.code === 22 ||
    domErr.code === 1014
  );
}

export function isValidLocale(value: unknown): value is Locale {
  return value === 'zh-CN' || value === 'en' || value === 'ja';
}

export function getInitialLocaleFromUrl(): Locale | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('lang');
    if (!raw) return null;
    const normalized = raw.trim().toLowerCase();
    if (normalized === 'zh' || normalized === 'zh-cn') return 'zh-CN';
    if (normalized === 'en') return 'en';
    if (normalized === 'ja') return 'ja';
    return null;
  } catch {
    return null;
  }
}

export function isValidSiteDataShape(candidate: unknown): candidate is SiteData {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Partial<SiteData>;
  const hasRequiredCore =
    obj.version === SCHEMA_VERSION &&
    Boolean(obj.brand) &&
    Boolean(obj.hero) &&
    Array.isArray(obj.benefits) &&
    Boolean(obj.comparison) &&
    Array.isArray(obj.applications) &&
    Boolean(obj.technologies?.oca) &&
    Boolean(obj.technologies?.ocr) &&
    Array.isArray(obj.comparisonTable) &&
    Array.isArray(obj.stats) &&
    Boolean(obj.spectrum) &&
    Array.isArray(obj.spectrum?.points) &&
    Boolean(obj.contact);

  if (!hasRequiredCore) return false;
  if (obj.products !== undefined && !Array.isArray(obj.products)) return false;
  if (obj.bondingConfigs !== undefined && !Array.isArray(obj.bondingConfigs)) return false;
  return true;
}

export function mergeSiteDataWithFallback(candidate: SiteData, fallback: SiteData): SiteData {
  return {
    ...fallback,
    ...candidate,
    version: SCHEMA_VERSION,
    hero: {
      ...candidate.hero,
      imageUrl: migrateLegacyImageUrl(candidate.hero.imageUrl),
    },
    applications: candidate.applications.map((item) => ({
      ...item,
      imageUrl: migrateLegacyImageUrl(item.imageUrl),
    })),
    technologies: {
      ...candidate.technologies,
      oca: {
        ...candidate.technologies.oca,
        imageUrl: migrateLegacyImageUrl(candidate.technologies.oca.imageUrl),
      },
      ocr: {
        ...candidate.technologies.ocr,
        imageUrl: migrateLegacyImageUrl(candidate.technologies.ocr.imageUrl),
      },
    },
    products: Array.isArray(candidate.products) ? candidate.products : fallback.products,
    bondingConfigs: Array.isArray(candidate.bondingConfigs)
      ? candidate.bondingConfigs
      : fallback.bondingConfigs,
  };
}

export function isValidLocalizedStoreShape(candidate: unknown): candidate is LocalizedSiteStore {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Partial<LocalizedSiteStore>;
  if (
    obj.version !== STORE_VERSION ||
    !isValidLocale(obj.activeLocale) ||
    !Array.isArray(obj.sharedSpectrumPoints) ||
    typeof obj.sharedSpectrumFileName !== 'string' ||
    !obj.locales ||
    typeof obj.locales !== 'object'
  ) {
    return false;
  }

  const locales = obj.locales as Partial<Record<Locale, unknown>>;
  return (
    isValidSiteDataShape(locales['zh-CN']) &&
    isValidSiteDataShape(locales['en']) &&
    isValidSiteDataShape(locales['ja'])
  );
}

export function mergeLocalizedStoreWithFallback(
  candidate: LocalizedSiteStore,
  fallbackStore: LocalizedSiteStore
): LocalizedSiteStore {
  return {
    version: STORE_VERSION,
    activeLocale: candidate.activeLocale,
    sharedSpectrumPoints: candidate.sharedSpectrumPoints,
    sharedSpectrumFileName: candidate.sharedSpectrumFileName,
    locales: {
      'zh-CN': mergeSiteDataWithFallback(
        candidate.locales['zh-CN'],
        fallbackStore.locales['zh-CN']
      ),
      en: mergeSiteDataWithFallback(candidate.locales.en, fallbackStore.locales.en),
      ja: mergeSiteDataWithFallback(candidate.locales.ja, fallbackStore.locales.ja),
    },
  };
}

export function loadLocalizedStore(fallbackStore: LocalizedSiteStore): LocalizedSiteStore {
  const urlLocale = getInitialLocaleFromUrl();

  if (typeof window === 'undefined' || !window.localStorage) {
    return urlLocale ? { ...fallbackStore, activeLocale: urlLocale } : fallbackStore;
  }

  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsedV2: unknown = JSON.parse(rawV2);
      if (isValidLocalizedStoreShape(parsedV2)) {
        const merged = mergeLocalizedStoreWithFallback(parsedV2, fallbackStore);
        return urlLocale ? { ...merged, activeLocale: urlLocale } : merged;
      }
    }

    const rawV1 = window.localStorage.getItem(LEGACY_STORAGE_KEY_V1);
    if (rawV1) {
      const parsedV1: unknown = JSON.parse(rawV1);
      if (isValidSiteDataShape(parsedV1)) {
        const migratedZh = mergeSiteDataWithFallback(parsedV1, fallbackStore.locales['zh-CN']);
        return {
          version: STORE_VERSION,
          activeLocale: urlLocale ?? 'zh-CN',
          sharedSpectrumPoints: parsedV1.spectrum.points,
          sharedSpectrumFileName: parsedV1.spectrum.sourceFileName,
          locales: {
            'zh-CN': migratedZh,
            en: fallbackStore.locales.en,
            ja: fallbackStore.locales.ja,
          },
        };
      }
    }
  } catch {
    return urlLocale ? { ...fallbackStore, activeLocale: urlLocale } : fallbackStore;
  }

  return urlLocale ? { ...fallbackStore, activeLocale: urlLocale } : fallbackStore;
}

export function saveLocalizedStore(store: LocalizedSiteStore): SaveResult {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { ok: true };
  }

  try {
    const serialized = JSON.stringify(store);
    window.localStorage.setItem(STORAGE_KEY_V2, serialized);
    return { ok: true };
  } catch (err) {
    if (isQuotaExceededError(err)) {
      return {
        ok: false,
        errorCode: 'quota',
        error: 'LocalStorage quota exceeded.',
      };
    }
    return {
      ok: false,
      errorCode: 'unknown',
      error: err instanceof Error ? err.message : 'Failed to save local storage.',
    };
  }
}

export function clearSiteData(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY_V2);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY_V1);
  } catch {
    // Ignore storage removal errors in restricted contexts
  }
}
