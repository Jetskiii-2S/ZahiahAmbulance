import React from 'react';
import type { Metadata } from 'next';
import PhotoSlot from '@/components/PhotoSlot';
import { PHOTO_REGISTRY } from '@/lib/photos';
import { BUSINESS_INFO } from '@/lib/constants';
import { buildWhatsAppLink, buildDirectEmergencyCallLink } from '@/lib/whatsapp';
import FaqSection from '@/components/sections/FaqSection';

export const metadata: Metadata = {
  title: 'Tentang Zahiah Ambulance Jabodetabek',
  description:
    'Profil dedikasi layanan ambulans 24 jam di Jabodetabek. Respon cepat, aman, dan beretika.',
};

export default function TentangPage() {
  const timPhoto = PHOTO_REGISTRY.tim_operasional;

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header & Nilai Pelayanan (CSS Float Layout agar teks mengalir di bawah foto) */}
        <div className="flow-root">
          {/* Sisi Kanan Atas: PhotoSlot Tim Operasional (Float Right di Desktop, Vertikal di Mobile) */}
          <div className="mb-8 lg:float-right lg:w-[41%] lg:ml-8 lg:mb-6">
            <div className="rounded-2xl border-2 border-neutral-300 p-2.5 bg-neutral-100 shadow-sm">
              <PhotoSlot
                src={timPhoto.src}
                alt={timPhoto.label}
                aspectRatio="16:9"
                label={timPhoto.label}
                priority={true}
                className="rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Profil Usaha
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Kesiapsiagaan Nyata untuk Setiap Detik yang Berharga
            </h1>
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
              <strong>{BUSINESS_INFO.name}</strong> hadir sebagai layanan 
              koordinasi transportasi medis dan penghantaran jenazah yang menghubungkan masyarakat dengan
              jaringan organisasi ambulans mitra di wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi (Jabodetabek).
            </p>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Kami percaya bahwa akses terhadap layanan ambulans tidak seharusnya dibatasi oleh jarak maupun keterbatasan satu organisasi. 
              Melalui kolaborasi dengan berbagai organisasi ambulans lokal, Zahiah Ambulance berupaya memperluas jangkauan 
              pelayanan agar masyarakat dapat memperoleh bantuan dari armada yang paling dekat dan memungkinkan untuk menjangkau lokasi penjemputan.
            </p>
            <p className='mt-6 text-sm sm:text-base text-neutral-600 leading-relaxed'>
                Setiap permintaan layanan akan dikoordinasikan berdasarkan lokasi pasien, ketersediaan armada, jenis kebutuhan, 
                serta kemampuan organisasi mitra dalam memberikan pelayanan. Dengan sistem ini, kami berupaya menghadirkan proses 
                pemesanan yang lebih mudah, responsif, dan terkoordinasi.
            </p>
            <h2 className='mt-6 text-lg sm:text-base font-bold text-neutral-600 leading-relaxed'>
                Satu Pintu, Dengan Jaringan Pelayanan yang Lebih Luas
            </h2>
            <p className='mt-6 text-sm sm:text-base text-neutral-600 leading-relaxed'>
                Melalui Zahiah Ambulance, masyarakat dapat mengajukan pemesanan dan memperoleh informasi layanan melalui
                satu saluran komunikasi. Koordinasi armada, konfirmasi layanan, serta administrasi pembayaran dikelola melalui 
                <strong>Zahiah Ambulance</strong>, sementara pelaksanaan pelayanan di lapangan dilakukan oleh organisasi ambulans mitra yang ditugaskan. 
            </p>
            <h2 className='mt-6 text-lg sm:text-base font-bold text-neutral-600 leading-relaxed'>
                Pelayanan yang Mengutamakan Kemanusiaan
            </h2>
            <p className='mt-6 text-sm sm:text-base text-neutral-600 leading-relaxed'>
                Kami memahami bahwa setiap panggilan ambulans sering kali hadir dalam situasi yang tidak mudah bagi pasien maupun 
                keluarga. Karena itu, kami mengedepankan prinsip kecepatan respons, keselamatan selama perjalanan, komunikasi yang 
                jelas, dan pelayanan yang mengutamakan empati serta rasa hormat. 
            </p>
            <p className='mt-6 text-sm sm:text-base text-neutral-600 leading-relaxed'>
                Lebih dari sekadar layanan transportasi, kami juga memiliki kepedulian terhadap masyarakat yang membutuhkan bantuan. 
                Dalam kondisi dan kategori tertentu, pelayanan dapat diberikan secara gratis bagi masyarakat kurang mampu, kaum dhuafa, 
                anak yatim piatu, dan fakir miskin sesuai kebijakan serta koordinasi organisasi ambulans yang bertugas.
            </p>
            <p className='mt-6 text-sm sm:text-base text-neutral-600 leading-relaxed'>
                Bagi kami, setiap perjalanan memiliki tujuan yang sama: menghadirkan pertolongan, kepedulian, dan kemudahan 
                akses pelayanan bagi sesama.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={buildDirectEmergencyCallLink()}
                className="rounded-xl bg-red-600 px-6 py-3.5 text-center text-sm font-bold text-white hover:bg-red-700 transition-colors shadow-xs"
              >
                Hubungi: {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-emerald-600 px-6 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-700 transition-colors shadow-xs"
              >
                Hubungi WhatsApp 24 Jam
              </a>
            </div>
          </div>

          <div className="clear-both" />
        </div>

        {/* 3 Pilar Layanan Kami */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 pt-6 border-t border-neutral-200">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="text-red-600 font-bold text-lg font-mono">01.</div>
            <h2 className="mt-2 text-lg font-bold text-slate-900">
              Respon Tanggap & Jujur
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Kami mengutamakan kecepatan mobilisasi armada tanpa memberikan janji
              fiktif yang menyesatkan keluarga pasien.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="text-red-600 font-bold text-lg font-mono">02.</div>
            <h2 className="mt-2 text-lg font-bold text-slate-900">
              Armada Bersih & Higienis
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Pembersihan dan desinfeksi kabin secara berkala agar lingkungan
              transportasi steril dan aman bagi pasien rentan.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="text-red-600 font-bold text-lg font-mono">03.</div>
            <h2 className="mt-2 text-lg font-bold text-slate-900">
              Kedukaan Penuh Takzim
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Pelayanan pengantaran jenazah yang tenang, tertata rapi, dan
              bermartabat hingga ke liang lahat atau luar kota.
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="pt-8 border-t border-neutral-200">
          <FaqSection />
        </div>

      </div>
    </div>
  );
}
