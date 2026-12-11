import { Plus, Trash2 } from 'lucide-react';
import { SectionCard, Field, INPUT_CLASS, ADD_ACTION_CLASS, DELETE_ICON_CLASS } from '../DrawerPrimitives';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import { makeId } from '../drawerHelpers';
import type { BondingConfig, ProductGrade } from '../../../types/siteData';
import type { DrawerTabProps } from './types';

export function ProductsTab({ locale, messages, data, updateSection }: DrawerTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const handleBondingConfigChange = (index: number, patch: Partial<BondingConfig>) => {
      updateSection(
        'bondingConfigs',
        data.bondingConfigs.map((cfg, idx) => (idx === index ? { ...cfg, ...patch } : cfg))
      );
    };

    const handleAddBondingConfig = () => {
      const nextNumber = String(data.bondingConfigs.length + 1).padStart(2, '0');
      updateSection('bondingConfigs', [
        ...data.bondingConfigs,
        {
          id: makeId('cfg'),
          number: nextNumber,
          title: extra.defaultConfigTitle,
          subtitle: extra.defaultConfigSubtitle,
          description: extra.defaultConfigDesc,
          recommendedGrade: data.products[0]?.code ?? 'FL-OCA-25UV',
        },
      ]);
    };

    const handleDeleteBondingConfig = (index: number) => {
      updateSection(
        'bondingConfigs',
        data.bondingConfigs.filter((_, idx) => idx !== index)
      );
    };

    const handleProductChange = (index: number, patch: Partial<ProductGrade>) => {
      updateSection(
        'products',
        data.products.map((prod, idx) => (idx === index ? { ...prod, ...patch } : prod))
      );
    };

    const handleAddProduct = () => {
      updateSection('products', [
        ...data.products,
        {
          id: makeId('grade'),
          code: extra.defaultProductCode,
          name: messages.products.defaultNewGradeName,
          adhesiveType: 'OCA',
          chemistry: extra.defaultProductChemistry,
          thicknessUm: extra.defaultProductThickness,
          transmittance: extra.defaultProductTransmittance,
          uvCut: false,
          uvSpec: extra.defaultProductUvSpec,
          applications: extra.defaultProductApps,
          notes: extra.defaultProductNotes,
          linkedToSpectrum: false,
        },
      ]);
    };

    const handleDeleteProduct = (index: number) => {
      updateSection(
        'products',
        data.products.filter((_, idx) => idx !== index)
      );
    };

  return (
    <>
              <SectionCard
                title={`${drawerMsgs.bondingConfigsSectionTitle} (${data.bondingConfigs.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddBondingConfig}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addConfigBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.bondingConfigs.map((cfg, idx) => (
                    <div
                      key={cfg.id}
                      className="space-y-2.5 rounded-lg border border-rule bg-silica/65 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-ink">
                          {`${extra.configIndexPrefix}${idx + 1} · ${cfg.number}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteBondingConfig(idx)}
                          className={DELETE_ICON_CLASS}
                          aria-label={drawerMsgs.commonLabels.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={extra.configNumberLabel}>
                          <input
                            type="text"
                            value={cfg.number}
                            onChange={(e) =>
                              handleBondingConfigChange(idx, { number: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <Field label={messages.products.recommendedGradeLabel}>
                            <input
                              type="text"
                              value={cfg.recommendedGrade}
                              onChange={(e) =>
                                handleBondingConfigChange(idx, {
                                  recommendedGrade: e.target.value,
                                })
                              }
                              className={INPUT_CLASS}
                            />
                          </Field>
                        </div>
                      </div>

                      <Field label={drawerMsgs.commonLabels.title}>
                        <input
                          type="text"
                          value={cfg.title}
                          onChange={(e) =>
                            handleBondingConfigChange(idx, { title: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>

                      <Field label={drawerMsgs.commonLabels.subtitle}>
                        <input
                          type="text"
                          value={cfg.subtitle}
                          onChange={(e) =>
                            handleBondingConfigChange(idx, { subtitle: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>

                      <Field label={drawerMsgs.commonLabels.description}>
                        <textarea
                          rows={2}
                          value={cfg.description}
                          onChange={(e) =>
                            handleBondingConfigChange(idx, { description: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.productsSectionTitle} (${data.products.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddProduct}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addProductBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.products.map((prod, idx) => (
                    <div
                      key={prod.id}
                      className="space-y-2.5 rounded-xl border border-rule bg-silica/65 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-ink">
                          {`#${idx + 1} · ${prod.code || prod.name}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(idx)}
                          className={DELETE_ICON_CLASS}
                          aria-label={drawerMsgs.commonLabels.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={extra.productCodeLabel}>
                          <input
                            type="text"
                            value={prod.code}
                            onChange={(e) =>
                              handleProductChange(idx, { code: e.target.value })
                            }
                            className={`${INPUT_CLASS} font-mono`}
                          />
                        </Field>
                        <Field label={drawerMsgs.commonLabels.name}>
                          <input
                            type="text"
                            value={prod.name}
                            onChange={(e) =>
                              handleProductChange(idx, { name: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colType}>
                          <select
                            value={prod.adhesiveType}
                            onChange={(e) =>
                              handleProductChange(idx, {
                                adhesiveType: e.target.value as 'OCA' | 'OCR',
                              })
                            }
                            className={INPUT_CLASS}
                          >
                            <option value="OCA">OCA</option>
                            <option value="OCR">OCR</option>
                          </select>
                        </Field>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={extra.productChemistryLabel}>
                          <input
                            type="text"
                            value={prod.chemistry}
                            onChange={(e) =>
                              handleProductChange(idx, { chemistry: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colThickness}>
                          <input
                            type="text"
                            value={prod.thicknessUm}
                            onChange={(e) =>
                              handleProductChange(idx, { thicknessUm: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colTransmittance}>
                          <input
                            type="text"
                            value={prod.transmittance}
                            onChange={(e) =>
                              handleProductChange(idx, { transmittance: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <Field label={messages.products.colUvSpec}>
                          <input
                            type="text"
                            value={prod.uvSpec}
                            onChange={(e) =>
                              handleProductChange(idx, { uvSpec: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colApplications}>
                          <input
                            type="text"
                            value={prod.applications}
                            onChange={(e) =>
                              handleProductChange(idx, { applications: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>

                      <Field label={drawerMsgs.commonLabels.note}>
                        <textarea
                          rows={2}
                          value={prod.notes}
                          onChange={(e) =>
                            handleProductChange(idx, { notes: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>

                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink">
                          <input
                            type="checkbox"
                            checked={prod.uvCut}
                            onChange={(e) =>
                              handleProductChange(idx, { uvCut: e.target.checked })
                            }
                            className="h-4 w-4 rounded border-rule accent-teal focus-visible:ring-2 focus-visible:ring-teal"
                          />
                          <span>{extra.productUvCutLabel}</span>
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink">
                          <input
                            type="checkbox"
                            checked={Boolean(prod.linkedToSpectrum)}
                            onChange={(e) =>
                              handleProductChange(idx, {
                                linkedToSpectrum: e.target.checked,
                              })
                            }
                            className="h-4 w-4 rounded border-rule accent-teal focus-visible:ring-2 focus-visible:ring-teal"
                          />
                          <span>{extra.productLinkedToSpectrumLabel}</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
    </>
  );
}
