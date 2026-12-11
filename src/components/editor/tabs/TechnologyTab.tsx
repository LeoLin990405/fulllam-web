import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { SectionCard, Field, StringListEditor, ImagePickerField, INPUT_CLASS, ADD_ACTION_CLASS, DELETE_ICON_CLASS } from '../DrawerPrimitives';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import { makeId } from '../drawerHelpers';
import type { ComparisonRow, ProcessStep, TechDetail } from '../../../types/siteData';
import type { DrawerTabProps } from './types';

export function TechnologyTab({ locale, messages, data, updateData, updateSection, showToast }: DrawerTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const [techSubTab, setTechSubTab] = useState<'oca' | 'ocr'>('oca');

    const handleTechChange = (techKey: 'oca' | 'ocr', patch: Partial<TechDetail>) => {
      updateData((prev) => ({
        ...prev,
        technologies: {
          ...prev.technologies,
          [techKey]: {
            ...prev.technologies[techKey],
            ...patch,
          },
        },
      }));
    };

    const handleComparisonRowChange = (index: number, patch: Partial<ComparisonRow>) => {
      updateSection(
        'comparisonTable',
        data.comparisonTable.map((row, idx) => (idx === index ? { ...row, ...patch } : row))
      );
    };

    const activeTech = data.technologies[techSubTab];

  return (
    <>
              <SectionCard
                title={
                  techSubTab === 'oca'
                    ? drawerMsgs.technologyOcaTitle
                    : drawerMsgs.technologyOcrTitle
                }
                action={
                  <div className="inline-flex rounded-lg border border-rule bg-silica p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setTechSubTab('oca')}
                      className={`btn-tactile rounded-md px-3 py-1 transition-colors focus-visible:ring-2 focus-visible:ring-teal ${
                        techSubTab === 'oca'
                          ? 'bg-ink text-ink-on-dark'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      OCA
                    </button>
                    <button
                      type="button"
                      onClick={() => setTechSubTab('ocr')}
                      className={`btn-tactile rounded-md px-3 py-1 transition-colors focus-visible:ring-2 focus-visible:ring-teal ${
                        techSubTab === 'ocr'
                          ? 'bg-ink text-ink-on-dark'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      OCR
                    </button>
                  </div>
                }
              >
                <div className="grid gap-2 sm:grid-cols-2">
                  <Field label={extra.techShortNameLabel}>
                    <input
                      type="text"
                      value={activeTech.shortName}
                      onChange={(e) =>
                        handleTechChange(techSubTab, { shortName: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={drawerMsgs.commonLabels.badge}>
                    <input
                      type="text"
                      value={activeTech.badge}
                      onChange={(e) =>
                        handleTechChange(techSubTab, { badge: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <Field label={extra.techFullNameLabel}>
                  <input
                    type="text"
                    value={activeTech.fullName}
                    onChange={(e) =>
                      handleTechChange(techSubTab, { fullName: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>

                <Field label={drawerMsgs.commonLabels.description}>
                  <textarea
                    rows={3}
                    value={activeTech.description}
                    onChange={(e) =>
                      handleTechChange(techSubTab, { description: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>

                <ImagePickerField
                  imageUrl={activeTech.imageUrl}
                  imageAlt={activeTech.imageAlt}
                  messages={messages}
                  extra={extra}
                  onChange={(url, alt) =>
                    handleTechChange(techSubTab, { imageUrl: url, imageAlt: alt })
                  }
                  onToast={showToast}
                />

                <StringListEditor
                  label={messages.technology.featuresHeading}
                  items={activeTech.characteristics}
                  placeholder={messages.technology.defaultNewFeature}
                  addLabel={messages.technology.addFeatureBtn}
                  deleteAriaLabel={drawerMsgs.commonLabels.delete}
                  minItems={1}
                  onChange={(characteristics) =>
                    handleTechChange(techSubTab, { characteristics })
                  }
                />

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-ink">
                      {messages.technology.processHeading}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const nextSteps: ProcessStep[] = [
                          ...activeTech.processSteps,
                          {
                            step: activeTech.processSteps.length + 1,
                            title: extra.defaultStepTitle,
                            detail: extra.defaultStepDetail,
                          },
                        ];
                        handleTechChange(techSubTab, { processSteps: nextSteps });
                      }}
                      className={ADD_ACTION_CLASS}
                    >
                      <Plus className="h-3 w-3" />
                      <span>{drawerMsgs.commonLabels.add}</span>
                    </button>
                  </div>
                  <div className="space-y-2">
                    {activeTech.processSteps.map((step, idx) => (
                      <div
                        key={idx}
                        className="space-y-2 rounded-lg border border-rule bg-silica/70 p-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-5 items-center rounded border border-teal/25 bg-teal/10 px-2 font-mono text-[11px] font-bold text-teal">
                            Step {step.step}
                          </span>
                          {activeTech.processSteps.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const filtered = activeTech.processSteps
                                  .filter((_, i) => i !== idx)
                                  .map((item, sIdx) => ({ ...item, step: sIdx + 1 }));
                                handleTechChange(techSubTab, { processSteps: filtered });
                              }}
                              className={DELETE_ICON_CLASS}
                              aria-label={drawerMsgs.commonLabels.delete}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => {
                            const next = activeTech.processSteps.map((item, i) =>
                              i === idx ? { ...item, title: e.target.value } : item
                            );
                            handleTechChange(techSubTab, { processSteps: next });
                          }}
                          placeholder={extra.stepTitlePlaceholder}
                          className={INPUT_CLASS}
                        />
                        <input
                          type="text"
                          value={step.detail}
                          onChange={(e) => {
                            const next = activeTech.processSteps.map((item, i) =>
                              i === idx ? { ...item, detail: e.target.value } : item
                            );
                            handleTechChange(techSubTab, { processSteps: next });
                          }}
                          placeholder={extra.stepDetailPlaceholder}
                          className={INPUT_CLASS}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.comparisonTableTitle} (${data.comparisonTable.length})`}
                action={
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('comparisonTable', [
                        ...data.comparisonTable,
                        {
                          id: makeId('cmp'),
                          feature: messages.technology.defaultNewRowFeature,
                          oca: messages.technology.defaultNewRowOca,
                          ocr: messages.technology.defaultNewRowOcr,
                        },
                      ])
                    }
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addRowBtn}</span>
                  </button>
                }
              >
                <div className="space-y-2.5">
                  {data.comparisonTable.map((row, idx) => (
                    <div
                      key={row.id}
                      className="space-y-2 rounded-lg border border-rule bg-silica/65 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={row.feature}
                          onChange={(e) =>
                            handleComparisonRowChange(idx, { feature: e.target.value })
                          }
                          placeholder={messages.technology.colDimension}
                          className={`${INPUT_CLASS} font-semibold`}
                        />
                        {data.comparisonTable.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateSection(
                                'comparisonTable',
                                data.comparisonTable.filter((_, i) => i !== idx)
                              )
                            }
                            className="btn-tactile rounded p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-teal"
                            aria-label={drawerMsgs.commonLabels.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <Field label={messages.technology.colOca}>
                          <input
                            type="text"
                            value={row.oca}
                            onChange={(e) =>
                              handleComparisonRowChange(idx, { oca: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.technology.colOcr}>
                          <input
                            type="text"
                            value={row.ocr}
                            onChange={(e) =>
                              handleComparisonRowChange(idx, { ocr: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
    </>
  );
}
