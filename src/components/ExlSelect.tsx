import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface ExlSelectOption {
  value: string;
  label: string;
}

interface ExlSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: ExlSelectOption[];
  ariaLabel?: string;
  size?: 'sm' | 'md';
  align?: 'left' | 'right';
  className?: string;
}

export const ExlSelect: React.FC<ExlSelectProps> = ({
  value,
  onChange,
  options,
  ariaLabel,
  size = 'sm',
  align = 'left',
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const paddingClasses = size === 'md' ? 'px-3.5 py-2.5 text-sm' : 'px-3.5 py-2 text-xs';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-3 rounded-[2px] border bg-[#FAF7F1] font-medium text-[#1A110B] transition-colors focus-visible:outline-2 focus-visible:outline-[#8B4A24] ${paddingClasses} ${
          open ? 'border-[#8B4A24] ring-1 ring-[#8B4A24]/30' : 'border-[#1A110B]/20 hover:border-[#8B4A24]'
        }`}
      >
        <span className="truncate">{selectedOption?.label ?? 'Select'}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#8B4A24] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          className={`absolute top-full z-50 mt-1 max-h-64 min-w-full w-max max-w-[min(340px,85vw)] overflow-y-auto rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] p-1 shadow-2xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-[2px] px-3 py-2 text-left text-xs transition-colors ${
                  isSelected
                    ? 'bg-[#1A110B] font-semibold text-[#FAF7F1]'
                    : 'text-[#1A110B] hover:bg-[#EFE7DA]'
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#E6C99B]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
