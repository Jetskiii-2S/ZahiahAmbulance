import React from 'react';
import type { Metadata } from 'next';
import Map from '@/components/Map';
import { BUSINESS_INFO } from '@/lib/constants';
import { buildWhatsAppLink, buildDirectEmergencyCallLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Kontak & Lokasi Kami | Ambulans Jabodetabek',
  description:
    'Nomor telepon siaga darurat, WhatsApp 24 jam, dan peta lokasi operasional Zahiah Ambulance Jabodetabek.',
};

export default function KontakPage() {
  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Hubungi Kami
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Kontak & Lokasi Kami
          </h1>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Tim penerima panggilan kami siaga 24 jam sehari, 7 hari seminggu. Segera
            hubungi kami saat membutuhkan bantuan darurat maupun jadwal reservasi.
          </p>
        </div>

        {/* 3 Kartu Kontak Utama */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {/* Telepon Darurat */}
          <div className="rounded-2xl border-2 border-red-300 bg-white p-6 shadow-xs">
            <span className="inline-block rounded-full bg-red-100 p-3 text-red-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path
                  fillRule="evenodd"
                  d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.251.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <h2 className="mt-4 text-base font-bold text-slate-900">
              Telepon Siaga Langsung
            </h2>
            <p className="mt-1 text-xs text-neutral-600">
              Paling direkomendasikan untuk kondisi sangat darurat.
            </p>
            <a
              href={buildDirectEmergencyCallLink()}
              className="mt-4 block rounded-xl bg-red-600 py-3 text-center text-sm font-extrabold text-white hover:bg-red-700 transition-colors"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          {/* WhatsApp 24 Jam */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
            <span className="inline-block rounded-full bg-emerald-100 p-3 text-emerald-600">
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.031 2C6.495 2 2 6.496 2 12.032c0 1.956.564 3.784 1.542 5.337L2 22l4.805-1.503c1.5.892 3.245 1.393 5.226 1.393 5.536 0 10.031-4.496 10.031-10.032C22.062 6.496 17.567 2 12.031 2Zm-.01 16.516c-1.637 0-3.155-.472-4.437-1.288l-.318-.202-3.178.995.999-3.085-.221-.334c-.9-1.356-1.423-2.981-1.423-4.57 0-4.673 3.801-8.474 8.474-8.474 4.673 0 8.474 3.801 8.474 8.474 0 4.673-3.801 8.484-8.37 8.484Zm4.629-6.353c-.254-.127-1.503-.742-1.736-.826-.233-.085-.402-.127-.571.127-.17.254-.656.826-.804.995-.149.17-.297.19-.55.064-.254-.127-1.071-.395-2.04-1.259-.754-.672-1.263-1.502-1.411-1.756-.148-.254-.016-.391.111-.518.114-.114.254-.297.381-.445.127-.148.17-.254.254-.423.085-.17.042-.318-.021-.445-.064-.127-.571-1.376-.783-1.884-.206-.495-.415-.428-.571-.436-.148-.008-.318-.01-.487-.01s-.444.064-.677.318c-.233.254-.889.868-.889 2.117 0 1.249.91 2.455 1.037 2.625.127.17 1.789 2.731 4.334 3.832.606.262 1.079.418 1.448.536.608.193 1.162.166 1.6.101.488-.073 1.503-.614 1.714-1.207.212-.593.212-1.101.148-1.207-.063-.106-.233-.17-.487-.297Z" />
              </svg>
            </span>
            <h2 className="mt-4 text-base font-bold text-slate-900">
              WhatsApp 24 Jam
            </h2>
            <p className="mt-1 text-xs text-neutral-600">
              Kirim titik lokasi GPS, share foto kondisi, dan konfirmasi rute.
            </p>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block rounded-xl bg-emerald-600 py-3 text-center text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
            >
              Kirim Pesan WhatsApp
            </a>
          </div>

          {/* Pusat Operasional */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
            <span className="inline-block rounded-full bg-slate-100 p-3 text-slate-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path
                  fillRule="evenodd"
                  d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <h2 className="mt-4 text-base font-bold text-slate-900">
              Pusat Operasional Jabodetabek
            </h2>
            <p className="mt-1 text-xs text-neutral-600">
              {BUSINESS_INFO.baseLocation.address}
            </p>
            <div className="mt-4 rounded-xl bg-neutral-100 py-3 text-center text-xs font-bold text-slate-800 border border-neutral-200">
              Siap Meluncur 24 Jam Nonstop
            </div>
          </div>
        </div>

        {/* Peta Lokasi */}
        <div className="relative z-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            Peta Lokasi & Wilayah Operasional
          </h2>
          <Map
            center={[
              BUSINESS_INFO.baseLocation.coordinates.lat,
              BUSINESS_INFO.baseLocation.coordinates.lng,
            ]}
            zoom={12}
            className="h-[420px] w-full rounded-xl overflow-hidden"
          />
        </div>

      </div>
    </div>
  );
}
