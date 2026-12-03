import React from 'react';
import type { Metadata } from 'next';
import AreaMapSection from '@/components/sections/AreaMapSection';

export const metadata: Metadata = {
  title: 'Area Layanan Jabodetabek & Rute Antar Kota',
  description:
    'Cakupan operasional ambulans meliputi seluruh wilayah Jabodetabek dan layanan kedukaan lintas kota/provinsi.',
};

export default function AreaPage() {
  return (
    <div className="py-6">
      <AreaMapSection />
    </div>
  );
}
