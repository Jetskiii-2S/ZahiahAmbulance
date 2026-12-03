'use client';

import React from 'react';
import { BUSINESS_INFO } from '@/lib/constants';
import { buildWhatsAppLink, buildDirectEmergencyCallLink } from '@/lib/whatsapp';

export default function MobileStickyCTA() {
  return (
    <aside
      aria-label="Kontak Cepat Tanggap Darurat"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-neutral-300 bg-white/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-4px_12px_rgba(0,0,0,0.1)]"
    >
      <div className="mx-auto flex max-w-lg items-center gap-2.5">
        {/* Tombol Telepon Darurat - Aksi 1 Ketukan */}
        <a
          href={buildDirectEmergencyCallLink()}
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-3 py-3 text-center text-sm font-bold text-white shadow-sm active:bg-red-800 transition-colors"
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
          <span className="truncate">Telepon Darurat</span>
        </a>

        {/* Tombol Chat WhatsApp - Aksi 1 Ketukan */}
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-3 text-center text-sm font-bold text-white shadow-sm active:bg-emerald-800 transition-colors"
        >
          <svg
            className="w-4 h-4 shrink-0 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12.031 2C6.495 2 2 6.496 2 12.032c0 1.956.564 3.784 1.542 5.337L2 22l4.805-1.503c1.5.892 3.245 1.393 5.226 1.393 5.536 0 10.031-4.496 10.031-10.032C22.062 6.496 17.567 2 12.031 2Zm-.01 16.516c-1.637 0-3.155-.472-4.437-1.288l-.318-.202-3.178.995.999-3.085-.221-.334c-.9-1.356-1.423-2.981-1.423-4.57 0-4.673 3.801-8.474 8.474-8.474 4.673 0 8.474 3.801 8.474 8.474 0 4.673-3.801 8.484-8.37 8.484Zm4.629-6.353c-.254-.127-1.503-.742-1.736-.826-.233-.085-.402-.127-.571.127-.17.254-.656.826-.804.995-.149.17-.297.19-.55.064-.254-.127-1.071-.395-2.04-1.259-.754-.672-1.263-1.502-1.411-1.756-.148-.254-.016-.391.111-.518.114-.114.254-.297.381-.445.127-.148.17-.254.254-.423.085-.17.042-.318-.021-.445-.064-.127-.571-1.376-.783-1.884-.206-.495-.415-.428-.571-.436-.148-.008-.318-.01-.487-.01s-.444.064-.677.318c-.233.254-.889.868-.889 2.117 0 1.249.91 2.455 1.037 2.625.127.17 1.789 2.731 4.334 3.832.606.262 1.079.418 1.448.536.608.193 1.162.166 1.6.101.488-.073 1.503-.614 1.714-1.207.212-.593.212-1.101.148-1.207-.063-.106-.233-.17-.487-.297Z" />
          </svg>
          <span className="truncate">WhatsApp 24 Jam</span>
        </a>
      </div>
    </aside>
  );
}
