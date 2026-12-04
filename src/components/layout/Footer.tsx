'use client';

import React from 'react';
import Link from 'next/link';
import { BUSINESS_INFO, SERVICES } from '@/lib/constants';
import { buildWhatsAppLink, buildDirectEmergencyCallLink } from '@/lib/whatsapp';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-900 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Kolom 1: Profil Usaha */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white font-extrabold">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5v5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-5H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h5V3Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-xl font-extrabold text-white">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              Layanan transportasi ambulans siaga 24 jam wilayah Jabodetabek
              dan pengantaran jenazah lintas kota/provinsi. Respon cepat, aman,
              dan terpercaya.
            </p>
            <div className="inline-flex items-center gap-2 rounded-md bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-red-400 border border-neutral-700">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
              Layanan Aktif 24 Jam Nonstop
            </div>
          </div>

          {/* Kolom 2: Layanan Kami */}
          <div>
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              Layanan Ambulans
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/layanan#${s.slug}`}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Lokasi & Kontak */}
          <div>
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              Lokasi & Kontak
            </h2>
            <div className="mt-4 space-y-3 text-sm text-neutral-400">
              <p>
                <strong className="block text-white">Pusat Operasional:</strong>
                {BUSINESS_INFO.baseLocation.address}
              </p>
              <p>
                <strong className="block text-white">Telepon Langsung:</strong>
                <a
                  href={buildDirectEmergencyCallLink()}
                  className="text-white hover:text-red-400 font-mono font-bold"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <strong className="block text-white">WhatsApp 24 Jam:</strong>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  +62 896-3174-6622
                </a>
              </p>
            </div>
          </div>

          {/* Kolom 4: Aksi Cepat & Navigasi */}
          <div>
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              Bantuan Mendesak
            </h2>
            <div className="mt-4 space-y-2.5">
              <a
                href={buildDirectEmergencyCallLink()}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-center text-sm font-bold text-white hover:bg-red-700 transition-colors"
              >
                Hubungi Siaga Darurat
              </a>
              <Link
                href="/pesan"
                className="flex w-full items-center justify-center rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2.5 text-center text-sm font-semibold text-neutral-200 hover:bg-neutral-700 hover:text-white transition-colors"
              >
                Formulir Pemesanan Online
              </Link>
            </div>
            <p className="mt-4 text-xs text-neutral-500">
              Untuk kondisi kritis atau henti napas, prioritaskan panggilan
              telepon langsung agar armada meluncur segera.
            </p>
          </div>
        </div>

        {/* Garis batas bawah */}
        <div className="mt-12 border-t border-neutral-800 pt-6 text-xs text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
            <p>
              &copy; 2026 {BUSINESS_INFO.name}. Hak Cipta Dilindungi.
            </p>
            <span className="hidden sm:inline text-neutral-700">•</span>
            <p className="text-neutral-400">
              Website dibuat oleh <span className="font-light text-white">Zaki Maulana</span>
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/tentang" className="hover:text-neutral-400">
              Tentang Kami
            </Link>
            <Link href="/area" className="hover:text-neutral-400">
              Wilayah Cakupan
            </Link>
            <Link href="/admin" className="hover:text-neutral-400">
              Akses Pengelola
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
