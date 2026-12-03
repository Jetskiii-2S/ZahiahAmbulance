'use client';

import React, { useState } from 'react';
import './DokumentasiGallerySection.css';

type GalleryPhoto = {
  id: number;
  image: string;
  title: string;
  width: string;
};

const galleryRows: GalleryPhoto[][] = [
  [
    { id: 1, image: '/images/contoh/1-Interior.svg', title: 'Unit Emergency Utama', width: '230px' },
    { id: 2, image: '/images/contoh/1-Outdoor.svg', title: 'Interior Ambulans', width: '310px' },
    { id: 3, image: '/images/contoh/1-Unit.svg', title: 'Dokumentasi Pelayanan', width: '210px' },
    { id: 4, image: '/images/contoh/2-Interior.svg', title: 'Unit Ambulans', width: '270px' },
    { id: 5, image: '/images/contoh/2-Outdoor.svg', title: 'Unit Emergency Utama', width: '250px' },
  ],
  [
    { id: 6, image: '/images/contoh/2-Unit.svg', title: 'Kabin Ambulans', width: '290px' },
    { id: 7, image: '/images/contoh/3-Interior.svg', title: 'Dokumentasi Pelayanan', width: '220px' },
    { id: 8, image: '/images/contoh/3-Outdoor.svg', title: 'Armada Ambulans', width: '280px' },
    { id: 9, image: '/images/contoh/3-Unit.svg', title: 'Unit Emergency Utama', width: '240px' },
    { id: 10, image: '/images/contoh/4-Interior.svg', title: 'Dokumentasi Pelayanan', width: '260px' },
  ],
  [
    { id: 11, image: '/images/contoh/4-Outdoor.svg', title: 'Kegiatan Medis', width: '240px' },
    { id: 12, image: '/images/contoh/4-Unit.svg', title: 'Unit Ambulans', width: '300px' },
    { id: 13, image: '/images/contoh/5-Interior.svg', title: 'Interior Ambulans', width: '210px' },
    { id: 14, image: '/images/contoh/5-Outdoor.svg', title: 'Unit Emergency Utama', width: '280px' },
    { id: 15, image: '/images/contoh/5-Unit.svg', title: 'Dokumentasi Pelayanan', width: '230px' },
  ],
  [
    { id: 16, image: '/images/contoh/6-Interior.svg', title: 'Armada Ambulans', width: '270px' },
    { id: 17, image: '/images/contoh/6-Outdoor.svg', title: 'Unit Ambulans', width: '220px' },
    { id: 18, image: '/images/contoh/6-Unit.svg', title: 'Dokumentasi Pelayanan', width: '310px' },
    { id: 19, image: '/images/contoh/7-Interior.svg', title: 'Unit Emergency Utama', width: '240px' },
    { id: 20, image: '/images/contoh/8-Interior.svg', title: 'Kegiatan Medis', width: '260px' },
  ],
];

function GalleryCard({ photo }: { photo: GalleryPhoto }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="gallery-card" style={{ width: photo.width }}>
      {!imgError ? (
        <>
          <img
            src={photo.image}
            alt={photo.title}
            loading="lazy"
            onError={() => setImgError(true)}
          />
          <div className="gallery-overlay">
            <span>{photo.title}</span>
          </div>
        </>
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-4 text-center select-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #d4d4d4 1px, transparent 1px)',
            backgroundSize: '14px 14px',
            backgroundColor: '#f5f5f5',
          }}
        >
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-600 shadow-xs">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
              />
            </svg>
          </div>
          <p className="text-[11px] font-bold tracking-wide text-neutral-600 uppercase">
            Slot Foto
          </p>
          <p className="mt-0.5 text-xs font-medium text-neutral-600 line-clamp-2">
            {photo.title}
          </p>
        </div>
      )}
    </div>
  );
}

function GalleryRow({
  photos,
  index,
}: {
  photos: GalleryPhoto[];
  index: number;
}) {
  const reverse = index % 2 === 1;

  return (
    <div
      className={`gallery-row ${reverse ? 'reverse' : ''}`}
      style={
        {
          '--duration': `${34 + index * 6}s`,
        } as React.CSSProperties
      }
    >
      <div className="gallery-track">
        {[0, 1].map((copy) => (
          <div className="gallery-group" key={copy} aria-hidden={copy === 1}>
            {photos.map((photo) => (
              <GalleryCard key={`${copy}-${photo.id}`} photo={photo} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DokumentasiGallerySection() {
  return (
    <section id="dokumentasi" className="service-gallery">
      <div className="gallery-heading">
        <span className="text-xs font-bold uppercase tracking-wider text-red-600">
          Dokumentasi Pelayanan
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          Foto dari Layanan Kami
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-neutral-600 leading-relaxed">
          Foto armada dan kegiatan pelayanan kami di area{' '}
          <strong className="font-semibold text-slate-800">Jabodetabek</strong>{' '}
          dan <strong className="font-semibold text-slate-800">Antar Kota</strong>.
          Foto ditampilkan dengan tetap menjaga privasi pasien dan keluarga.
        </p>
      </div>

      <div className="gallery-viewport">
        <div className="gallery-rows">
          {galleryRows.map((photos, index) => (
            <GalleryRow key={index} photos={photos} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
