import { useState, useRef, useMemo, type ChangeEvent } from 'react';
import { FileSpreadsheet, Plus, RefreshCw, Upload } from 'lucide-react';
import { SectionCard, Field, INPUT_CLASS } from '../DrawerPrimitives';
import { SPECTRUM_COLOR_SWATCHES } from '../drawerConstants';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import { clampTransmittance } from '../drawerHelpers';
import { exportSpectrumToXlsx, fetchPublicSpectrum, parseSpectrumFile } from '../../../utils/excelParser';
import type { SpectrumPoint } from '../../../types/siteData';
import type { DrawerTabProps } from './types';

export function SpectrumTab({ locale, messages, data, updateData, updateSection, showToast }: DrawerTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const [spectrumBusy, setSpectrumBusy] = useState(false);

    const [newNm, setNewNm] = useState('');

    const [newTransmittance, setNewTransmittance] = useState('');

    const spectrumFileInputRef = useRef<HTMLInputElement | null>(null);

    const transitionPoints = useMemo(() => {
      return data.spectrum.points
        .filter((p) => p.nm >= 370 && p.nm <= 430)
        .sort((a, b) => a.nm - b.nm);
    }, [data.spectrum.points]);

    // --- Handlers ---

    const handleSpectrumImport = async (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      setSpectrumBusy(true);
      try {
        const points = await parseSpectrumFile(file);
        const minNm = Math.floor(points[0].nm);
        const maxNm = Math.ceil(points[points.length - 1].nm);
        updateData((prev) => ({
          ...prev,
          spectrum: {
            ...prev.spectrum,
            sourceFileName: file.name,
            minNm,
            maxNm,
            points,
          },
        }));
        showToast(
          messages.spectrum.toastImported
            .replace('{file}', file.name)
            .replace('{count}', String(points.length))
        );
      } catch (err) {
        showToast(err instanceof Error ? err.message : extra.spectrumImportErrorFallback);
      } finally {
        setSpectrumBusy(false);
        e.target.value = '';
      }
    };

    const handleReloadDefaultSpectrum = async () => {
      setSpectrumBusy(true);
      try {
        const points = await fetchPublicSpectrum(`${import.meta.env.BASE_URL}data/data1.xlsx`);
        updateData((prev) => ({
          ...prev,
          spectrum: {
            ...prev.spectrum,
            sourceFileName: 'data1.xlsx',
            minNm: 280,
            maxNm: 800,
            points,
          },
        }));
        showToast(messages.spectrum.toastReloaded);
      } catch (err) {
        showToast(err instanceof Error ? err.message : extra.spectrumReloadErrorFallback);
      } finally {
        setSpectrumBusy(false);
      }
    };

    const handleUpdateSpectrumPoint = (nm: number, nextTransmittance: number) => {
      const clamped = clampTransmittance(nextTransmittance);
      updateData((prev) => ({
        ...prev,
        spectrum: {
          ...prev.spectrum,
          points: prev.spectrum.points.map((p) =>
            p.nm === nm ? { ...p, transmittance: clamped } : p
          ),
        },
      }));
    };

    const handleAddOrUpdatePoint = () => {
      const nm = Number(newNm);
      const trans = Number(newTransmittance);
      if (!Number.isFinite(nm) || nm < 100 || nm > 2500) {
        showToast(extra.spectrumInvalidNmToast);
        return;
      }
      if (!Number.isFinite(trans)) {
        showToast(extra.spectrumInvalidTransToast);
        return;
      }
      const clamped = clampTransmittance(trans);
      updateData((prev) => {
        const exists = prev.spectrum.points.some((p) => p.nm === nm);
        const nextPoints: SpectrumPoint[] = exists
          ? prev.spectrum.points.map((p) => (p.nm === nm ? { nm, transmittance: clamped } : p))
          : [...prev.spectrum.points, { nm, transmittance: clamped }].sort((a, b) => a.nm - b.nm);
        return {
          ...prev,
          spectrum: {
            ...prev.spectrum,
            points: nextPoints,
          },
        };
      });
      setNewNm('');
      setNewTransmittance('');
      showToast(
        extra.spectrumUpdatedPointTemplate
          .replace('{nm}', String(nm))
          .replace('{val}', String(clamped))
      );
    };

  return (
    <>
              <SectionCard title={drawerMsgs.spectrumSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.spectrumSectionTagLabel}>
                    <input
                      type="text"
                      value={data.spectrum.sectionTag}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          sectionTag: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.spectrumSectionTitleLabel}>
                    <input
                      type="text"
                      value={data.spectrum.sectionTitle}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          sectionTitle: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <Field label={extra.spectrumSectionSubtitleLabel}>
                  <input
                    type="text"
                    value={data.spectrum.sectionSubtitle}
                    onChange={(e) =>
                      updateSection('spectrum', {
                        ...data.spectrum,
                        sectionSubtitle: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>

                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label={messages.spectrum.chartTitleLabel}>
                    <input
                      type="text"
                      value={data.spectrum.chartTitle}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          chartTitle: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.spectrum.materialLabel}>
                    <input
                      type="text"
                      value={data.spectrum.materialName}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          materialName: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.spectrum.thicknessLabel}>
                    <input
                      type="number"
                      min={1}
                      step={1}
                      value={data.spectrum.thicknessUm}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        updateSection('spectrum', {
                          ...data.spectrum,
                          thicknessUm: Number.isFinite(val) && val > 0 ? val : 25,
                        });
                      }}
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={messages.spectrum.minNmLabel}>
                    <input
                      type="number"
                      min={100}
                      max={data.spectrum.maxNm - 10}
                      value={data.spectrum.minNm}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (Number.isFinite(val)) {
                          updateSection('spectrum', { ...data.spectrum, minNm: val });
                        }
                      }}
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.spectrum.maxNmLabel}>
                    <input
                      type="number"
                      min={data.spectrum.minNm + 10}
                      max={2500}
                      value={data.spectrum.maxNm}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (Number.isFinite(val)) {
                          updateSection('spectrum', { ...data.spectrum, maxNm: val });
                        }
                      }}
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-ink">
                      {messages.spectrum.colorLabel}:
                    </span>
                    <input
                      type="color"
                      value={data.spectrum.lineColor}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          lineColor: e.target.value,
                        })
                      }
                      className="h-7 w-8 cursor-pointer rounded border border-rule bg-white p-0.5 focus-visible:ring-2 focus-visible:ring-teal"
                    />
                    <div className="flex items-center gap-1.5">
                      {SPECTRUM_COLOR_SWATCHES.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() =>
                            updateSection('spectrum', { ...data.spectrum, lineColor: color })
                          }
                          className={`btn-tactile h-5 w-5 rounded-full border transition-transform focus-visible:ring-2 focus-visible:ring-teal ${
                            data.spectrum.lineColor === color
                              ? 'scale-110 border-ink ring-2 ring-teal/35'
                              : 'border-white ring-1 ring-rule'
                          }`}
                          style={{ backgroundColor: color }}
                          aria-label={`${extra.colorOptionAriaPrefix} ${color}`}
                        />
                      ))}
                    </div>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink">
                    <input
                      type="checkbox"
                      checked={data.spectrum.showUvCutoffGuide}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          showUvCutoffGuide: e.target.checked,
                        })
                      }
                      className="h-4 w-4 rounded border-rule accent-teal focus-visible:ring-2 focus-visible:ring-teal"
                    />
                    <span>{messages.spectrum.uvGuideToggle}</span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule-subtle pt-3">
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {`${extra.spectrumSourceLabel}: ${data.spectrum.sourceFileName} (${data.spectrum.points.length} ${extra.spectrumPointsUnit})`}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={spectrumBusy}
                      onClick={() => spectrumFileInputRef.current?.click()}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-ink-on-dark transition-colors hover:bg-obsidian-elevated focus-visible:ring-2 focus-visible:ring-teal disabled:opacity-50"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{drawerMsgs.uploadSpectrumBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        exportSpectrumToXlsx(
                          data.spectrum.points,
                          `${data.spectrum.materialName || 'spectrum'}.xlsx`
                        );
                        showToast(messages.spectrum.toastExportedXlsx);
                      }}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-silica focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{drawerMsgs.exportSpectrumXlsxBtn}</span>
                    </button>
                    <button
                      type="button"
                      disabled={spectrumBusy}
                      onClick={handleReloadDefaultSpectrum}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-silica focus-visible:ring-2 focus-visible:ring-teal disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${spectrumBusy ? 'animate-spin' : ''}`}
                      />
                      <span>{drawerMsgs.reloadDefaultSpectrumBtn}</span>
                    </button>
                    <input
                      ref={spectrumFileInputRef}
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      onChange={handleSpectrumImport}
                      className="hidden"
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.uvTransitionPointsTitle} (${transitionPoints.length})`}
              >
                <div className="flex flex-wrap items-end gap-2 rounded-lg border border-rule bg-silica/70 p-2.5">
                  <div className="w-28">
                    <Field label={messages.spectrum.colNm}>
                      <input
                        type="number"
                        step="0.5"
                        value={newNm}
                        onChange={(e) => setNewNm(e.target.value)}
                        placeholder={messages.spectrum.addPointNmPlaceholder}
                        className={INPUT_CLASS}
                      />
                    </Field>
                  </div>
                  <div className="w-28">
                    <Field label={messages.spectrum.colTrans}>
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        max={100}
                        value={newTransmittance}
                        onChange={(e) => setNewTransmittance(e.target.value)}
                        placeholder={messages.spectrum.addPointTransPlaceholder}
                        className={INPUT_CLASS}
                      />
                    </Field>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddOrUpdatePoint}
                    className="btn-tactile inline-flex items-center gap-1 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-ink-on-dark transition-colors hover:bg-obsidian-elevated focus-visible:ring-2 focus-visible:ring-teal"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{messages.spectrum.addPointBtn}</span>
                  </button>
                </div>

                <div className="max-h-64 overflow-y-auto rounded-lg border border-rule">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 bg-silica text-ink-muted">
                      <tr>
                        <th className="px-3 py-2 font-semibold">{messages.spectrum.colNm}</th>
                        <th className="px-3 py-2 font-semibold">
                          {messages.spectrum.colTrans}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule-subtle bg-white">
                      {transitionPoints.map((pt) => (
                        <tr key={pt.nm} className="hover:bg-teal/[0.04]">
                          <td className="px-3 py-1.5 font-mono font-medium tabular-nums text-ink">
                            {pt.nm.toFixed(1)} nm
                          </td>
                          <td className="px-3 py-1">
                            <input
                              type="number"
                              step="0.1"
                              min={0}
                              max={100}
                              value={pt.transmittance}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                if (Number.isFinite(val)) {
                                  handleUpdateSpectrumPoint(pt.nm, val);
                                }
                              }}
                              className="w-28 rounded border border-rule bg-silica px-2 py-1 font-mono text-xs tabular-nums text-ink focus:border-teal focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                            />
                          </td>
                        </tr>
                      ))}
                      {transitionPoints.length === 0 && (
                        <tr>
                          <td colSpan={2} className="px-3 py-4 text-center text-ink-muted">
                            {extra.spectrumNoTransitionPoints}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
    </>
  );
}
