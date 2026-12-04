'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

export type CheckAnimation = 'draw' | 'pop' | 'none';

interface SelectContextValue {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  value: string;
  onValueChange: (value: string, label: string) => void;
  selectedLabel: string;
  setSelectedLabel: (label: string) => void;
  checkAnimation: CheckAnimation;
  registerOption: (value: string, label: string) => void;
}

const SelectContext = createContext<SelectContextValue | null>(null);

function useSelectContext() {
  const ctx = useContext(SelectContext);
  if (!ctx) {
    throw new Error('Select subcomponents must be used inside <Select>');
  }
  return ctx;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  checkAnimation?: CheckAnimation;
  children: React.ReactNode;
}

export function Select({
  value: controlledValue,
  defaultValue = '',
  onValueChange,
  checkAnimation = 'draw',
  children,
}: SelectProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('');
  const optionsMapRef = useRef<Map<string, string>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : uncontrolledValue;

  const registerOption = (val: string, label: string) => {
    optionsMapRef.current.set(val, label);
    if (val === currentValue) {
      setSelectedLabel(label);
    }
  };

  useEffect(() => {
    const label = optionsMapRef.current.get(currentValue);
    if (label) {
      setSelectedLabel(label);
    }
  }, [currentValue]);

  const handleValueChange = (nextVal: string, label: string) => {
    if (!isControlled) {
      setUncontrolledValue(nextVal);
    }
    setSelectedLabel(label);
    onValueChange?.(nextVal);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <SelectContext.Provider
      value={{
        open,
        setOpen,
        value: currentValue,
        onValueChange: handleValueChange,
        selectedLabel,
        setSelectedLabel,
        checkAnimation,
        registerOption,
      }}
    >
      <div ref={containerRef} className="relative w-full">
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export interface SelectTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function SelectTrigger({ className = '', children, ...props }: SelectTriggerProps) {
  const { open, setOpen } = useSelectContext();

  return (
    <button
      type="button"
      role="combobox"
      aria-expanded={open}
      aria-haspopup="listbox"
      onClick={() => setOpen((prev) => !prev)}
      className={`flex w-full items-center justify-between gap-2 rounded-lg border bg-white px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold text-slate-900 transition-all cursor-pointer focus:outline-none ${
        open
          ? 'border-red-600 ring-2 ring-red-600/20'
          : 'border-neutral-300 hover:border-neutral-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/20'
      } ${className}`}
      {...props}
    >
      <span className="truncate flex-1">{children}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
          open ? 'rotate-180 text-red-600' : ''
        }`}
      >
        <path
          fillRule="evenodd"
          d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 0 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  );
}

export function SelectValue({ placeholder = 'Pilih...' }: { placeholder?: string }) {
  const { selectedLabel, value } = useSelectContext();
  return (
    <span className={selectedLabel || value ? 'text-slate-900' : 'text-neutral-400'}>
      {selectedLabel || value || placeholder}
    </span>
  );
}

export interface SelectContentProps {
  children: React.ReactNode;
  className?: string;
}

export function SelectContent({ children, className = '' }: SelectContentProps) {
  const { open } = useSelectContext();

  return (
    <div
      role="listbox"
      aria-hidden={!open}
      className={`absolute left-0 right-0 z-50 mt-1.5 origin-top rounded-xl border border-neutral-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5 transition-all duration-200 ease-out ${
        open
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none -translate-y-1.5 scale-95 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SelectGroup({ children }: { children: React.ReactNode }) {
  return <div className="space-y-0.5">{children}</div>;
}

export function SelectLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
      {children}
    </div>
  );
}

export interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function SelectItem({ value, children, className = '' }: SelectItemProps) {
  const { value: selectedValue, onValueChange, checkAnimation, registerOption } = useSelectContext();
  const isSelected = selectedValue === value;
  const labelText = typeof children === 'string' ? children : String(children);

  useEffect(() => {
    registerOption(value, labelText);
  }, [value, labelText, registerOption]);

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      onClick={() => onValueChange(value, labelText)}
      className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
        isSelected
          ? 'bg-red-50 font-bold text-red-700'
          : 'font-medium text-slate-700 hover:bg-neutral-100 hover:text-slate-900'
      } ${className}`}
    >
      <span className="truncate">{children}</span>
      <span className="flex h-4 w-4 shrink-0 items-center justify-center">
        {isSelected && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 text-red-600 ${
              checkAnimation === 'draw' ? 'animate-check-draw' : checkAnimation === 'pop' ? 'animate-bounce' : ''
            }`}
          >
            <path
              d="M5 13l4 4L19 7"
              style={
                checkAnimation === 'draw'
                  ? { strokeDasharray: 24, strokeDashoffset: 0 }
                  : undefined
              }
            />
          </svg>
        )}
      </span>
    </button>
  );
}
