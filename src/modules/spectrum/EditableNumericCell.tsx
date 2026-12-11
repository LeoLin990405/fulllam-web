import { useEffect, useState } from 'react';

interface EditableNumericCellProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  ariaLabel: string;
  onCommit: (next: number) => void;
}

export function EditableNumericCell({
  value,
  min,
  max,
  step = 0.5,
  ariaLabel,
  onCommit,
}: EditableNumericCellProps) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const commit = () => {
    const parsed = Number(draft);
    if (!Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    let clamped = parsed;
    if (typeof min === 'number') clamped = Math.max(min, clamped);
    if (typeof max === 'number') clamped = Math.min(max, clamped);
    const rounded = Math.round(clamped * 100) / 100;
    setDraft(String(rounded));
    if (rounded !== value) {
      onCommit(rounded);
    }
  };

  return (
    <input
      type="number"
      step={step}
      min={min}
      max={max}
      aria-label={ariaLabel}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter') {
          e.currentTarget.blur();
        } else if (e.key === 'Escape') {
          setDraft(String(value));
          e.currentTarget.blur();
        }
      }}
      className="w-24 rounded-md border border-white/[0.14] bg-obsidian-elevated px-2 py-1 font-mono text-xs text-ink-on-dark tabular-nums transition-colors focus:border-cyan focus-visible:ring-2 focus-visible:ring-cyan"
    />
  );
}
