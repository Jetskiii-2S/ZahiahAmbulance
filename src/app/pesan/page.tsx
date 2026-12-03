import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import PesanClient from './PesanClient';

export const metadata: Metadata = {
  title: 'Pesan Ambulans Cepat 24 Jam',
  description:
    'Formulir pemesanan ambulans darurat, kontrol pasien, kedukaan antar kota, dan standby event wilayah Jabodetabek.',
};

export default function PesanPage() {
  return (
    <div className="bg-neutral-50 py-8 sm:py-14 min-h-[85vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="flex justify-center p-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-red-600 border-t-transparent"></div>
            </div>
          }
        >
          <PesanClient />
        </Suspense>
      </div>
    </div>
  );
}
