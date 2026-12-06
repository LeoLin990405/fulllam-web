import type { ReactNode } from 'react';
import { EditableText } from './EditableText';

export type SectionSurface = 'silica' | 'crown' | 'obsidian';

export interface SectionShellProps {
  id?: string;
  indexLabel?: string;
  surface?: SectionSurface;
  tag?: string;
  title?: string;
  subtitle?: string;
  onTagChange?: (value: string) => void;
  onTitleChange?: (value: string) => void;
  onSubtitleChange?: (value: string) => void;
  headerAlign?: 'center' | 'left';
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

const SURFACE_CLASS_MAP: Record<SectionSurface, string> = {
  silica: 'bg-[#f4f5f2] text-[#0b0f17]',
  crown: 'bg-white text-[#0b0f17]',
  obsidian: 'bg-[#090c12] text-[#f4f6f9]',
};

export function SectionShell({
  id,
  indexLabel,
  surface,
  tag,
  title,
  subtitle,
  onTagChange,
  onTitleChange,
  onSubtitleChange,
  headerAlign = 'left',
  className = '',
  containerClassName = '',
  children,
}: SectionShellProps) {
  const hasHeader = Boolean(indexLabel || tag || title || subtitle);
  const isObsidian = surface === 'obsidian';
  const surfaceClass = surface ? SURFACE_CLASS_MAP[surface] : '';

  const ruleClass = isObsidian ? 'border-white/[0.09]' : 'border-[#dce0d9]';
  const dotClass = isObsidian ? 'bg-[#00b4d8]' : 'bg-[#0e7490]';
  const indexTextClass = isObsidian ? 'text-[#9ba4b5]' : 'text-[#4a5260]';
  const tagTextClass = isObsidian ? 'text-[#00b4d8]' : 'text-[#0e7490]';
  const titleTextClass = isObsidian ? 'text-[#f4f6f9]' : 'text-[#0b0f17]';
  const subtitleTextClass = isObsidian ? 'text-[#9ba4b5]' : 'text-[#4a5260]';

  const isCentered = headerAlign === 'center';

  return (
    <section id={id} className={`py-16 sm:py-22 ${surfaceClass} ${className}`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {hasHeader && (
          <header className={`mb-12 border-t pt-6 ${ruleClass}`}>
            {(indexLabel || tag) && (
              <div
                className={`mb-4 flex items-center gap-2.5 ${
                  isCentered ? 'justify-center' : 'justify-start'
                }`}
              >
                {indexLabel && (
                  <span
                    className={`font-mono text-xs font-medium tracking-wider tabular-nums ${indexTextClass}`}
                  >
                    {indexLabel}
                  </span>
                )}
                {indexLabel && tag && (
                  <span
                    aria-hidden="true"
                    className={`h-3 w-px ${isObsidian ? 'bg-white/15' : 'bg-[#dce0d9]'}`}
                  />
                )}
                {tag && (
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
                    />
                    {onTagChange ? (
                      <EditableText
                        as="span"
                        value={tag}
                        onChange={onTagChange}
                        className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${tagTextClass}`}
                      />
                    ) : (
                      <span
                        className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${tagTextClass}`}
                      >
                        {tag}
                      </span>
                    )}
                  </span>
                )}
              </div>
            )}

            {isCentered ? (
              <div className="mx-auto max-w-3xl text-center">
                {title &&
                  (onTitleChange ? (
                    <EditableText
                      as="h2"
                      value={title}
                      onChange={onTitleChange}
                      className={`font-display text-3xl font-bold leading-[1.08] tracking-[-0.028em] sm:text-4xl lg:text-[2.6rem] ${titleTextClass}`}
                    />
                  ) : (
                    <h2
                      className={`font-display text-3xl font-bold leading-[1.08] tracking-[-0.028em] sm:text-4xl lg:text-[2.6rem] ${titleTextClass}`}
                    >
                      {title}
                    </h2>
                  ))}

                {subtitle &&
                  (onSubtitleChange ? (
                    <EditableText
                      as="p"
                      multiline
                      value={subtitle}
                      onChange={onSubtitleChange}
                      className={`mx-auto mt-4 max-w-[54ch] text-base leading-relaxed sm:text-[1.0625rem] ${subtitleTextClass}`}
                    />
                  ) : (
                    <p
                      className={`mx-auto mt-4 max-w-[54ch] text-base leading-relaxed sm:text-[1.0625rem] ${subtitleTextClass}`}
                    >
                      {subtitle}
                    </p>
                  ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
                <div className="lg:col-span-7">
                  {title &&
                    (onTitleChange ? (
                      <EditableText
                        as="h2"
                        value={title}
                        onChange={onTitleChange}
                        className={`font-display text-3xl font-bold leading-[1.08] tracking-[-0.028em] sm:text-4xl lg:text-[2.6rem] ${titleTextClass}`}
                      />
                    ) : (
                      <h2
                        className={`font-display text-3xl font-bold leading-[1.08] tracking-[-0.028em] sm:text-4xl lg:text-[2.6rem] ${titleTextClass}`}
                      >
                        {title}
                      </h2>
                    ))}
                </div>

                {subtitle && (
                  <div className="lg:col-span-5">
                    {onSubtitleChange ? (
                      <EditableText
                        as="p"
                        multiline
                        value={subtitle}
                        onChange={onSubtitleChange}
                        className={`max-w-[54ch] text-sm leading-relaxed sm:text-base ${subtitleTextClass}`}
                      />
                    ) : (
                      <p
                        className={`max-w-[54ch] text-sm leading-relaxed sm:text-base ${subtitleTextClass}`}
                      >
                        {subtitle}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </header>
        )}

        {children}
      </div>
    </section>
  );
}
