import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'emergency' | 'whatsapp' | 'primary' | 'outline' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  asChild?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-lg select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98]';

  const sizeStyles = {
    sm: 'text-xs px-3 py-2 min-h-[36px] gap-1.5',
    md: 'text-sm px-4 py-2.5 min-h-[44px] gap-2',
    lg: 'text-base px-6 py-3.5 min-h-[50px] gap-2.5 shadow-sm',
    xl: 'text-lg px-7 py-4 min-h-[58px] gap-3 font-bold shadow-md',
  };

  const variantStyles = {
    emergency:
      'bg-red-600 hover:bg-red-700 text-white focus-visible:outline-red-600 shadow-red-600/20 shadow-md active:bg-red-800',
    whatsapp:
      'bg-emerald-600 hover:bg-emerald-700 text-white focus-visible:outline-emerald-600 shadow-emerald-600/20 shadow-md active:bg-emerald-800',
    primary:
      'bg-slate-900 hover:bg-slate-800 text-white focus-visible:outline-slate-900',
    outline:
      'border-2 border-slate-300 hover:border-slate-800 text-slate-800 bg-white hover:bg-slate-50 focus-visible:outline-slate-800',
    secondary:
      'bg-slate-100 hover:bg-slate-200 text-slate-900 focus-visible:outline-slate-400',
    ghost:
      'text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-slate-400',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
