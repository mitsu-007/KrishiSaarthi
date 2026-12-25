import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  id,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-[#071510] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none select-none hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer';

  const sizeStyles = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5 font-bold'
  };

  const variantStyles = {
    primary: 'bg-[#0A9F6E] hover:bg-[#088b60] text-white shadow-md shadow-emerald-950/40 hover:shadow-lg hover:shadow-emerald-900/50 border border-emerald-400/20 active:translate-y-0 hover:-translate-y-0.5 transition-all duration-200 font-bold',
    secondary: 'bg-white/10 hover:bg-white/20 backdrop-blur-md text-emerald-400 hover:text-emerald-300 border border-white/20 hover:border-emerald-400/40 shadow-sm hover:-translate-y-0.5 transition-all duration-200 font-bold',
    outline: 'bg-white/10 hover:bg-white/20 backdrop-blur-md text-emerald-400 hover:text-emerald-300 border border-white/20 hover:border-emerald-400/40 shadow-sm hover:-translate-y-0.5 transition-all duration-200 font-bold',
    ghost: 'text-emerald-400 hover:text-emerald-300 hover:bg-white/10 backdrop-blur-xs bg-transparent hover:translate-y-0 active:scale-[0.99] font-semibold',
    danger: 'bg-rose-600/90 hover:bg-rose-600 text-white shadow-sm shadow-rose-950/40 border border-rose-400/30'
  };

  return (
    <button
      id={id || `btn-${Math.random().toString(36).substring(2, 9)}`}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
};



