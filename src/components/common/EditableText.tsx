import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { Pencil } from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';

export interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'div';
  multiline?: boolean;
  className?: string;
  inputClassName?: string;
  placeholder?: string;
  allowEmpty?: boolean;
  ariaLabel?: string;
}

export function EditableText({
  value,
  onChange,
  as = 'span',
  multiline = false,
  className = '',
  inputClassName = '',
  placeholder,
  allowEmpty = false,
  ariaLabel,
}: EditableTextProps) {
  const { editMode, messages } = useSiteData();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const effectivePlaceholder = placeholder ?? messages.common.editablePlaceholder;

  useEffect(() => {
    if (!isEditing) {
      setDraft(value);
    }
  }, [value, isEditing]);

  useEffect(() => {
    if (!editMode && isEditing) {
      setIsEditing(false);
      setDraft(value);
    }
  }, [editMode, isEditing, value]);

  useEffect(() => {
    if (!isEditing) return;
    const el = multiline ? textareaRef.current : inputRef.current;
    if (el) {
      el.focus();
      const len = el.value.length;
      el.setSelectionRange(len, len);
    }
  }, [isEditing, multiline]);

  const commit = () => {
    setIsEditing(false);
    if (!allowEmpty && draft.trim() === '') {
      setDraft(value);
      return;
    }
    if (draft !== value) {
      onChange(draft);
    }
  };

  const cancel = () => {
    setIsEditing(false);
    setDraft(value);
  };

  const handleStartEdit = (e: MouseEvent) => {
    if (!editMode) return;
    e.preventDefault();
    e.stopPropagation();
    setDraft(value);
    setIsEditing(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) {
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      cancel();
      return;
    }
    if (e.key === 'Enter' && (!multiline || e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      e.stopPropagation();
      commit();
    }
  };

  const Tag = as;

  if (!editMode) {
    return <Tag className={className}>{value || effectivePlaceholder}</Tag>;
  }

  if (isEditing) {
    const baseInputStyles =
      'w-full rounded-md border border-[#0e7490] bg-white/95 px-2.5 py-1 text-[#0b0f17] shadow-sm focus-visible:ring-2 focus-visible:ring-[#00b4d8]';

    if (multiline) {
      return (
        <textarea
          ref={textareaRef}
          value={draft}
          rows={3}
          aria-label={ariaLabel ?? messages.common.editMultiAria}
          placeholder={effectivePlaceholder}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          onClick={(e) => e.stopPropagation()}
          className={`${baseInputStyles} min-h-[5rem] resize-y text-sm leading-relaxed ${inputClassName}`}
        />
      );
    }

    return (
      <input
        ref={inputRef}
        type="text"
        value={draft}
        aria-label={ariaLabel ?? messages.common.editableAria}
        placeholder={effectivePlaceholder}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={handleKeyDown}
        onClick={(e) => e.stopPropagation()}
        className={`${baseInputStyles} ${inputClassName}`}
      />
    );
  }

  return (
    <Tag
      onClick={handleStartEdit}
      title={messages.common.editableTitle}
      className={`group/editable relative inline-block cursor-text rounded px-1 -mx-1 outline-1 outline-dashed outline-[#0e7490]/60 transition-colors hover:bg-[#0e7490]/10 hover:outline-[#00b4d8] ${className}`}
    >
      {value || <span className="text-[#4a5260]/70 italic">{effectivePlaceholder}</span>}
      <Pencil
        className="ml-1.5 inline-block h-3 w-3 text-[#0e7490] opacity-70 transition-[opacity,color] group-hover/editable:text-[#00b4d8] group-hover/editable:opacity-100"
        aria-hidden="true"
      />
    </Tag>
  );
}
