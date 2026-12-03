import React from 'react';
import HeroSection from '@/components/sections/HeroSection';
import QuickOrderForm from '@/components/sections/QuickOrderForm';
import ServicesSection from '@/components/sections/ServicesSection';
import AreaMapSection from '@/components/sections/AreaMapSection';
import ArmadaSection from '@/components/sections/ArmadaSection';
import DokumentasiGallerySection from '@/components/sections/DokumentasiGallerySection';
import TestimoniSection from '@/components/sections/TestimoniSection';
import FaqSection from '@/components/sections/FaqSection';
import { BUSINESS_INFO } from '@/lib/constants';
import { buildDirectEmergencyCallLink, buildWhatsAppLink } from '@/lib/whatsapp';

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Utama dengan tombol aksi darurat langsung */}
      <HeroSection />

      {/* 2. Quick Order Section (Formulir & Panduan Dinamis) */}
      <section className="bg-white py-12 sm:py-16 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <QuickOrderForm
            title="Pesan Ambulans Sekarang"
            subtitle="Hanya 3 isian utama. Otomatis terhubung dengan WhatsApp & panggilan kru siaga."
          />
        </div>
      </section>

      {/* 3. Empat Layanan Utama */}
      <ServicesSection />

      {/* 4. Area Jangkauan & Peta Interaktif Leaflet */}
      <AreaMapSection />

      {/* 6. Galeri Armada & Fasilitas Medis */}
      <ArmadaSection />

      {/* 7. Dokumentasi Foto Layanan */}
      <DokumentasiGallerySection />

      {/* 8. Pertanyaan Umum (FAQ) */}
      <FaqSection />

      {/* 8. Contoh Testimoni (Berlabel Jelas) */}
      <TestimoniSection />
    </div>
  );
}
