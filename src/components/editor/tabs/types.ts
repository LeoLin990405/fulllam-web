import type { UiMessages } from '../../../i18n/uiMessages';
import type { SiteDataContextValue } from '../../../store/SiteDataContext';
import type { Locale, SiteData } from '../../../types/siteData';

/** Shared slice of the site-data context every drawer tab receives. */
export interface DrawerTabProps {
  data: SiteData;
  messages: UiMessages;
  locale: Locale;
  updateSection: SiteDataContextValue['updateSection'];
  updateData: SiteDataContextValue['updateData'];
  showToast: SiteDataContextValue['showToast'];
}

/** Extra context values the settings tab needs. */
export interface SettingsTabProps extends DrawerTabProps {
  drawerOpen: boolean;
  resetCurrentLocale: SiteDataContextValue['resetCurrentLocale'];
  resetAllLocales: SiteDataContextValue['resetAllLocales'];
  exportJson: SiteDataContextValue['exportJson'];
  importJson: SiteDataContextValue['importJson'];
}
