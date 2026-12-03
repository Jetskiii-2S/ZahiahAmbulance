import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PhotoSlot from '@/components/PhotoSlot';
import { PHOTO_REGISTRY } from '@/lib/photos';
import { buildWhatsAppLink, buildDirectEmergencyCallLink } from '@/lib/whatsapp';

export default function HeroSection() {
  const heroPhoto = PHOTO_REGISTRY.hero_ambulance;
  const bgSrc = heroPhoto.src || '/images/3-DualUnit.svg';

  return (
    <section className="relative overflow-hidden bg-[#0F1629] lg:bg-[#0B1120] text-white py-14 sm:py-16 lg:py-20 border-b border-neutral-800">
      {/* MOBILE ONLY: Background Photo 3-DualUnit.svg Terpusat di Belakang Konten (Sesuai Android Compact.svg) */}
      <div className="lg:hidden absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <div className="relative w-full h-full px-2 sm:px-6 max-w-[640px] mx-auto opacity-80">
          <Image
            src={bgSrc}
            alt={heroPhoto.label}
            fill
            priority
            className="object-contain object-center"
            sizes="(max-width: 640px) 100vw, 640px"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(15, 22, 41, 0.25) 0%, rgba(15, 22, 41, 0.88) 75%, #0F1629 100%)',
          }}
        />
      </div>

      {/* DESKTOP ONLY: Background pattern titik-titik halus bernuansa teknikal & medis */}
      <div
        className="hidden lg:block absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* KONTEN UTAMA: Terpusat di Mobile, Kiri di Desktop */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badges Status Siaga */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
              <span className="inline-flex items-center rounded-full bg-[#351524]/90 lg:bg-red-950/50 border border-[#9E1630] lg:border-red-600/50 px-3.5 py-1 text-[11px] sm:text-xs font-bold text-[#FF4D58] lg:text-red-500 tracking-wide">
                SIAGA 24 JAM NONSTOP
              </span>
              <span className="inline-flex items-center rounded-full bg-neutral-800/85 lg:bg-neutral-800/90 border border-neutral-600/70 lg:border-neutral-700/80 px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-neutral-200 lg:text-neutral-300">
                Kedukaan Antar Kota
              </span>
              <span className="inline-flex items-center rounded-full bg-neutral-800/85 lg:bg-neutral-800/90 border border-neutral-600/70 lg:border-neutral-700/80 px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-neutral-200 lg:text-neutral-300">
                Wilayah Pelayanan Jabodetabek
              </span>
            </div>

            {/* Judul Utama */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-white leading-[1.15] lg:leading-[1.12] drop-shadow-sm lg:drop-shadow-none">
              Layanan Ambulans
              <br className="lg:hidden" />{' '}
              Cepat &amp; Siaga{' '}
              <span className="text-[#FF2A38] lg:text-red-500">Jabodetabek</span>
            </h1>

            {/* Penjelasan Singkat & Padat */}
            <p className="mx-auto lg:mx-0 max-w-xl text-xs sm:text-base text-neutral-200/95 lg:text-neutral-400 leading-relaxed drop-shadow-sm lg:drop-shadow-none">
              Respon darurat medis, transportasi pasien kontrol rumah sakit,
              pengantaran jenazah dengan penuh khidmat dalam &amp; antar kota,
              serta siaga standby event bersama kru berpengalaman.
            </p>

            {/* TOMBOL AKSI UTAMA */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
              {/* Tombol Telepon Darurat */}
              <a
                href={buildDirectEmergencyCallLink()}
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 whitespace-nowrap rounded-xl bg-[#F00012] lg:bg-red-600 px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-red-700 active:bg-red-800 transition-all shrink-0"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0"
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.251.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Telepon</span>
              </a>

              {/* Tombol Chat WhatsApp */}
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 whitespace-nowrap rounded-xl bg-[#00A859] px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#00924d] active:bg-[#007d42] transition-all shrink-0"
              >
                <svg
                  className="w-4 h-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12.031 2C6.495 2 2 6.496 2 12.032c0 1.956.564 3.784 1.542 5.337L2 22l4.805-1.503c1.5.892 3.245 1.393 5.226 1.393 5.536 0 10.031-4.496 10.031-10.032C22.062 6.496 17.567 2 12.031 2Zm-.01 16.516c-1.637 0-3.155-.472-4.437-1.288l-.318-.202-3.178.995.999-3.085-.221-.334c-.9-1.356-1.423-2.981-1.423-4.57 0-4.673 3.801-8.474 8.474-8.474 4.673 0 8.474 3.801 8.474 8.474 0 4.673-3.801 8.484-8.37 8.484Zm4.629-6.353c-.254-.127-1.503-.742-1.736-.826-.233-.085-.402-.127-.571.127-.17.254-.656.826-.804.995-.149.17-.297.19-.55.064-.254-.127-1.071-.395-2.04-1.259-.754-.672-1.263-1.502-1.411-1.756-.148-.254-.016-.391.111-.518.114-.114.254-.297.381-.445.127-.148.17-.254.254-.423.085-.17.042-.318-.021-.445-.064-.127-.571-1.376-.783-1.884-.206-.495-.415-.428-.571-.436-.148-.008-.318-.01-.487-.01s-.444.064-.677.318c-.233.254-.889.868-.889 2.117 0 1.249.91 2.455 1.037 2.625.127.17 1.789 2.731 4.334 3.832.606.262 1.079.418 1.448.536.608.193 1.162.166 1.6.101.488-.073 1.503-.614 1.714-1.207.212-.593.212-1.101.148-1.207-.063-.106-.233-.17-.487-.297Z" />
                </svg>
                <span>Whatsapp</span>
              </a>

              {/* Tombol Form Pesan */}
              <Link
                href="/pesan"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-[#545861] lg:bg-[#22272E] px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-white lg:text-neutral-200 hover:bg-[#626772] lg:hover:bg-[#2c323b] hover:text-white transition-colors border border-neutral-500/50 lg:border-neutral-700/80 shrink-0"
              >
                Formulir Cepat
              </Link>
            </div>

            {/* Checklist Layanan Nyata */}
            <div className="pt-6 lg:pt-2 mt-6 lg:mt-0 border-t border-slate-700/60 lg:border-none flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-neutral-300 lg:text-neutral-400">
              <div className="flex items-center gap-1.5">
                <span className="text-[#FF2A38] lg:text-red-500 font-bold">✓</span>
                <span>Driver &amp; Kru Medis Berpengalaman</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#FF2A38] lg:text-red-500 font-bold">✓</span>
                <span>Oksigen &amp; Stretcher Standar RS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#FF2A38] lg:text-red-500 font-bold">✓</span>
                <span>Siap Berangkat</span>
              </div>
            </div>
          </div>

          {/* DESKTOP ONLY: SISI KANAN Foto Armada 3-DualUnit.svg */}
          <div className="hidden lg:flex lg:col-span-5 items-center justify-end">
            {heroPhoto.src ? (
              <div className="relative w-full aspect-[4/3] flex items-center justify-center">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.label}
                  fill
                  priority
                  className="object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.75)] select-none"
                  sizes="45vw"
                />
              </div>
            ) : (
              <div className="relative w-full rounded-2xl border-2 border-neutral-700 bg-neutral-800/80 p-2.5 shadow-2xl">
                <PhotoSlot
                  src={null}
                  alt={heroPhoto.label}
                  aspectRatio="16:9"
                  label={heroPhoto.label}
                  priority={true}
                  className="rounded-xl border-neutral-700 bg-neutral-900"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
