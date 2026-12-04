'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import PhotoSlot from '@/components/PhotoSlot';
import { SERVICES } from '@/lib/constants';
import { PHOTO_REGISTRY } from '@/lib/photos';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export default function ServicesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplikasi item 4 kali agar looping terasa seamless dan tidak pernah mentok
  const repeatedServices = [...SERVICES, ...SERVICES, ...SERVICES, ...SERVICES];

  // Cek dan reset posisi scroll secara instan tanpa animasi (Infinite Loop Seamless)
  const normalizeScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const singleSetWidth = el.scrollWidth / 4;
    if (singleSetWidth <= 0) return;

    if (el.scrollLeft >= singleSetWidth * 2.5) {
      el.scrollLeft -= singleSetWidth;
    } else if (el.scrollLeft <= singleSetWidth * 0.5) {
      el.scrollLeft += singleSetWidth;
    }
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const singleSetWidth = el.scrollWidth / 4;
    if (singleSetWidth <= 0) return;

    // Reset hanya saat mendekati tepi luar agar tidak memutus animasi scrollBy
    if (el.scrollLeft >= singleSetWidth * 3) {
      el.scrollLeft -= singleSetWidth;
    } else if (el.scrollLeft <= 10) {
      el.scrollLeft += singleSetWidth;
    }
  }, []);

  // Geser manual / otomatis ke kiri / kanan tanpa lompatan
  const scrollByDirection = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    // Pastikan posisi berada di zona tengah sebelum memulai animasi geser halus
    normalizeScroll();

    const cardWidth = el.querySelector<HTMLElement>('.service-carousel-card')?.offsetWidth || 320;
    const scrollAmount = cardWidth + 24; // lebar kartu + gap

    el.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  }, [normalizeScroll]);

  // Posisi awal di tengah (set ke-2) saat pertama kali dimuat
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      const singleSetWidth = el.scrollWidth / 4;
      el.scrollLeft = singleSetWidth;
    }
  }, []);

  // Otomatis bergeser (Auto-play carousel) setiap 3 detik, pause jika hover/touch
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      scrollByDirection('right');
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused, scrollByDirection]);

  return (
    <section id="layanan" className="py-16 sm:py-20 bg-slate-50 border-b border-neutral-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header & Kontrol Navigasi Panah */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Layanan Kami
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Pilihan Layanan Ambulans Siaga
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Geser ke samping untuk melihat seluruh jenis layanan. Setiap armada dilengkapi peralatan medis terstandarisasi.
            </p>
          </div>

          {/* Tombol Geser Kiri / Kanan */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-slate-800 shadow-xs hover:bg-neutral-100 hover:border-slate-800 transition-colors cursor-pointer active:scale-95"
              aria-label="Geser ke layanan sebelumnya"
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
              aria-label="Geser ke layanan berikutnya"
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
          className="mt-8 flex gap-6 overflow-x-auto pb-6 pt-2 no-scrollbar select-none"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {repeatedServices.map((service, idx) => {
            const photoConfig = PHOTO_REGISTRY[service.photoKey] || {
              src: '',
              label: `Foto ${service.title}`,
              aspectRatio: '4:3',
            };

            const isKedukaan = service.id === 'kedukaan';
            const isDarurat = service.id === 'gawat-darurat';
            const displayIndex = (idx % SERVICES.length) + 1;

            return (
              <div
                key={`${service.id}-${idx}`}
                className={`service-carousel-card relative flex flex-col justify-between rounded-2xl border bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-all shrink-0 w-[285px] sm:w-[320px] md:w-[340px] lg:w-[325px] xl:w-[340px] ${
                  isDarurat
                    ? 'border-red-300 ring-1 ring-red-400/30'
                    : isKedukaan
                    ? 'border-slate-300 bg-slate-50/40'
                    : 'border-neutral-200'
                }`}
              >
                <div>
                  {/* Foto Layanan */}
                  <PhotoSlot
                    src={photoConfig.src}
                    alt={photoConfig.label}
                    aspectRatio="4:3"
                    label={photoConfig.label}
                    className="mb-4"
                  />

                  {/* Tag & Urutan */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold font-mono text-neutral-400">
                      0{displayIndex}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        service.isIntercityAllowed
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : 'bg-red-100 text-red-500 border border-red-200'
                      }`}
                    >
                      {service.isIntercityAllowed
                        ? 'Area Jabodetabek / Antar Kota'
                        : 'Area Jabodetabek'}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Keterangan Singkat Target */}
                  <div className="mt-3.5 rounded-lg bg-neutral-50 p-3 border border-neutral-200 text-[11px] text-neutral-600 space-y-1.5">
                    <div>
                      <strong className="block text-slate-900 font-bold">
                        Diperuntukkan:
                      </strong>
                      <p className="line-clamp-2">{service.targetUser}</p>
                    </div>
                  </div>
                </div>

                {/* Tombol Aksi */}
                <div className="mt-5 flex flex-col gap-2 pt-3 border-t border-neutral-100">
                  <Link
                    href={`/pesan?layanan=${service.id}`}
                    className={`w-full text-center py-2.5 px-3 rounded-lg font-bold text-xs sm:text-sm transition-colors ${
                      isDarurat
                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-xs'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    Pesan Layanan
                  </Link>
                  <a
                    href={buildWhatsAppLink({ jenis_layanan: service.id })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2 px-3 rounded-lg font-semibold text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                  >
                    Konsultasi WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Petunjuk Interaksi */}
        <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Otomatis berputar &amp; dapat digeser ke kiri/kanan
          </span>
          <Link
            href="/layanan"
            className="font-bold text-slate-900 hover:text-red-600 transition-colors flex items-center gap-1"
          >
            Lihat Rincian Seluruh Layanan &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
}
