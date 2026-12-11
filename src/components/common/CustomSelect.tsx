import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectGroup {
  label?: string;
  options: SelectOption[];
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  groups: SelectGroup[];
  theme?: 'light' | 'dark';
  ariaLabel?: string;
  maxMenuHeightClass?: string;
}

/**
 * Custom accessible dropdown aligned strictly to its trigger width so long
 * equipment/service names never overflow across neighboring columns or headers.
 */
export const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  onChange,
  groups,
  theme = 'light',
  ariaLabel,
  maxMenuHeightClass = 'max-h-64',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const allOptions = groups.flatMap((g) => g.options);
  const selectedOption = allOptions.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : value;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const isDark = theme === 'dark';

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        className={`w-full rounded-lg px-3.5 py-2.5 text-base sm:text-sm font-medium flex items-center justify-between gap-2 text-left transition-all border focus:outline-none ${
          isDark
            ? `bg-charcoal-900 text-white ${
                isOpen
                  ? 'border-yellow ring-1 ring-yellow'
                  : 'border-charcoal-600 hover:border-charcoal-500'
              }`
            : `bg-charcoal-50 text-charcoal-800 ${
                isOpen
                  ? 'border-yellow ring-1 ring-yellow bg-white'
                  : 'border-charcoal-200 hover:border-charcoal-300'
              }`
        }`}
      >
        <span className="truncate flex-1">{displayLabel}</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            isOpen ? `rotate-180 ${isDark ? 'text-yellow' : 'text-yellow-600'}` : 'text-charcoal-400'
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute left-0 right-0 top-full mt-1.5 z-50 rounded-xl border shadow-2xl overflow-hidden animate-fade-in ${
            isDark
              ? 'bg-charcoal-900 border-charcoal-600'
              : 'bg-white border-charcoal-200'
          }`}
        >
          <div className={`${maxMenuHeightClass} overflow-y-auto no-scrollbar py-1.5 divide-y ${isDark ? 'divide-charcoal-800' : 'divide-charcoal-100'}`}>
            {groups.map((group, gIdx) => (
              <div key={group.label || gIdx} className="py-1 first:pt-0 last:pb-0">
                {group.label && (
                  <div
                    className={`px-3.5 py-1.5 text-[11px] font-heading font-black uppercase tracking-wider ${
                      isDark
                        ? 'bg-charcoal-800 text-yellow border-b border-charcoal-700'
                        : 'bg-charcoal-100 text-charcoal-700 border-b border-charcoal-200'
                    }`}
                  >
                    {group.label}
                  </div>
                )}

                <div className="py-0.5">
                  {group.options.map((opt) => {
                    const isSelected = opt.value === value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onChange(opt.value);
                          setIsOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                          isSelected
                            ? isDark
                              ? 'bg-yellow text-charcoal-900 font-bold'
                              : 'bg-yellow/20 text-charcoal-900 font-bold'
                            : isDark
                              ? 'text-charcoal-200 hover:bg-charcoal-800 hover:text-white'
                              : 'text-charcoal-700 hover:bg-charcoal-50 hover:text-charcoal-900'
                        }`}
                      >
                        <span className="leading-snug">{opt.label}</span>
                        {isSelected && (
                          <Check
                            className={`w-4 h-4 shrink-0 stroke-[2.5] ${
                              isDark ? 'text-charcoal-900' : 'text-yellow-600'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
