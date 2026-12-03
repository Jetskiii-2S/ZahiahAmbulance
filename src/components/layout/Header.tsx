'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BUSINESS_INFO } from '@/lib/constants';
import { buildWhatsAppLink, buildDirectEmergencyCallLink } from '@/lib/whatsapp';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/layanan', label: 'Layanan' },
    { href: '/area', label: 'Area Layanan' },
    { href: '/armada', label: 'Armada' },
    { href: '/tentang', label: 'Tentang' },
    { href: '/kontak', label: 'Kontak' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      {/* Top Banner Siaga 24 Jam */}
      <div className="bg-neutral-900 px-4 py-1.5 text-xs text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between font-medium">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
            <span className="font-bold text-red-400">SIAGA 24 JAM</span>
            <span className="hidden sm:inline text-neutral-400">|</span>
            <span className="hidden sm:inline text-neutral-300">
              Layanan Ambulance Jabodetabek • Layanan Kedukaan Antar Kota
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={buildDirectEmergencyCallLink()}
              className="font-mono font-bold text-white hover:text-red-400 transition-colors flex items-center gap-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-3.5 h-3.5 text-red-500"
              >
                <path
                  fillRule="evenodd"
                  d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48 1.002.585 1.597 1.83 2.842 3.427 3.427.447.163.885-.07 1.002-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z"
                  clipRule="evenodd"
                />
              </svg>
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white font-extrabold shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6"
            >
              {/* Simbol Palang Medis Simetris */}
              <path
                fillRule="evenodd"
                d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5v5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-5H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h5V3Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <span className="block text-lg font-black tracking-tight text-slate-900 leading-tight">
              {BUSINESS_INFO.name}
            </span>
            <span className="block text-[11px] font-semibold text-red-600 tracking-wider uppercase">
              Ambulans Jabodetabek
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 hover:text-red-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Direct Call & Order CTA */}
        <div className="hidden sm:flex items-center gap-2.5">
          <Link
            href="/pesan"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800 transition-colors shadow-xs"
          >
            Pesan Ambulans
          </Link>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#00A859] px-4 py-2 text-sm font-bold text-white hover:bg-[#00924d] transition-colors shadow-xs flex items-center gap-1.5"
          >
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12.031 2C6.495 2 2 6.496 2 12.032c0 1.956.564 3.784 1.542 5.337L2 22l4.805-1.503c1.5.892 3.245 1.393 5.226 1.393 5.536 0 10.031-4.496 10.031-10.032C22.062 6.496 17.567 2 12.031 2Zm-.01 16.516c-1.637 0-3.155-.472-4.437-1.288l-.318-.202-3.178.995.999-3.085-.221-.334c-.9-1.356-1.423-2.981-1.423-4.57 0-4.673 3.801-8.474 8.474-8.474 4.673 0 8.474 3.801 8.474 8.474 0 4.673-3.801 8.484-8.37 8.484Zm4.629-6.353c-.254-.127-1.503-.742-1.736-.826-.233-.085-.402-.127-.571.127-.17.254-.656.826-.804.995-.149.17-.297.19-.55.064-.254-.127-1.071-.395-2.04-1.259-.754-.672-1.263-1.502-1.411-1.756-.148-.254-.016-.391.111-.518.114-.114.254-.297.381-.445.127-.148.17-.254.254-.423.085-.17.042-.318-.021-.445-.064-.127-.571-1.376-.783-1.884-.206-.495-.415-.428-.571-.436-.148-.008-.318-.01-.487-.01s-.444.064-.677.318c-.233.254-.889.868-.889 2.117 0 1.249.91 2.455 1.037 2.625.127.17 1.789 2.731 4.334 3.832.606.262 1.079.418 1.448.536.608.193 1.162.166 1.6.101.488-.073 1.503-.614 1.714-1.207.212-.593.212-1.101.148-1.207-.063-.106-.233-.17-.487-.297Z" />
            </svg>
            Whatsapp
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-800 hover:text-red-600 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-800 hover:text-red-600 py-1.5 border-b border-neutral-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/pesan"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center rounded-lg bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700 shadow-sm"
            >
              Form Pemesanan Ambulans
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center rounded-lg bg-slate-100 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-200"
            >
              Akses Pengelola
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
