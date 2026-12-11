import { Plus, Trash2 } from 'lucide-react';
import { SectionCard, Field, INPUT_CLASS, ADD_ACTION_CLASS, DELETE_ICON_CLASS } from '../DrawerPrimitives';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import { makeId } from '../drawerHelpers';
import type { StatItem } from '../../../types/siteData';
import type { DrawerTabProps } from './types';

export function StatsTab({ locale, messages, data, updateSection }: DrawerTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const handleStatChange = (index: number, patch: Partial<StatItem>) => {
      updateSection(
        'stats',
        data.stats.map((stat, idx) => (idx === index ? { ...stat, ...patch } : stat))
      );
    };

  return (
    <>
            <SectionCard
              title={`${drawerMsgs.statsSectionTitle} (${data.stats.length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateSection('stats', [
                      ...data.stats,
                      {
                        id: makeId('stat'),
                        value: 99,
                        suffix: '%',
                        label: messages.stats.defaultNewLabel,
                        note: messages.stats.defaultNewNote,
                      },
                    ])
                  }
                  className={ADD_ACTION_CLASS}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{drawerMsgs.addStatBtn}</span>
                </button>
              }
            >
              <div className="space-y-3">
                {data.stats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="space-y-2.5 rounded-lg border border-rule bg-silica/65 p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-ink">
                        {`${extra.statIndexPrefix}${idx + 1}`}
                      </span>
                      {data.stats.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateSection(
                              'stats',
                              data.stats.filter((_, i) => i !== idx)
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
                      <Field label={drawerMsgs.commonLabels.value}>
                        <input
                          type="number"
                          step="any"
                          value={stat.value}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            handleStatChange(idx, {
                              value: Number.isFinite(val) ? val : 0,
                            });
                          }}
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={drawerMsgs.commonLabels.suffix}>
                        <input
                          type="text"
                          value={stat.suffix}
                          onChange={(e) =>
                            handleStatChange(idx, { suffix: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={drawerMsgs.commonLabels.label}>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) =>
                            handleStatChange(idx, { label: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                    <Field label={drawerMsgs.commonLabels.note}>
                      <input
                        type="text"
                        value={stat.note}
                        onChange={(e) =>
                          handleStatChange(idx, { note: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                  </div>
                ))}
              </div>
            </SectionCard>
    </>
  );
}
