import { useState, useRef, useEffect, type ChangeEvent } from 'react';
import { Copy, Download, RotateCcw, Sliders, Upload } from 'lucide-react';
import { SectionCard, Field, INPUT_CLASS } from '../DrawerPrimitives';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import type { SettingsTabProps } from './types';

export function SettingsTab({ locale, messages, data, drawerOpen, updateSection, resetCurrentLocale, resetAllLocales, exportJson, importJson, showToast }: SettingsTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const [jsonText, setJsonText] = useState('');

    const [jsonError, setJsonError] = useState<string | null>(null);

    const [confirmResetMode, setConfirmResetMode] = useState<null | 'current' | 'all'>(null);

    const jsonFileInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
      if (!drawerOpen) {
        setConfirmResetMode(null);
      }
    }, [drawerOpen]);

    // Switching the editing language used to reset this from the shell.
    useEffect(() => {
      setConfirmResetMode(null);
    }, [locale]);

    const handleDownloadJson = () => {
      const json = exportJson();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `fulllam-site-data-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
      showToast(messages.context.exportJsonToast);
    };

    const handleCopyJson = async () => {
      try {
        await navigator.clipboard.writeText(exportJson());
        showToast(drawerMsgs.copyJsonSuccess);
      } catch {
        showToast(extra.jsonCopyErrorToast);
      }
    };

    const handleImportJsonFile = async (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const result = importJson(text);
        if (!result.ok) {
          setJsonError(result.error ?? extra.jsonImportErrorFallback);
        } else {
          setJsonError(null);
          setJsonText('');
        }
      } catch {
        setJsonError(extra.jsonReadError);
      } finally {
        e.target.value = '';
      }
    };

    const handleApplyPastedJson = () => {
      if (!jsonText.trim()) {
        setJsonError(drawerMsgs.importJsonEmpty);
        return;
      }
      const result = importJson(jsonText);
      if (!result.ok) {
        setJsonError(result.error ?? extra.jsonImportErrorFallback);
      } else {
        setJsonError(null);
        setJsonText('');
      }
    };

  return (
    <>
              <SectionCard title={drawerMsgs.contactSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.contactSectionTagLabel}>
                    <input
                      type="text"
                      value={data.contact.sectionTag}
                      onChange={(e) =>
                        updateSection('contact', {
                          ...data.contact,
                          sectionTag: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.contactTitleLabel}>
                    <input
                      type="text"
                      value={data.contact.title}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, title: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <Field label={extra.contactDescLabel}>
                  <textarea
                    rows={2}
                    value={data.contact.description}
                    onChange={(e) =>
                      updateSection('contact', {
                        ...data.contact,
                        description: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={messages.contact.emailLabel}>
                    <input
                      type="text"
                      value={data.contact.email}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, email: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.contact.phoneLabel}>
                    <input
                      type="text"
                      value={data.contact.phone}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, phone: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={messages.contact.addressLabel}>
                    <input
                      type="text"
                      value={data.contact.address}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, address: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.contact.hoursLabel}>
                    <input
                      type="text"
                      value={data.contact.workingHours}
                      onChange={(e) =>
                        updateSection('contact', {
                          ...data.contact,
                          workingHours: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
              </SectionCard>

              <SectionCard title={drawerMsgs.dataBackupSectionTitle}>
                <p className="text-xs text-ink-muted">{extra.jsonExportDesc}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-xs font-semibold text-ink-on-dark transition-colors hover:bg-obsidian-elevated focus-visible:ring-2 focus-visible:ring-teal"
                  >
                    <Download className="h-3.5 w-3.5 text-cyan" />
                    <span>{drawerMsgs.downloadJsonBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-silica focus-visible:ring-2 focus-visible:ring-teal"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.copyJsonBtn}</span>
                  </button>
                </div>

                <div className="space-y-2.5 border-t border-rule-subtle pt-3">
                  <p className="text-xs text-ink-muted">{drawerMsgs.jsonImportHint}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jsonFileInputRef.current?.click()}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-teal/50 hover:text-teal focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{drawerMsgs.chooseJsonFileBtn}</span>
                    </button>
                    <input
                      ref={jsonFileInputRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportJsonFile}
                      className="hidden"
                    />
                  </div>
                  <Field label={extra.jsonPasteLabel}>
                    <textarea
                      rows={4}
                      spellCheck={false}
                      value={jsonText}
                      onChange={(e) => {
                        setJsonText(e.target.value);
                        if (jsonError) setJsonError(null);
                      }}
                      placeholder={drawerMsgs.pasteJsonPlaceholder}
                      className={`${INPUT_CLASS} font-mono text-xs`}
                    />
                  </Field>
                  {jsonError && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                      {jsonError}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleApplyPastedJson}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-ink-on-dark transition-colors hover:bg-obsidian-elevated focus-visible:ring-2 focus-visible:ring-teal"
                  >
                    <Sliders className="h-3.5 w-3.5 text-cyan" />
                    <span>{drawerMsgs.importJsonBtn}</span>
                  </button>
                </div>
              </SectionCard>

              <SectionCard title={extra.resetSectionTitle}>
                <p className="text-xs text-ink-muted">{extra.resetSectionDesc}</p>

                <div className="space-y-2.5">
                  {confirmResetMode !== 'current' ? (
                    <button
                      type="button"
                      onClick={() => setConfirmResetMode('current')}
                      className="btn-tactile inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 focus-visible:ring-2 focus-visible:ring-teal sm:w-auto"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{drawerMsgs.resetCurrentLocaleBtn}</span>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                      <span className="text-xs font-semibold text-amber-900">
                        {`${drawerMsgs.confirmReset} — ${extra.confirmCurrentResetMsg}`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            resetCurrentLocale();
                            setConfirmResetMode(null);
                          }}
                          className="btn-tactile rounded-md bg-amber-600 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-amber-700 focus-visible:ring-2 focus-visible:ring-teal"
                        >
                          {drawerMsgs.commonLabels.confirm}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResetMode(null)}
                          className="btn-tactile rounded-md border border-rule bg-white px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-silica focus-visible:ring-2 focus-visible:ring-teal"
                        >
                          {drawerMsgs.commonLabels.cancel}
                        </button>
                      </div>
                    </div>
                  )}

                  {confirmResetMode !== 'all' ? (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setConfirmResetMode('all')}
                        className="btn-tactile inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-teal sm:w-auto"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{drawerMsgs.resetAllLocalesBtn}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
                      <span className="text-xs font-semibold text-red-800">
                        {`${drawerMsgs.confirmReset} — ${extra.confirmAllResetMsg}`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            resetAllLocales();
                            setConfirmResetMode(null);
                          }}
                          className="btn-tactile rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-teal"
                        >
                          {drawerMsgs.commonLabels.confirm}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResetMode(null)}
                          className="btn-tactile rounded-md border border-rule bg-white px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-silica focus-visible:ring-2 focus-visible:ring-teal"
                        >
                          {drawerMsgs.commonLabels.cancel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </SectionCard>
    </>
  );
}
