import React from 'react';
import Image from 'next/image';

export interface PhotoSlotProps {
  src?: string | null;
  alt: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | '3:2' | '21:9';
  label: string;
  priority?: boolean;
  className?: string;
  photoKey?: string;
}

const ASPECT_RATIO_CLASSES: Record<NonNullable<PhotoSlotProps['aspectRatio']>, string> = {
  '16:9': 'aspect-[16/9]',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '3:2': 'aspect-[3/2]',
  '21:9': 'aspect-[21/9]',
};

export default function PhotoSlot({
  src,
  alt,
  aspectRatio = '16:9',
  label,
  priority = false,
  className = '',
}: PhotoSlotProps) {
  const aspectClass = ASPECT_RATIO_CLASSES[aspectRatio] || 'aspect-[16/9]';
  const hasValidImage = Boolean(src && src.trim().length > 0);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg border border-neutral-300 bg-neutral-100 ${aspectClass} ${className}`}
    >
      {hasValidImage ? (
        <Image
          src={src as string}
          alt={alt || label}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-opacity duration-300"
        />
      ) : (
        <div 
          className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center select-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, #d4d4d4 1px, transparent 1px)',
            backgroundSize: '16px 16px',
            backgroundColor: '#f5f5f5',
          }}
        >
          {/* Badge Rasio */}
          <span className="absolute top-3 right-3 rounded bg-neutral-200/90 px-2 py-0.5 text-[11px] font-mono font-medium text-neutral-600">
            {aspectRatio}
          </span>

          {/* Ikon Kamera Sederhana */}
          <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-600 shadow-xs">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
              />
            </svg>
          </div>

          {/* Label Dokumentasi Foto */}
          <div className="max-w-[85%]">
            <p className="text-xs font-semibold tracking-wide text-neutral-600 uppercase">
              Dokumentasi Foto
            </p>
            <p className="mt-1 text-xs text-neutral-600 line-clamp-2 font-medium">
              {label}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
