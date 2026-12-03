import React from 'react';
import Map from '@/components/Map';
import { AREA_RULES, BUSINESS_INFO } from '@/lib/constants';
import Link from 'next/link';

export default function AreaMapSection() {
  return (
    <section id="area" className="pt-24 pb-16 sm:pt-28 sm:pb-20 bg-slate-50 border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Jangkauan Operasional
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Wilayah Layanan & Lokasi Operasional
          </h2>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Pusat operasional kami siaga melayani seluruh wilayah Jabodetabek untuk
            respon cepat, dengan layanan khusus pengantaran jenazah ke seluruh
            Indonesia.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* SISI KIRI: Peta Interaktif Leaflet */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border-2 border-neutral-300 bg-white p-2 shadow-sm relative z-0">
              <Map
                center={[
                  BUSINESS_INFO.baseLocation.coordinates.lat,
                  BUSINESS_INFO.baseLocation.coordinates.lng,
                ]}
                zoom={10}
                interactive={false}
                className="h-[400px] w-full rounded-xl overflow-hidden"
              />
              <div className="mt-2 flex items-center justify-between px-3 py-1.5 text-[11px] text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded-full bg-red-600"></span>
                  Pusat Operasional Jabodetabek
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded-full border border-red-500 bg-red-100"></span>
                  Cakupan Layanan Jabodetabek
                </span>
              </div>
            </div>
          </div>

          {/* SISI KANAN: Daftar Wilayah & Aturan Area */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Box Area Utama Jabodetabek */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-600"></span>
                <h3 className="text-base font-bold text-slate-900">
                  Cakupan Wilayah Layanan Jabodetabek:
                </h3>
              </div>
              <p className="mt-1 text-xs text-neutral-500">
                Respon darurat, kontrol rutin, & standby event mencakup wilayah:
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {AREA_RULES.wilayahJabodetabek.map((wilayah) => (
                  <span
                    key={wilayah}
                    className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-slate-700 border border-neutral-200"
                  >
                    {wilayah}
                  </span>
                ))}
              </div>
            </div>

            {/* Box Keterangan Kedukaan Antar Kota */}
            <div className="rounded-2xl border-2 border-slate-300 bg-slate-900 text-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 text-red-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                Pengecualian Wilayah:
              </div>
              <h3 className="mt-1.5 text-lg font-bold text-white">
                Layanan Kedukaan Melayani Antar Kota
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Khusus pengantaran jenazah, armada kami siap menempuh perjalanan
                ke kota-kota di Jawa Barat, Jawa Tengah, Jawa Timur, hingga
                penyeberangan lintas pulau dengan koordinasi penuh.
              </p>
              <div className="mt-4 pt-3 border-t border-neutral-800">
                <Link
                  href="/pesan?layanan=kedukaan"
                  className="text-xs font-bold text-red-400 hover:text-red-300 inline-flex items-center gap-1"
                >
                  Pesan Layanan Kedukaan Antar Kota &rarr;
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
