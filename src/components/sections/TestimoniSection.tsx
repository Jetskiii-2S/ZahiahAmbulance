'use client';

import React, { useMemo } from 'react';
import LogoLoop, { LogoItem } from '@/components/LogoLoop';

export interface TestimoniItem {
  id: number | string;
  nama: string;
  wilayah: string;
  layanan: string;
  kutipan: string;
}

// Tambahkan objek testimoni baru di dalam array ini; kartu berborder baru akan otomatis ditambahkan ke animasi loop
const DAFTAR_TESTIMONI: TestimoniItem[] = [
  {
    id: 1,
    nama: 'Bpk. Hendra K.',
    wilayah: 'Cilandak, Jakarta Selatan',
    layanan: 'Kontrol Kesehatan Rutin',
    kutipan:
      'Sangat terbantu untuk mengantar ayah yang pasca stroke kontrol ke RS Fatmawati. Tim sangat sabar membantu tandu dari lantai 2 sampai masuk mobil dengan aman.',
  },
  {
    id: 2,
    nama: 'Ibu Ratna S.',
    wilayah: 'Kebayoran Baru, Jakarta Selatan',
    layanan: 'Gawat Darurat Medis',
    kutipan:
      'Respon cepat saat dini hari ibu saya mengalami sesak napas. Oksigen langsung terpasang di ambulans dan segera sampai di IGD. Terima kasih Zahiah Ambulance.',
  },
  {
    id: 3,
    nama: 'Keluarga Bpk. Wibowo',
    wilayah: 'Tebet ke Solo (Jawa Tengah)',
    layanan: 'Kedukaan Antar Kota',
    kutipan:
      'Pengantaran almarhum kakek ke pemakaman keluarga di Solo berjalan lancar, khidmat, dan tepat waktu. Sopir mengemudi dengan sangat hati-hati.',
  },
];

export default function TestimoniSection() {
  const testimoniLogoItems: LogoItem[] = useMemo(
    () =>
      DAFTAR_TESTIMONI.map((t) => ({
        title: t.nama,
        ariaLabel: `Testimoni dari ${t.nama}`,
        node: (
          <div className="relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs hover:shadow-md transition-shadow shrink-0 w-[290px] sm:w-[340px] md:w-[360px] h-full">
            <div>
              {/* Tanda kutip merah */}
              <div className="text-red-600 font-serif text-3xl leading-none">“</div>
              <p className="mt-2 text-sm text-neutral-700 italic leading-relaxed">
                {t.kutipan}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100">
              <span className="block text-sm font-bold text-slate-900">
                {t.nama}
              </span>
              <span className="block text-xs text-neutral-500 mt-0.5">
                {t.wilayah} •{' '}
                <strong className="text-red-600 font-semibold">{t.layanan}</strong>
              </span>
            </div>
          </div>
        ),
      })),
    []
  );

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-neutral-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Pengalaman Pelanggan
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kepercayaan Keluarga &amp; Pasien
          </h2>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Dedikasi kami adalah menghadirkan ketenangan, rasa aman, dan respon
            tepat di saat keluarga Anda paling membutuhkan.
          </p>
        </div>

        {/* Carousel Testimoni Bergulir Looping Otomatis */}
        <div className="mt-10 pb-2">
          <LogoLoop
            logos={testimoniLogoItems}
            speed={45}
            direction="left"
            gap={24}
            pauseOnHover={true}
            draggable={true}
            fadeOut={true}
            fadeOutWidth={0.04}
            ariaLabel="Testimoni Pelanggan Zahiah Ambulance"
          />
        </div>
      </div>
    </section>
  );
}
