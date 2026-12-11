import { AlertTriangle, Check, Database, Globe, Layers, Pencil, Settings, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { AnimatePresence, motion } from 'motion/react';
import { LOCALE_OPTIONS } from '../../i18n/uiMessages';
import { useSiteData } from '../../store/SiteDataContext';
import { HeroTab } from './tabs/HeroTab';
import { BenefitsTab } from './tabs/BenefitsTab';
import { ApplicationsTab } from './tabs/ApplicationsTab';
import { ProductsTab } from './tabs/ProductsTab';
import { TechnologyTab } from './tabs/TechnologyTab';
import { StatsTab } from './tabs/StatsTab';
import { SpectrumTab } from './tabs/SpectrumTab';
import { SettingsTab } from './tabs/SettingsTab';
import { DrawerTabId, DRAWER_TAB_IDS } from './drawerConstants';
import { DRAWER_EXTRA_TEXT } from './drawerText';

function resolveTabId(tab: string): DrawerTabId {
  if (DRAWER_TAB_IDS.includes(tab as DrawerTabId)) {
    return tab as DrawerTabId;
  }
  return 'hero';
}


export function DataStudioDrawer() {
  const {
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
    exportJson,
    importJson,
    saveStatus,
    saveError,
    showToast,
  } = useSiteData();

  const currentTab = resolveTabId(activeDrawerTab);
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];





























  return (
    <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
      <AnimatePresence>
        {drawerOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-obsidian/65 backdrop-blur-xs"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 36 }}
                className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-2xl flex-col overscroll-contain border-l border-rule bg-silica shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                {/* Header */}
                <div className="border-b border-hairline-on-dark bg-obsidian px-5 py-3.5 text-ink-on-dark">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/30 bg-obsidian-elevated text-cyan">
                        <Database className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Dialog.Title className="font-display text-base font-bold text-ink-on-dark">
                            {drawerMsgs.title}
                          </Dialog.Title>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                              saveStatus === 'saved'
                                ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                                : 'border-red-400/30 bg-red-500/15 text-red-300'
                            }`}
                          >
                            {saveStatus === 'saved' ? (
                              <>
                                <Check className="h-3 w-3" />
                                <span>{drawerMsgs.savedBadge}</span>
                              </>
                            ) : (
                              <>
                                <AlertTriangle className="h-3 w-3" />
                                <span>{saveError || drawerMsgs.unsavedBadge}</span>
                              </>
                            )}
                          </span>
                        </div>
                        <Dialog.Description className="text-xs text-ink-muted-on-dark">
                          {extra.drawerSubtitle}
                        </Dialog.Description>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditMode((prev) => !prev)}
                        className={`btn-tactile inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-cyan ${
                          editMode
                            ? 'bg-cyan text-obsidian hover:bg-[#33c4e1]'
                            : 'border border-white/[0.14] bg-obsidian-elevated text-ink-on-dark hover:bg-white/[0.08]'
                        }`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>{editMode ? drawerMsgs.editToggleOn : drawerMsgs.editToggleOff}</span>
                      </button>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          className="btn-tactile rounded-lg p-1.5 text-ink-muted-on-dark transition-colors hover:bg-white/[0.08] hover:text-ink-on-dark focus-visible:ring-2 focus-visible:ring-cyan"
                          aria-label={drawerMsgs.closeLabel}
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </Dialog.Close>
                    </div>
                  </div>

                  {/* Compact Language Switcher Bar */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline-on-dark bg-obsidian-elevated px-3 py-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-ink-muted-on-dark">
                      <Globe className="h-3.5 w-3.5 text-cyan" />
                      <span>{drawerMsgs.editingLocaleHint}:</span>
                    </div>
                    <div className="inline-flex items-center gap-1 rounded-md border border-hairline-on-dark bg-obsidian p-0.5">
                      {LOCALE_OPTIONS.map((opt) => {
                        const active = opt.code === locale;
                        return (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() => {
                              setLocale(opt.code);
                            }}
                            aria-pressed={active}
                            title={opt.nativeLabel}
                            className={`btn-tactile rounded px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-cyan ${
                              active
                                ? 'bg-ink-on-dark text-obsidian'
                                : 'text-ink-muted-on-dark hover:bg-white/[0.08] hover:text-ink-on-dark'
                            }`}
                          >
                            {opt.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Wrapped 8-Tab Navigation & Body */}
                <Tabs.Root
                  value={currentTab}
                  onValueChange={(value) => openDrawerAt(value)}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div className="border-b border-rule bg-silica px-4 py-2.5">
                    <Tabs.List
                      aria-label={drawerMsgs.title}
                      className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
                    >
                      {DRAWER_TAB_IDS.map((tabId) => (
                        <Tabs.Trigger
                          key={tabId}
                          value={tabId}
                          className="rounded-lg border border-transparent px-2.5 py-1.5 text-center text-xs font-semibold text-ink-muted transition-colors hover:border-rule hover:bg-white hover:text-ink focus-visible:ring-2 focus-visible:ring-teal data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-ink-on-dark"
                        >
                          {drawerMsgs.tabs[tabId]}
                        </Tabs.Trigger>
                      ))}
                    </Tabs.List>
                  </div>

                  {/* Body */}
                  <div className="flex-1 overflow-y-auto overscroll-contain p-5">
                    {/* HERO & BRAND TAB */}
                    <Tabs.Content value="hero" className="space-y-4">
                      <HeroTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} />
                    </Tabs.Content>

                    {/* BENEFITS TAB */}
                    <Tabs.Content value="benefits" className="space-y-4">
                      <BenefitsTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} />
                    </Tabs.Content>

                    {/* APPLICATIONS TAB */}
                    <Tabs.Content value="applications" className="space-y-4">
                      <ApplicationsTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} />
                    </Tabs.Content>

                    {/* PRODUCTS & BONDING CONFIGS TAB */}
                    <Tabs.Content value="products" className="space-y-4">
                      <ProductsTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} />
                    </Tabs.Content>

                    {/* TECHNOLOGY TAB */}
                    <Tabs.Content value="technology" className="space-y-4">
                      <TechnologyTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} />
                    </Tabs.Content>

                    {/* STATS TAB */}
                    <Tabs.Content value="stats" className="space-y-4">
                      <StatsTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} />
                    </Tabs.Content>

                    {/* SPECTRUM TAB */}
                    <Tabs.Content value="spectrum" className="space-y-4">
                      <SpectrumTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} />
                    </Tabs.Content>

                    {/* SETTINGS & CONTACT TAB */}
                    <Tabs.Content value="settings" className="space-y-4">
                      <SettingsTab data={data} messages={messages} locale={locale} updateSection={updateSection} updateData={updateData} showToast={showToast} drawerOpen={drawerOpen} resetCurrentLocale={resetCurrentLocale} resetAllLocales={resetAllLocales} exportJson={exportJson} importJson={importJson} />
                    </Tabs.Content>
                  </div>
                </Tabs.Root>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-rule bg-white px-5 py-3 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-teal" />
                    <span className="tabular-nums">
                      {extra.footerUpdatedLabel}: {new Date(data.updatedAt).toLocaleString(locale)}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => openDrawerAt('settings')}
                    className="btn-tactile inline-flex items-center gap-1 rounded font-medium text-ink transition-colors hover:text-teal focus-visible:ring-2 focus-visible:ring-teal"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>{extra.footerBackupLink}</span>
                  </button>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
