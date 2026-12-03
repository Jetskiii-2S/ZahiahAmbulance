'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import PhotoSlot from '@/components/PhotoSlot';
import { PHOTO_REGISTRY } from '@/lib/photos';
import Link from 'next/link';

export default function ArmadaSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const armadaList = [
    {
      id: 'emergency',
      nama: 'Unit Ambulans VVIP',
      jenis: 'Toyota HiAce',
      status: 'Siaga 24 Jam',
      photoConfig: PHOTO_REGISTRY.armada_emergency_1,
      fasilitas: [
        'Stretcher Otomatis Standar Rumah Sakit',
        'Tabung Oksigen Utama & Regulator Flowmeter',
        'Alat Suction Elektrik & Manual',
        'AED / Defibrillator Portabel',
        'Emergency First Aid Kit & Collar Neck',
        'Lampu Rotator & Sirine Multi-Tone',
      ],
    },
    {
      id: 'pasien',
      nama: 'Unit Ambulans VIP',
      jenis: 'Daihatsu Gran Max',
      status: 'Siaga 24 Jam',
      photoConfig: PHOTO_REGISTRY.armada_pasien_1,
      fasilitas: [
        'Stretcher Pasien dengan Pengunci Aman',
        'Kursi Roda Lipat (Wheelchair) Tambahan',
        'Tabung Oksigen Portabel',
        'Kabin Higienis AC Ganda',
        'Tempat Duduk Pendamping Keluarga (2 Orang)',
        'Suspensi Lembut Nyaman untuk Pasien',
      ],
    },
    {
      id: 'kedukaan',
      nama: 'Unit Ambulance Jenazah',
      jenis: 'Toyota APV',
      status: 'Siaga 24 Jam',
      photoConfig: PHOTO_REGISTRY.armada_jenazah_1,
      fasilitas: [
        'Keranda Stainless Steel Standar',
        'Brankar Pengangkut Khusus Tertutup Rapi',
        'Penyekat Kabin Pengemudi & Jenazah',
        'Ruang Penumpang Keluarga (2-3 Orang)',
        'Perlengkapan Kebersihan & Desinfeksi Berkala',
        'Dokumen Jalan & Pengawalan Rute Luar Kota',
      ],
    },
  ];

  // Duplikasi item 4 kali agar looping terasa seamless dan tidak pernah mentok
  const repeatedArmada = [...armadaList, ...armadaList, ...armadaList, ...armadaList];

  // Cek dan reset posisi scroll jika mendekati ujung (Infinite Loop Seamless)
  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const singleSetWidth = el.scrollWidth / 4;

    if (el.scrollLeft >= singleSetWidth * 2.5) {
      el.scrollLeft -= singleSetWidth;
    } else if (el.scrollLeft <= 5) {
      el.scrollLeft += singleSetWidth;
    }
  }, []);

  // Geser manual ke kiri / kanan
  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    const cardWidth = el.querySelector<HTMLElement>('.armada-carousel-card')?.offsetWidth || 360;
    const scrollAmount = cardWidth + 24; // lebar kartu + gap

    el.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  // Posisi awal di tengah (set ke-2) saat pertama kali dimuat
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      const singleSetWidth = el.scrollWidth / 4;
      el.scrollLeft = singleSetWidth;
    }
  }, []);
  return (
    <section id="armada" className="py-16 sm:py-20 bg-white border-b border-neutral-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header Section & Kontrol Navigasi Panah */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Kesiapan Kendaraan
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Armada &amp; Fasilitas Perlengkapan Medis
            </h2>
            <p className="mt-3 text-base text-neutral-600 leading-relaxed">
              Seluruh kendaraan dirawat secara berkala, dibersihkan dengan standar
              sanitasi tinggi, dan dilengkapi perlengkapan medis sesuai fungsi
              operasionalnya.
            </p>
          </div>

          {/* Tombol Geser Kiri / Kanan */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-slate-800 shadow-xs hover:bg-neutral-100 hover:border-slate-800 transition-colors cursor-pointer active:scale-95"
              aria-label="Geser ke armada sebelumnya"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-slate-800 shadow-xs hover:bg-neutral-100 hover:border-slate-800 transition-colors cursor-pointer active:scale-95"
              aria-label="Geser ke armada berikutnya"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Baris Horizontal (Infinite Scroll ke Samping) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="mt-8 flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth no-scrollbar select-none"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {repeatedArmada.map((unit, idx) => (
            <div
              key={`${unit.id}-${idx}`}
              className="armada-carousel-card flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs hover:border-neutral-300 hover:shadow-md transition-all shrink-0 w-[290px] sm:w-[340px] md:w-[360px] lg:w-[380px]"
            >
              <div>
                {/* PhotoSlot dengan rasio dan label terstandarisasi */}
                <PhotoSlot
                  src={unit.photoConfig.src}
                  alt={unit.photoConfig.label}
                  aspectRatio="16:9"
                  label={unit.photoConfig.label}
                  className="mb-4"
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-neutral-500">
                    {unit.jenis}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 shrink-0">
                    {unit.status}
                  </span>
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                  {unit.nama}
                </h3>

                {/* Fasilitas */}
                <div className="mt-4 pt-3 border-t border-neutral-100">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Fasilitas Perlengkapan:
                  </span>
                  <ul className="space-y-1.5 text-xs text-neutral-600">
                    {unit.fasilitas.map((f, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-red-600 font-bold">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-neutral-100">
                <Link
                  href="/pesan"
                  className="block w-full rounded-lg bg-neutral-900 py-2.5 text-center text-xs font-bold text-white hover:bg-neutral-800 transition-colors"
                >
                  Pesan Unit Ini
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Petunjuk Interaksi */}
        <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Otomatis berputar &amp; dapat digeser ke kiri/kanan
          </span>
          <Link
            href="/armada"
            className="font-bold text-slate-900 hover:text-red-600 transition-colors flex items-center gap-1"
          >
            Lihat Rincian Seluruh Armada &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
}
