import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'highlight' | 'muted' | 'emergency';
}

export default function Card({
  children,
  variant = 'default',
  className = '',
  ...props
}: CardProps) {
  const variantStyles = {
    default: 'bg-white border-neutral-200 shadow-xs hover:border-neutral-300',
    highlight: 'bg-red-50/40 border-red-200 shadow-xs',
    muted: 'bg-slate-50 border-slate-200',
    emergency: 'bg-red-600 text-white border-red-700 shadow-md',
  };

  return (
    <div
      className={`rounded-xl border p-5 sm:p-6 transition-all duration-200 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
