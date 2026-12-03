'use client';

import React from 'react';
import dynamic from 'next/dynamic';

// Leaflet CSS harus dimuat
import 'leaflet/dist/leaflet.css';

interface MapProps {
  center?: [number, number];
  zoom?: number;
  interactive?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
  selectedPos?: [number, number] | null;
  className?: string;
}

// Komponen peta dimuat secara dinamis tanpa SSR karena ketergantungan pada window/DOM
const DynamicMap = dynamic(() => import('./MapClient'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full min-h-[300px] items-center justify-center rounded-lg border border-neutral-300 bg-neutral-100 p-6 text-center text-sm text-neutral-600">
      <div className="flex flex-col items-center gap-2">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-red-600 border-t-transparent"></div>
        <span>Memuat peta wilayah Jabodetabek...</span>
      </div>
    </div>
  ),
});

export default function Map(props: MapProps) {
  return <DynamicMap {...props} />;
}
