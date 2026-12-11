import { Plus, Trash2 } from 'lucide-react';
import { SectionCard, Field, StringListEditor, INPUT_CLASS, ADD_ACTION_CLASS, DELETE_ICON_CLASS } from '../DrawerPrimitives';
import { BENEFIT_ICONS } from '../drawerConstants';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import { makeId } from '../drawerHelpers';
import type { BenefitItem } from '../../../types/siteData';
import type { DrawerTabProps } from './types';

export function BenefitsTab({ locale, messages, data, updateSection }: DrawerTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const benefitIcons = BENEFIT_ICONS[locale];

    const handleBenefitChange = (index: number, patch: Partial<BenefitItem>) => {
      updateSection(
        'benefits',
        data.benefits.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
      );
    };

    const handleAddBenefit = () => {
      updateSection('benefits', [
        ...data.benefits,
        {
          id: makeId('benefit'),
          icon: 'sparkles',
          title: messages.benefits.defaultNewTitle,
          metric: messages.benefits.defaultNewMetric,
          description: messages.benefits.defaultNewDesc,
        },
      ]);
    };

  return (
    <>
              <SectionCard
                title={`${drawerMsgs.benefitsSectionTitle} (${data.benefits.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddBenefit}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addBenefitBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.benefits.map((item, idx) => (
                    <div
                      key={item.id}
                      className="space-y-2.5 rounded-lg border border-rule bg-silica/65 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-ink">
                          {`${extra.benefitIndexPrefix}${idx + 1}`}
                        </span>
                        {data.benefits.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateSection(
                                'benefits',
                                data.benefits.filter((_, i) => i !== idx)
                              )
                            }
                            className={DELETE_ICON_CLASS}
                            aria-label={drawerMsgs.commonLabels.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={drawerMsgs.commonLabels.icon}>
                          <select
                            value={item.icon}
                            onChange={(e) =>
                              handleBenefitChange(idx, {
                                icon: e.target.value as BenefitItem['icon'],
                              })
                            }
                            className={INPUT_CLASS}
                          >
                            {benefitIcons.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label={drawerMsgs.commonLabels.title}>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) =>
                              handleBenefitChange(idx, { title: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={drawerMsgs.commonLabels.metric}>
                          <input
                            type="text"
                            value={item.metric}
                            onChange={(e) =>
                              handleBenefitChange(idx, { metric: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>
                      <Field label={drawerMsgs.commonLabels.description}>
                        <textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) =>
                            handleBenefitChange(idx, { description: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title={drawerMsgs.comparisonSectionTitle}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2.5 rounded-lg border border-rule bg-silica/70 p-3">
                    <Field label={extra.conventionalTitleLabel}>
                      <input
                        type="text"
                        value={data.comparison.conventional.title}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            conventional: {
                              ...data.comparison.conventional,
                              title: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <Field label={drawerMsgs.commonLabels.badge}>
                      <input
                        type="text"
                        value={data.comparison.conventional.badge}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            conventional: {
                              ...data.comparison.conventional,
                              badge: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <StringListEditor
                      label={extra.comparisonBulletsLabel}
                      items={data.comparison.conventional.points}
                      placeholder={extra.conventionalPlaceholder}
                      addLabel={drawerMsgs.commonLabels.add}
                      deleteAriaLabel={drawerMsgs.commonLabels.delete}
                      minItems={1}
                      onChange={(points) =>
                        updateSection('comparison', {
                          ...data.comparison,
                          conventional: { ...data.comparison.conventional, points },
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2.5 rounded-lg border border-teal/35 bg-teal/[0.05] p-3">
                    <Field label={extra.fullLaminationTitleLabel}>
                      <input
                        type="text"
                        value={data.comparison.fullLamination.title}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            fullLamination: {
                              ...data.comparison.fullLamination,
                              title: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <Field label={drawerMsgs.commonLabels.badge}>
                      <input
                        type="text"
                        value={data.comparison.fullLamination.badge}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            fullLamination: {
                              ...data.comparison.fullLamination,
                              badge: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <StringListEditor
                      label={extra.comparisonBulletsLabel}
                      items={data.comparison.fullLamination.points}
                      placeholder={extra.fullLamPlaceholder}
                      addLabel={drawerMsgs.commonLabels.add}
                      deleteAriaLabel={drawerMsgs.commonLabels.delete}
                      minItems={1}
                      onChange={(points) =>
                        updateSection('comparison', {
                          ...data.comparison,
                          fullLamination: { ...data.comparison.fullLamination, points },
                        })
                      }
                    />
                  </div>
                </div>
              </SectionCard>
    </>
  );
}
