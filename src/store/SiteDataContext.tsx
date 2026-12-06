import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Locale, LocalizedSiteStore, SiteData } from '../types/siteData';
import {
  createDefaultLocalizedStore,
  DEFAULT_SITE_DATA,
  DEFAULT_SITE_DATA_BY_LOCALE,
} from '../data/defaultSiteData';
import { LOCALE_OPTIONS, UI_MESSAGES, type UiMessages } from '../i18n/uiMessages';
import {
  clearSiteData,
  isValidLocalizedStoreShape,
  isValidSiteDataShape,
  loadLocalizedStore,
  mergeLocalizedStoreWithFallback,
  mergeSiteDataWithFallback,
  saveLocalizedStore,
} from '../utils/storage';

export type SaveStatus = 'saved' | 'error';

export interface SiteDataContextValue {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  messages: UiMessages;
  data: SiteData;
  editMode: boolean;
  setEditMode: (value: boolean | ((prev: boolean) => boolean)) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  activeDrawerTab: string;
  openDrawerAt: (tab: string) => void;
  updateData: (updater: (prev: SiteData) => SiteData) => void;
  updateSection: <K extends keyof SiteData>(key: K, value: SiteData[K]) => void;
  resetCurrentLocale: () => void;
  resetAllLocales: () => void;
  resetToDefault: () => void;
  exportJson: () => string;
  importJson: (jsonStr: string) => { ok: boolean; error?: string };
  saveStatus: SaveStatus;
  saveError: string | null;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

function withSharedSpectrum(
  localeData: SiteData,
  store: Pick<LocalizedSiteStore, 'sharedSpectrumPoints' | 'sharedSpectrumFileName'>
): SiteData {
  if (
    localeData.spectrum.points === store.sharedSpectrumPoints &&
    localeData.spectrum.sourceFileName === store.sharedSpectrumFileName
  ) {
    return localeData;
  }
  return {
    ...localeData,
    spectrum: {
      ...localeData.spectrum,
      points: store.sharedSpectrumPoints,
      sourceFileName: store.sharedSpectrumFileName,
    },
  };
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<LocalizedSiteStore>(() =>
    loadLocalizedStore(createDefaultLocalizedStore())
  );
  const [editMode, setEditMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeDrawerTab, setActiveDrawerTab] = useState('hero');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const locale = store.activeLocale;
  const messages = UI_MESSAGES[locale];

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const activeMessages = UI_MESSAGES[locale];
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.title = activeMessages.pageTitle;
    }
    if (typeof window !== 'undefined') {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.get('lang') !== locale) {
          url.searchParams.set('lang', locale);
          window.history.replaceState(null, '', url.toString());
        }
      } catch {
        // Ignore history errors in restricted browser contexts
      }
    }
  }, [locale]);

  const persistStore = useCallback(
    (nextStore: LocalizedSiteStore, toastLocale: Locale = nextStore.activeLocale) => {
      const result = saveLocalizedStore(nextStore);
      if (result.ok) {
        setSaveStatus('saved');
        setSaveError(null);
      } else {
        const errMsgs = UI_MESSAGES[toastLocale].context;
        const localizedError =
          result.errorCode === 'quota'
            ? errMsgs.saveQuotaToast
            : result.error ?? errMsgs.saveErrorFallback;
        setSaveStatus('error');
        setSaveError(localizedError);
        showToast(errMsgs.saveQuotaToast);
      }
    },
    [showToast]
  );

  const data = useMemo<SiteData>(
    () => withSharedSpectrum(store.locales[locale], store),
    [store, locale]
  );

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      setStore((prev) => {
        if (prev.activeLocale === nextLocale) return prev;
        const nextStore: LocalizedSiteStore = {
          ...prev,
          activeLocale: nextLocale,
        };
        persistStore(nextStore, nextLocale);
        return nextStore;
      });
      const option = LOCALE_OPTIONS.find((item) => item.code === nextLocale);
      const nextMessages = UI_MESSAGES[nextLocale];
      if (option) {
        showToast(
          nextMessages.context.localeSwitchedToastTemplate.replace('{label}', option.nativeLabel)
        );
      }
    },
    [persistStore, showToast]
  );

  const updateData = useCallback(
    (updater: (prev: SiteData) => SiteData) => {
      setStore((prevStore) => {
        const currentLocale = prevStore.activeLocale;
        const activeView = withSharedSpectrum(prevStore.locales[currentLocale], prevStore);
        const updated = updater(activeView);
        const nextSharedPoints = updated.spectrum.points;
        const nextSharedFileName = updated.spectrum.sourceFileName;
        const normalizedUpdated: SiteData = {
          ...updated,
          version: DEFAULT_SITE_DATA.version,
          updatedAt: new Date().toISOString(),
        };

        const nextStore: LocalizedSiteStore = {
          ...prevStore,
          sharedSpectrumPoints: nextSharedPoints,
          sharedSpectrumFileName: nextSharedFileName,
          locales: {
            ...prevStore.locales,
            [currentLocale]: normalizedUpdated,
          },
        };
        persistStore(nextStore, currentLocale);
        return nextStore;
      });
    },
    [persistStore]
  );

  const updateSection = useCallback(
    <K extends keyof SiteData>(key: K, value: SiteData[K]) => {
      updateData((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    [updateData]
  );

  const openDrawerAt = useCallback((tab: string) => {
    setActiveDrawerTab(tab);
    setDrawerOpen(true);
  }, []);

  const resetCurrentLocale = useCallback(() => {
    setStore((prevStore) => {
      const currentLocale = prevStore.activeLocale;
      const defaultLocaleData = DEFAULT_SITE_DATA_BY_LOCALE[currentLocale];
      const freshLocaleData: SiteData = {
        ...defaultLocaleData,
        updatedAt: new Date().toISOString(),
        spectrum: {
          ...defaultLocaleData.spectrum,
          points: prevStore.sharedSpectrumPoints,
          sourceFileName: prevStore.sharedSpectrumFileName,
        },
      };
      const nextStore: LocalizedSiteStore = {
        ...prevStore,
        locales: {
          ...prevStore.locales,
          [currentLocale]: freshLocaleData,
        },
      };
      persistStore(nextStore, currentLocale);
      return nextStore;
    });
    showToast(UI_MESSAGES[locale].context.resetCurrentLocaleToast);
  }, [locale, persistStore, showToast]);

  const resetAllLocales = useCallback(() => {
    clearSiteData();
    const freshStore = createDefaultLocalizedStore(locale);
    const now = new Date().toISOString();
    freshStore.locales['zh-CN'] = { ...freshStore.locales['zh-CN'], updatedAt: now };
    freshStore.locales.en = { ...freshStore.locales.en, updatedAt: now };
    freshStore.locales.ja = { ...freshStore.locales.ja, updatedAt: now };
    setStore(freshStore);
    persistStore(freshStore, locale);
    showToast(UI_MESSAGES[locale].context.resetAllLocalesToast);
  }, [locale, persistStore, showToast]);

  const resetToDefault = resetAllLocales;

  const exportJson = useCallback(() => {
    const syncedLocales: Record<Locale, SiteData> = {
      'zh-CN': withSharedSpectrum(store.locales['zh-CN'], store),
      en: withSharedSpectrum(store.locales.en, store),
      ja: withSharedSpectrum(store.locales.ja, store),
    };
    return JSON.stringify(
      {
        ...store,
        locales: syncedLocales,
      },
      null,
      2
    );
  }, [store]);

  const importJson = useCallback(
    (jsonStr: string): { ok: boolean; error?: string } => {
      const activeMsgs = UI_MESSAGES[locale].context;
      try {
        const parsed: unknown = JSON.parse(jsonStr);

        if (isValidLocalizedStoreShape(parsed)) {
          const merged = mergeLocalizedStoreWithFallback(
            parsed,
            createDefaultLocalizedStore(parsed.activeLocale)
          );
          setStore(merged);
          persistStore(merged, merged.activeLocale);
          showToast(UI_MESSAGES[merged.activeLocale].context.importSuccessToast);
          return { ok: true };
        }

        if (isValidSiteDataShape(parsed)) {
          const fallbackForLocale = DEFAULT_SITE_DATA_BY_LOCALE[locale];
          const mergedSite = mergeSiteDataWithFallback(parsed, fallbackForLocale);
          mergedSite.updatedAt = new Date().toISOString();
          setStore((prevStore) => {
            const nextStore: LocalizedSiteStore = {
              ...prevStore,
              sharedSpectrumPoints: mergedSite.spectrum.points,
              sharedSpectrumFileName: mergedSite.spectrum.sourceFileName,
              locales: {
                ...prevStore.locales,
                [prevStore.activeLocale]: mergedSite,
              },
            };
            persistStore(nextStore, prevStore.activeLocale);
            return nextStore;
          });
          showToast(activeMsgs.importSuccessToast);
          return { ok: true };
        }

        return {
          ok: false,
          error: activeMsgs.importInvalidJsonShape,
        };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : activeMsgs.importParseError,
        };
      }
    },
    [locale, persistStore, showToast]
  );

  const value = useMemo<SiteDataContextValue>(
    () => ({
      locale,
      setLocale,
      messages,
      data,
      editMode,
      setEditMode,
      drawerOpen,
      setDrawerOpen,
      activeDrawerTab,
      openDrawerAt,
      updateData,
      updateSection,
      resetCurrentLocale,
      resetAllLocales,
      resetToDefault,
      exportJson,
      importJson,
      saveStatus,
      saveError,
      toastMessage,
      showToast,
    }),
    [
      locale,
      setLocale,
      messages,
      data,
      editMode,
      drawerOpen,
      activeDrawerTab,
      openDrawerAt,
      updateData,
      updateSection,
      resetCurrentLocale,
      resetAllLocales,
      resetToDefault,
      exportJson,
      importJson,
      saveStatus,
      saveError,
      toastMessage,
      showToast,
    ]
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside <SiteDataProvider>');
  }
  return ctx;
}
