'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import QuickOrderForm from '@/components/sections/QuickOrderForm';
import { BUSINESS_INFO } from '@/lib/constants';
import { buildDirectEmergencyCallLink } from '@/lib/whatsapp';
import type { JenisLayanan } from '@/types';

export default function PesanClient() {
  const searchParams = useSearchParams();
  const rawService = searchParams.get('layanan');

  const validServices: JenisLayanan[] = [
    'gawat-darurat',
    'kontrol-kesehatan',
    'kedukaan',
    'standby-event',
  ];

  const initialService: JenisLayanan = validServices.includes(
    rawService as JenisLayanan
  )
    ? (rawService as JenisLayanan)
    : 'gawat-darurat';

  return (
    <div className="space-y-6">
      {/* Banner Telepon Cepat Jika Kondisi Sangat Kritis */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-white font-black">
            !
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-red-950">
              Kondisi Sangat Mendesak / Gawat Darurat Kritis?
            </h1>
            <p className="text-xs text-red-800">
              Jika pasien dalam henti napas atau tidak sadarkan diri, segera hubungi via telepon langsung.
            </p>
          </div>
        </div>
        <a
          href={buildDirectEmergencyCallLink()}
          className="w-full sm:w-auto shrink-0 rounded-lg bg-red-600 px-4 py-2.5 text-center text-xs sm:text-sm font-extrabold text-white shadow-xs hover:bg-red-700"
        >
          Telepon: {BUSINESS_INFO.phoneDisplay}
        </a>
      </div>

      {/* Formulir Pemesanan */}
      <QuickOrderForm
        initialService={initialService}
        title="Formulir Pemesanan Ambulans"
        subtitle="Cukup isi 3 data utama: jenis layanan, alamat jemput, dan tujuan."
      />
    </div>
  );
}
