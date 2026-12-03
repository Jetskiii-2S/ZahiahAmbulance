import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PhotoSlot from '@/components/PhotoSlot';
import { SERVICES } from '@/lib/constants';
import { PHOTO_REGISTRY } from '@/lib/photos';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Layanan Ambulans 24 Jam Jabodetabek',
  description:
    'Empat layanan utama: Gawat Darurat, Kontrol Kesehatan / Antar-Jemput Pasien, Kedukaan Jenazah Antar Kota, dan Standby Event.',
};

export default function LayananPage() {
  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Layanan Kami
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Layanan Ambulans Zahiah
          </h1>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Kesiapsiagaan 24 jam dengan armada khusus dan kru berpengalaman untuk
            kondisi gawat darurat, perawatan rutin, maupun penghantaran keluarga
            tercinta.
          </p>
        </div>

        {/* List Detail 4 Layanan */}
        <div className="mt-12 space-y-12">
          {SERVICES.map((s, index) => {
            const photoConfig = PHOTO_REGISTRY[s.photoKey] || {
              src: '',
              label: s.title,
              aspectRatio: '4:3',
            };

            return (
              <div
                key={s.id}
                id={s.slug}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  
                  {/* Foto Layanan */}
                  <div className="lg:col-span-5">
                    <PhotoSlot
                      src={photoConfig.src}
                      alt={photoConfig.label}
                      aspectRatio="4:3"
                      label={photoConfig.label}
                      className="rounded-xl"
                    />
                  </div>

                  {/* Keterangan Layanan */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-xs font-bold text-neutral-600">
                        0{index + 1}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          s.isIntercityAllowed
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {s.isIntercityAllowed
                          ? 'Bisa Antar Kota / Luar Pulau'
                          : 'Area Layanan Jabodetabek'}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {s.title}
                    </h2>

                    <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                      {s.fullDesc}
                    </p>

                    <div className="rounded-xl bg-neutral-50 p-4 border border-neutral-200 space-y-2 text-xs sm:text-sm">
                      <div className="pt-2 border-t border-neutral-200">
                        <strong className="block text-slate-900 font-bold mb-0.5">
                          Cara Memesan:
                        </strong>
                        <p className="text-neutral-600">{s.orderGuide}</p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <Link
                        href={`/pesan?layanan=${s.id}`}
                        className="rounded-xl bg-red-600 px-6 py-3 text-center text-sm font-bold text-white hover:bg-red-700 shadow-sm transition-colors"
                      >
                        Pesan Layanan Kontrol Kesehatan
                      </Link>
                      <a
                        href={buildWhatsAppLink({ jenis_layanan: s.id })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-neutral-100 px-5 py-3 text-center text-sm font-semibold text-slate-800 hover:bg-neutral-200 transition-colors"
                      >
                        Konsultasi via WhatsApp
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
