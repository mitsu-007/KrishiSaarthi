import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  options: (SelectOption | string)[];
  error?: string;
  helperText?: string;
  placeholder?: string;
  containerClassName?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  helperText,
  placeholder = 'Select option...',
  containerClassName = '',
  id,
  className = '',
  disabled,
  value,
  onChange,
  name,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectId = id || `select-${Math.random().toString(36).substring(2, 9)}`;

  const normalizedOptions: SelectOption[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : placeholder;

  // Filter options if search term is entered
  const filteredOptions = normalizedOptions.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Focus search input when dropdown opens and there are many options
  useEffect(() => {
    if (isOpen && normalizedOptions.length > 5 && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, normalizedOptions.length]);

  const handleSelect = (optionValue: string, optionDisabled?: boolean) => {
    if (optionDisabled) return;

    setIsOpen(false);
    setSearchTerm('');

    if (onChange) {
      const syntheticEvent = {
        target: { value: optionValue, name: name || '', id: selectId },
        currentTarget: { value: optionValue, name: name || '', id: selectId },
      } as unknown as React.ChangeEvent<HTMLSelectElement>;
      onChange(syntheticEvent);
    }
  };

  return (
    <div ref={containerRef} className={`w-full flex flex-col gap-1.5 relative ${isOpen ? 'z-30' : 'z-10'} ${containerClassName}`}>
      {label && (
        <label htmlFor={selectId} className="text-sm font-semibold text-white/90">
          {label}
        </label>
      )}

      <div className="relative w-full">
        {/* Hidden native select for fallback/accessibility */}
        <select
          id={selectId}
          disabled={disabled}
          value={value}
          name={name}
          onChange={onChange}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          {...props}
        >
          {normalizedOptions.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Custom Dropdown Trigger Button */}
        <button
          type="button"
          id={`${selectId}-button`}
          disabled={disabled}
          onClick={() => {
            if (!disabled) setIsOpen((prev) => !prev);
          }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={`w-full appearance-none bg-[#0B1F18]/80 backdrop-blur-md text-sm rounded-xl border transition-all duration-200 ease-out py-3 pl-4 pr-10 text-left flex items-center justify-between cursor-pointer focus:outline-none focus:ring-2 ${
            disabled
              ? 'bg-white/5 text-white/40 border-white/10 cursor-not-allowed'
              : error
              ? 'border-rose-400/80 text-white focus:border-rose-400 focus:ring-rose-500/20'
              : 'border-white/20 text-white focus:border-emerald-400 focus:ring-emerald-500/20 shadow-xs hover:border-white/30'
          } ${className}`}
        >
          <span className={`truncate ${!selectedOption || selectedOption.value === '' ? 'text-white/50' : 'text-white font-medium'}`}>
            {displayLabel}
          </span>

          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/70 transition-transform duration-200">
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-emerald-400' : ''}`} />
          </div>
        </button>

        {/* Custom Glassmorphism Dropdown List */}
        {isOpen && !disabled && (
          <div
            id={`${selectId}-menu`}
            className="absolute left-0 right-0 top-full mt-1.5 bg-[#0A1A14]/95 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl z-30 max-h-56 flex flex-col overflow-hidden text-white"
            role="listbox"
          >
            {/* Search header if many options */}
            {normalizedOptions.length > 5 && (
              <div className="p-2 border-b border-white/10 bg-white/5 sticky top-0 z-10">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 text-white/50" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={`Search ${label || 'options'}...`}
                    className="w-full bg-white/10 text-xs text-white placeholder-white/40 pl-8 pr-3 py-1.5 rounded-lg border border-white/10 focus:outline-none focus:border-emerald-400"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            )}

            {/* Scrollable Options List */}
            <div className="overflow-y-auto max-h-48 py-1">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={opt.disabled}
                      onClick={() => handleSelect(opt.value, opt.disabled)}
                      className={`w-full text-left px-3.5 py-2.5 text-sm flex items-center justify-between transition-all duration-150 ${
                        opt.disabled
                          ? 'opacity-40 cursor-not-allowed text-white/40'
                          : isSelected
                          ? 'bg-emerald-500/20 text-emerald-300 font-semibold'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />}
                    </button>
                  );
                })
              ) : (
                <div className="px-3 py-3 text-center text-xs text-white/50">
                  No matching options found
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {error ? (
        <p className="text-xs text-rose-400 font-medium mt-0.5 flex items-center gap-1 animate-error">
          <span>⚠️</span>
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p className="text-xs text-white/60 mt-0.5 transition-opacity duration-200">{helperText}</p>
      ) : null}
    </div>
  );
};
