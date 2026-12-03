import React from 'react';
import type { Metadata } from 'next';
import ArmadaSection from '@/components/sections/ArmadaSection';

export const metadata: Metadata = {
  title: 'Armada Ambulans & Perlengkapan Medis 24 Jam',
  description:
    'Spesifikasi kendaraan ambulans gawat darurat, mobil pasien kontrol, dan kendaraan kedukaan jenazah Zahiah Ambulance.',
};

export default function ArmadaPage() {
  return (
    <div className="py-6">
      <ArmadaSection />
    </div>
  );
}
