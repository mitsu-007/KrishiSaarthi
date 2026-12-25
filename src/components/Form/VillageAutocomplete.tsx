import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Search, X } from 'lucide-react';
import { searchVillages } from '../../data/villages';

interface VillageAutocompleteProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  state: string;
  district: string;
  error?: string;
  helperText?: string;
  id?: string;
}

export const VillageAutocomplete: React.FC<VillageAutocompleteProps> = ({
  label = 'Village (Optional)',
  placeholder = 'Enter village name (Optional)',
  value,
  onChange,
  state,
  district,
  error,
  helperText,
  id = 'input-village'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isStateSelected = Boolean(state && state.trim() && state.toLowerCase() !== 'not selected');
  const isDistrictSelected = Boolean(district && district.trim() && district.toLowerCase() !== 'not selected');
  const isDisabled = !isStateSelected || !isDistrictSelected;

  const { matches } = isStateSelected && isDistrictSelected && value.trim()
    ? searchVillages(state, district, value, 10)
    : { matches: [] };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    onChange(newVal);
    setHighlightedIndex(-1);
    if (newVal.trim().length >= 1) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const handleSelectVillage = (villageName: string) => {
    onChange(villageName);
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || matches.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev < matches.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : matches.length - 1));
    } else if (e.key === 'Enter' && highlightedIndex >= 0 && highlightedIndex < matches.length) {
      e.preventDefault();
      handleSelectVillage(matches[highlightedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const dynamicPlaceholder = !isStateSelected
    ? 'Select State first'
    : !isDistrictSelected
    ? 'Select District first'
    : placeholder;

  return (
    <div ref={containerRef} className="w-full flex flex-col gap-1.5 relative">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-white/90 flex items-center justify-between">
          <span>{label}</span>
          {!isDisabled && value && matches.length > 0 && (
            <span className="text-[11px] font-normal text-emerald-300">
              {matches.length} matching suggestion{matches.length > 1 ? 's' : ''}
            </span>
          )}
        </label>
      )}

      <div className="relative w-full">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
          <MapPin className="w-4 h-4" />
        </div>

        <input
          ref={inputRef}
          id={id}
          type="text"
          value={value}
          disabled={isDisabled}
          placeholder={dynamicPlaceholder}
          onChange={handleInputChange}
          onFocus={() => {
            if (!isDisabled && value.trim().length >= 1) {
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          className={`w-full text-white text-sm rounded-xl border transition-all duration-200 ease-out py-3 pl-10 pr-10 focus:outline-none focus:ring-2 placeholder:text-white/40 ${
            isDisabled
              ? 'bg-white/5 border-white/10 text-white/40 cursor-not-allowed'
              : error
              ? 'bg-white/10 border-rose-400/80 focus:border-rose-400 focus:ring-rose-500/20'
              : 'bg-white/10 border-white/20 focus:border-emerald-400 focus:ring-emerald-500/20 shadow-xs hover:border-white/30'
          }`}
        />

        {!isDisabled && value ? (
          <button
            type="button"
            id={`${id}-clear`}
            onClick={() => {
              onChange('');
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white hover:bg-white/10 p-1 rounded-lg transition-all duration-150 active:scale-95"
            title="Clear village"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Autocomplete suggestions popup - ONLY shown when matches.length > 0 */}
      {isOpen && !isDisabled && matches.length > 0 && (
        <div
          id={`${id}-suggestions`}
          className="absolute left-0 right-0 top-full mt-1.5 bg-[#0B1F18]/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto py-1.5 animate-dropdown text-white"
        >
          <div className="px-3 py-1 text-[11px] font-semibold text-emerald-300 uppercase tracking-wider bg-white/5 border-b border-white/10">
            Villages in {district}, {state}
          </div>
          {matches.map((villageName, index) => (
            <button
              key={`${villageName}-${index}`}
              type="button"
              id={`${id}-option-${index}`}
              onClick={() => handleSelectVillage(villageName)}
              onMouseEnter={() => setHighlightedIndex(index)}
              className={`w-full text-left px-3.5 py-2.5 text-sm flex items-center gap-2 transition-all duration-150 ${
                highlightedIndex === index
                  ? 'bg-emerald-500/20 text-emerald-300 font-medium translate-x-0.5'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{villageName}</span>
            </button>
          ))}
        </div>
      )}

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
