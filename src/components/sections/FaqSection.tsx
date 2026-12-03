'use client';

import React, { useState } from 'react';
import { BUSINESS_INFO } from '@/lib/constants';

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      q: 'Berapa lama estimasi armada tiba di lokasi penjemputan?',
      a: 'Waktu kedatangan armada sangat bergantung pada jarak lokasi penjemputan dari pusat operasional kami di wilayah Jabodetabek serta kondisi lalu lintas jalan raya pada jam tersebut. Kami tidak memberikan janji waktu fiktif; namun begitu telepon atau WhatsApp Anda terkonfirmasi, unit ambulans siaga terdekat segera meluncur menuju titik koordinat Anda tanpa penundaan.',
    },
    {
      q: 'Bagaimana metode pembayaran layanan ambulans?',
      a: 'Pembayaran dapat dilakukan melalui transfer bank resmi (mobile banking) maupun tunai (cash) langsung kepada petugas operasional setelah rute dan layanan disepakati atau setelah pasien tiba di tujuan.',
    },
    {
      q: 'Apakah layanan kedukaan melayani pengantaran jenazah ke luar kota dan luar pulau?',
      a: 'Ya, layanan kedukaan kami melayani rute jarak jauh ke berbagai kota di Pulau Jawa, Sumatera, hingga Bali (dengan koordinasi rute kapal penyeberangan feri). Armada dilengkapi perlengkapan khusus jenazah dan ruang pendamping untuk keluarga.',
    },
    {
      q: 'Bagaimana ketentuan pemesanan ambulans Standby Event?',
      a: 'Layanan standby event dapat disewa berdasarkan sistem sesi layanan (4–6 jam) maupun harian penuh. Kami menyediakan unit ambulans medis terparkir di lokasi acara dengan tim medis siaga untuk penanganan pertama cedera olahraga, konser musik, maupun gathering instansi.',
    },
    {
      q: 'Apakah keluarga pasien boleh ikut mendampingi di dalam ambulans?',
      a: 'Tentu. Demi kenyamanan pasien dan keluarga, kabin ambulans kami menyediakan 1 hingga 2 tempat duduk khusus bagi anggota keluarga untuk mendampingi selama perjalanan menuju rumah sakit.',
    },
    {
      q: 'Apakah bisa memesan untuk jadwal kontrol rutin besok atau minggu depan?',
      a: 'Bisa. Untuk kontrol rutin, hemodialisa, atau rawat jalan, Anda sangat disarankan melakukan reservasi H-1 atau beberapa jam sebelumnya melalui form pemesanan atau WhatsApp agar armada dan jadwal kru dapat dipersiapkan optimal.',
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white border-b border-neutral-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Tanya Jawab
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600">
            Informasi penting seputar kesiapan operasional, waktu penjemputan, dan prosedur layanan.
          </p>
        </div>

        {/* Accordion FAQ */}
        <div className="mt-10 space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-5 text-left font-bold text-slate-900 hover:bg-neutral-50 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base pr-4">{faq.q}</span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-transform ${
                      isOpen ? 'rotate-180 bg-red-100 text-red-700' : ''
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-neutral-100 bg-neutral-50/70 p-5 text-sm text-neutral-700 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
