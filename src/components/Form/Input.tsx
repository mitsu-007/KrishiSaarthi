import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftPrefix?: React.ReactNode;
  rightSuffix?: React.ReactNode;
  containerClassName?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftPrefix,
  rightSuffix,
  containerClassName = '',
  id,
  className = '',
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`w-full flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-white/90 flex items-center justify-between">
          <span>{label}</span>
        </label>
      )}

      <div className="relative flex items-center w-full">
        {leftPrefix && (
          <div className="absolute left-0 top-0 bottom-0 flex items-center justify-center px-3.5 bg-white/10 border-r border-white/20 rounded-l-xl text-white font-semibold text-sm select-none">
            {leftPrefix}
          </div>
        )}

        <input
          id={inputId}
          className={`w-full bg-white/10 backdrop-blur-md text-white text-sm rounded-xl border transition-all duration-200 ease-out py-3 px-4 focus:outline-none focus:ring-2 placeholder:text-white/40 hover:border-white/30 ${
            leftPrefix ? 'pl-16' : ''
          } ${rightSuffix ? 'pr-12' : ''} ${
            error
              ? 'border-rose-400/80 focus:border-rose-400 focus:ring-rose-500/20'
              : 'border-white/20 focus:border-emerald-400 focus:ring-emerald-500/20 shadow-xs'
          } ${className}`}
          {...props}
        />

        {rightSuffix && (
          <div className="absolute right-3 flex items-center pointer-events-none text-white/60 text-sm">
            {rightSuffix}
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
