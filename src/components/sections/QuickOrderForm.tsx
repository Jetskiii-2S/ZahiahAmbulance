'use client';

import React, { useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import { SERVICES, AREA_RULES, BUSINESS_INFO } from '@/lib/constants';
import { buildWhatsAppLink, buildDirectEmergencyCallLink } from '@/lib/whatsapp';
import type { JenisLayanan, Pesanan } from '@/types';

interface QuickOrderFormProps {
  initialService?: JenisLayanan;
  title?: string;
  subtitle?: string;
}

interface StepItem {
  number: string;
  title: string;
  desc: string;
  bg: string;
  iconBg: string;
  iconType: 'pin' | 'hospital' | 'clipboard' | 'whatsapp' | 'calendar' | 'phone';
}

interface ServiceGuideConfig {
  badge: string;
  badgeBg: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineHighlightColor: string;
  subheadline: string;
  steps: StepItem[];
  checklist: string[];
  urgentNote: string;
  showEmergencyCallBtn?: boolean;
}

// Konfigurasi Panduan Sesuai 4 Lampiran Desain Figma
const SERVICE_GUIDES: Record<JenisLayanan, ServiceGuideConfig> = {
  'gawat-darurat': {
    badge: 'Prioritas Tanggap Darurat 24 Jam',
    badgeBg: 'bg-[#FF787A] text-white',
    headlinePrefix: 'Panduan Pengisian Form Kondisi ',
    headlineHighlight: 'Gawat Darurat',
    headlineHighlightColor: 'text-[#FE0509]',
    subheadline:
      'Layanan darurat diprioritaskan untuk respon tercepat ke titik penjemputan Anda di wilayah Jabodetabek.',
    steps: [
      {
        number: '1',
        title: '1. Lokasi Pasien',
        desc: 'Masukkan alamat penjemputan atau Klik "Lokasi Otomatis"',
        bg: 'bg-red-100/90 border-red-200',
        iconBg: 'bg-red-500',
        iconType: 'pin',
      },
      {
        number: '2',
        title: '2. Tujuan',
        desc: 'Informasikan rumah sakit Terdekat jika tersedia.',
        bg: 'bg-blue-100/90 border-blue-200',
        iconBg: 'bg-blue-500',
        iconType: 'hospital',
      },
      {
        number: '3',
        title: '3. Kondisi pasien',
        desc: 'Jelaskan kondisi pasien dan kebutuhan medisnya.',
        bg: 'bg-neutral-100 border-neutral-200',
        iconBg: 'bg-neutral-600',
        iconType: 'clipboard',
      },
      {
        number: '4',
        title: '4. Konfirmasi',
        desc: 'Kirim pesanan dan tunggu konfirmasi tim.',
        bg: 'bg-emerald-100/90 border-emerald-200',
        iconBg: 'bg-emerald-500',
        iconType: 'whatsapp',
      },
    ],
    checklist: [
      'Alamat & nomor kontak aktif yang bisa dihubungi',
      'KTP / Kartu identitas pasien',
      'Informasi kondisi dan kebutuhan pasien',
    ],
    urgentNote:
      'Jika pasien mengalami kondisi kritis, jangan menunggu balasan WhatsApp. Segera hubungi tim melalui panggilan telepon dibawah ini.',
    showEmergencyCallBtn: true,
  },
  'kontrol-kesehatan': {
    badge: 'Transportasi Pasien & Rawat Jalan',
    badgeBg: 'bg-[#60C8F3] text-white',
    headlinePrefix: 'Panduan Pengisian Form ',
    headlineHighlight: 'Antar-Jemput Pasien',
    headlineHighlightColor: 'text-[#2D728F]',
    subheadline:
      'Transportasi medis nyaman untuk jadwal kontrol dokter, cuci darah (hemodialisa), atau fisioterapi.',
    steps: [
      {
        number: '1',
        title: '1. Atur Jadwal',
        desc: 'Tentukan tanggal dan waktu Perjalanan.',
        bg: 'bg-neutral-100 border-neutral-200',
        iconBg: 'bg-neutral-500',
        iconType: 'calendar',
      },
      {
        number: '2',
        title: '2. Lokasi Penjemputan',
        desc: 'Masukkan alamat Penjemputan Atau Klik "Lokasi Otomatis"',
        bg: 'bg-red-100/90 border-red-200',
        iconBg: 'bg-red-500',
        iconType: 'pin',
      },
      {
        number: '3',
        title: '3. Tujuan Perjalanan',
        desc: 'Masukkan rumah sakit tujuan sesuai surat rujukan.',
        bg: 'bg-blue-100/90 border-blue-200',
        iconBg: 'bg-blue-500',
        iconType: 'hospital',
      },
      {
        number: '4',
        title: '4. Kebutuhan Pasien',
        desc: 'Informasikan kondisi atau kebutuhan khusus pasien.',
        bg: 'bg-amber-100/90 border-amber-200',
        iconBg: 'bg-amber-500',
        iconType: 'phone',
      },
      {
        number: '5',
        title: '5. Konfirmasi Pesanan',
        desc: 'Kirim pesanan dan tunggu konfirmasi WhatsApp.',
        bg: 'bg-emerald-100/90 border-emerald-200',
        iconBg: 'bg-emerald-500',
        iconType: 'whatsapp',
      },
    ],
    checklist: [
      'Surat rujukan kontrol / kartu berobat RS pasien',
      'Perlengkapan pribadi pasien (obat/selimut/bantal jika perlu)',
      '1 hingga 2 pendamping keluarga di dalam ambulans',
    ],
    urgentNote:
      'Disarankan melakukan reservasi H-1 atau beberapa jam sebelumnya agar persiapan armada lebih optimal.',
    showEmergencyCallBtn: false,
  },
  'kedukaan': {
    badge: 'Layanan Takzim • Dalam & Antar Kota',
    badgeBg: 'bg-[#BEBEBE] text-slate-900',
    headlinePrefix: 'Panduan Pengisian Form ',
    headlineHighlight: 'Transportasi Jenazah',
    headlineHighlightColor: 'text-[#717171]',
    subheadline:
      'Pelayanan penghantaran jenazah penuh hormat dan takzim untuk rute dalam kota maupun luar kota/provinsi.',
    steps: [
      {
        number: '1',
        title: '1. Atur Jadwal',
        desc: 'Tentukan tanggal dan waktu Perjalanan.',
        bg: 'bg-neutral-100 border-neutral-200',
        iconBg: 'bg-neutral-500',
        iconType: 'calendar',
      },
      {
        number: '2',
        title: '2. Lokasi Penjemputan',
        desc: 'Masukkan Alamat Penjemputan / Klik "Lokasi Otomatis"',
        bg: 'bg-red-100/90 border-red-200',
        iconBg: 'bg-red-500',
        iconType: 'pin',
      },
      {
        number: '3',
        title: '3. Tujuan',
        desc: 'Sebutkan lokasi pemakaman atau tujuan pengantaran.',
        bg: 'bg-blue-100/90 border-blue-200',
        iconBg: 'bg-blue-500',
        iconType: 'hospital',
      },
      {
        number: '4',
        title: '4. Catatan Tambahan',
        desc: 'Informasikan kebutuhan atau permintaan khusus keluarga.',
        bg: 'bg-amber-100/90 border-amber-200',
        iconBg: 'bg-amber-500',
        iconType: 'phone',
      },
      {
        number: '5',
        title: '5. Konfirmasi Pesanan',
        desc: 'Kirim pesanan dan tunggu konfirmasi tim.',
        bg: 'bg-emerald-100/90 border-emerald-200',
        iconBg: 'bg-emerald-500',
        iconType: 'whatsapp',
      },
    ],
    checklist: [
      'Surat Keterangan Kematian (Jika Tersedia dari RS / Kelurahan)',
      'Nama lengkap almarhum/almarhumah & penanggung jawab',
      'Alamat pemakaman / tujuan akhir yang jelas',
    ],
    urgentNote:
      'Untuk perjalanan luar kota, tersedia armada khusus dengan fasilitas pendukung dan ruang bagi pendamping keluarga sesuai kapasitas kendaraan.',
    showEmergencyCallBtn: false,
  },
  'standby-event': {
    badge: 'Siaga Medis Event & Acara Publik',
    badgeBg: 'bg-[#5DBA98] text-white',
    headlinePrefix: 'Panduan Pengisian Form ',
    headlineHighlight: 'Siaga Standby Event',
    headlineHighlightColor: 'text-[#3B866B]',
    subheadline:
      'Penyediaan unit ambulans siaga dan tim medis terlatih di lokasi kegiatan untuk mitigasi risiko kesehatan.',
    steps: [
      {
        number: '1',
        title: '1. Atur Jadwal',
        desc: 'Tentukan tanggal dan waktu pelaksanaan event.',
        bg: 'bg-neutral-100 border-neutral-200',
        iconBg: 'bg-neutral-500',
        iconType: 'calendar',
      },
      {
        number: '2',
        title: '2. Lokasi Event',
        desc: 'Masukkan alamat lengkap acara Atau Klik "Lokasi Otomatis".',
        bg: 'bg-red-100/90 border-red-200',
        iconBg: 'bg-red-500',
        iconType: 'pin',
      },
      {
        number: '4',
        title: '4. Detail Event',
        desc: 'Informasikan jenis acara dan perkiraan jumlah peserta.',
        bg: 'bg-amber-100/90 border-amber-200',
        iconBg: 'bg-amber-500',
        iconType: 'phone',
      },
      {
        number: '5',
        title: '5. Konfirmasi',
        desc: 'Kirim pesanan dan tunggu konfirmasi tim.',
        bg: 'bg-emerald-100/90 border-emerald-200',
        iconBg: 'bg-emerald-500',
        iconType: 'whatsapp',
      },
    ],
    checklist: [
      'Jadwal rundown acara & waktu kedatangan unit siaga',
      'Titik parkir khusus ambulans dengan akses keluar bebas hambatan',
      'Kontak penanggung jawab lapangan (Field Coordinator)',
    ],
    urgentNote:
      'Reservasi disarankan minimal 3–7 hari sebelum acara agar ketersediaan armada dan tim medis dapat dipersiapkan.',
    showEmergencyCallBtn: false,
  },
};

export default function QuickOrderForm({
  initialService = 'gawat-darurat',
  title = 'Pesan Ambulans Sekarang',
  subtitle = 'Hanya 3 isian utama. Otomatis terhubung dengan WhatsApp & panggilan kru siaga.',
}: QuickOrderFormProps) {
  // State Input Formulir
  const [jenisLayanan, setJenisLayanan] = useState<JenisLayanan>(initialService);
  const [namaPemesan, setNamaPemesan] = useState('');
  const [nomorWa, setNomorWa] = useState('');
  const [lokasiJemput, setLokasiJemput] = useState('');
  const [lokasiTujuan, setLokasiTujuan] = useState('');
  const [catatan, setCatatan] = useState('');
  const [latJemput, setLatJemput] = useState<number | null>(null);
  const [lngJemput, setLngJemput] = useState<number | null>(null);
  const [hpField, setHpField] = useState(''); // honeypot

  // State Jadwal Dinamis (Kontrol Kesehatan, Jenazah, Standby Event)
  const [jadwalTanggal, setJadwalTanggal] = useState('');
  const [jadwalWaktu, setJadwalWaktu] = useState('');
  const [waktuMulai, setWaktuMulai] = useState('00:00');
  const [waktuSelesai, setWaktuSelesai] = useState('00:00');

  // Refs untuk input tanggal & waktu agar seluruh area box bisa di-klik untuk membuka kalender/jam
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);
  const eventDateInputRef = useRef<HTMLInputElement>(null);
  const startTimeInputRef = useRef<HTMLInputElement>(null);
  const endTimeInputRef = useRef<HTMLInputElement>(null);

  const openPicker = (ref: React.RefObject<HTMLInputElement | null>) => {
    try {
      ref.current?.showPicker();
    } catch {
      ref.current?.focus();
    }
  };

  // UI state
  const [isGettingGps, setIsGettingGps] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Guide aktif sesuai layanan yang dipilih
  const activeGuide = SERVICE_GUIDES[jenisLayanan] || SERVICE_GUIDES['gawat-darurat'];

  // Hitung total durasi otomatis untuk Standby Event
  const durasiJam = useMemo(() => {
    if (!waktuMulai || !waktuSelesai) return '6 Jam';
    try {
      const [startH, startM] = waktuMulai.split(':').map(Number);
      const [endH, endM] = waktuSelesai.split(':').map(Number);
      let diffMinutes = (endH * 60 + (endM || 0)) - (startH * 60 + (startM || 0));
      if (diffMinutes < 0) diffMinutes += 24 * 60; // Melewati tengah malam
      const hours = Math.floor(diffMinutes / 60);
      const mins = diffMinutes % 60;
      if (hours > 0 && mins > 0) return `${hours} Jam ${mins} Menit`;
      if (hours > 0) return `${hours} Jam`;
      return `${mins} Menit`;
    } catch {
      return '6 Jam';
    }
  }, [waktuMulai, waktuSelesai]);

  // Deteksi Wilayah Jabodetabek
  const checkIsLuarJaksel = (address: string, service: JenisLayanan): boolean => {
    if (service === 'kedukaan') return false; // Kedukaan melayani antar kota/provinsi
    if (!address || address.length < 5) return false;
    const lower = address.toLowerCase();
    const isJabodetabek =
      lower.includes('jakarta') ||
      lower.includes('jaksel') ||
      lower.includes('jakpus') ||
      lower.includes('jakbar') ||
      lower.includes('jaktim') ||
      lower.includes('jakut') ||
      lower.includes('bogor') ||
      lower.includes('depok') ||
      lower.includes('tangerang') ||
      lower.includes('tangsel') ||
      lower.includes('bekasi') ||
      lower.includes('jabodetabek') ||
      AREA_RULES.kecamatanJaksel.some((kec) => lower.includes(kec.toLowerCase()));
    return !isJabodetabek;
  };

  const isLuarJaksel = checkIsLuarJaksel(lokasiJemput, jenisLayanan);

  // Ambil Lokasi GPS Otomatis
  const handleGetGpsLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Perangkat Anda tidak mendukung fitur lokasi otomatis (GPS).');
      return;
    }

    setIsGettingGps(true);
    setGpsError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setLatJemput(lat);
        setLngJemput(lng);

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
            { headers: { 'User-Agent': 'ZahiahAmbulance/1.0' } }
          );
          if (res.ok) {
            const data = await res.json();
            const formatted = data.display_name || `Titik GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`;
            setLokasiJemput(formatted);
          } else {
            setLokasiJemput(`Titik GPS Akurat: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
          }
        } catch {
          setLokasiJemput(`Titik GPS Akurat: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
        } finally {
          setIsGettingGps(false);
        }
      },
      (err) => {
        setIsGettingGps(false);
        if (err.code === 1) {
          setGpsError('Izin akses lokasi ditolak. Silakan tulis alamat manual di kotak isian.');
        } else {
          setGpsError('Gagal mendeteksi lokasi otomatis. Silakan tulis alamat manual.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Submit Formulir
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (hpField) return; // Silent discard bots

    if (!namaPemesan.trim()) {
      setFormError('Silakan masukkan Nama Pemesan.');
      return;
    }
    if (!nomorWa.trim() || nomorWa.trim().length < 8) {
      setFormError('Silakan masukkan Nomor WhatsApp / HP yang aktif.');
      return;
    }
    if (!lokasiJemput.trim()) {
      setFormError(
        jenisLayanan === 'standby-event'
          ? 'Silakan masukkan Lokasi Event.'
          : 'Silakan masukkan Lokasi Penjemputan.'
      );
      return;
    }

    setIsSubmitting(true);

    const payload: Partial<Pesanan> = {
      nama_pemesan: namaPemesan.trim(),
      nomor_wa: nomorWa.trim(),
      jenis_layanan: jenisLayanan,
      lokasi_jemput: lokasiJemput.trim(),
      lat_jemput: latJemput,
      lng_jemput: lngJemput,
      lokasi_tujuan: lokasiTujuan.trim() || (jenisLayanan === 'standby-event' ? 'Standby di Lokasi Event' : 'Belum Ditentukan'),
      is_luar_jaksel: isLuarJaksel,
      catatan: catatan.trim() || null,
      jadwal_tanggal: jadwalTanggal || null,
      jadwal_waktu: jadwalWaktu || null,
      waktu_mulai: jenisLayanan === 'standby-event' ? waktuMulai : null,
      waktu_selesai: jenisLayanan === 'standby-event' ? waktuSelesai : null,
      durasi_jam: jenisLayanan === 'standby-event' ? durasiJam : null,
    };

    try {
      await fetch('/api/pesanan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const waLink = buildWhatsAppLink(payload as Pesanan);
      window.location.href = waLink;
    } catch (err) {
      console.error('Error submit form:', err);
      const waLink = buildWhatsAppLink(payload as Pesanan);
      window.location.href = waLink;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper render ikon kotak panduan sesuai lampiran file gambar dari user
  const renderStepIcon = (type: StepItem['iconType'] | 'calender') => {
    let iconSrc = '/images/icons/Icon_NotesPatient.svg';
    let altText = 'Icon';

    switch (type) {
      case 'pin':
        iconSrc = '/images/icons/Icon_MapPoint.svg';
        altText = 'Icon Map Point';
        break;
      case 'hospital':
        iconSrc = '/images/icons/Icon_Hospital.svg';
        altText = 'Icon Hospital';
        break;
      case 'calendar':
      case 'calender' as any:
        iconSrc = '/images/icons/Icon_Calender.svg';
        altText = 'Icon Calender';
        break;
      case 'whatsapp':
        iconSrc = '/images/icons/Icon_Whatsapp.svg';
        altText = 'Icon WhatsApp';
        break;
      case 'clipboard':
      case 'phone':
      default:
        iconSrc = '/images/icons/Icon_NotesPatient.svg';
        altText = 'Icon Notes Patient';
        break;
    }

    return (
      <div className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0">
        <Image
          src={iconSrc}
          alt={altText}
          fill
          sizes="48px"
          className="object-contain select-none"
        />
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ============================================================== */}
        {/* SISI KIRI: FORMULIR PEMESANAN DINAMIS SESUAI LAYANAN           */}
        {/* ============================================================== */}
        <div className="lg:col-span-6 xl:col-span-6 w-full rounded-2xl border border-neutral-300 bg-white p-6 sm:p-7 shadow-lg">
          {/* Header Formulir */}
          <div className="border-b border-neutral-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-red-600 animate-pulse"></span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-red-600">
                RESPON CEPAT 24 JAM
              </span>
            </div>
            <h2 className="mt-1.5 text-2xl font-black text-slate-900 tracking-tight">
              {title}
            </h2>
            <p className="mt-1 text-xs text-neutral-500 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Anti-spam Honeypot */}
            <input
              type="text"
              name="hp_field"
              value={hpField}
              onChange={(e) => setHpField(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            {/* 1. JENIS LAYANAN AMBULANS */}
            <div>
              <label className="block text-xs font-bold text-slate-800">
                1. Jenis Layanan Ambulans <span className="text-red-600">*</span>
              </label>
              <div className="relative mt-1.5">
                <select
                  value={jenisLayanan}
                  onChange={(e) => setJenisLayanan(e.target.value as JenisLayanan)}
                  className="w-full appearance-none rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 pr-10 text-xs sm:text-sm font-semibold text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20 cursor-pointer"
                >
                  <option value="gawat-darurat">Gawat Darurat (Respon Cepat Medis)</option>
                  <option value="kontrol-kesehatan">Kontrol Kesehatan / Antar-Jemput Pasien</option>
                  <option value="kedukaan">Kedukaan / Transportasi Jenazah (Antar Pulau dan Kota)</option>
                  <option value="standby-event">Standby Event & Acara Publik</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 0 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 2. KHUSUS KONTROL KESEHATAN & JENAZAH: JADWAL PENJEMPUTAN (2 KOLOM) */}
            {(jenisLayanan === 'kontrol-kesehatan' || jenisLayanan === 'kedukaan') && (
              <div>
                <label className="block text-xs font-bold text-slate-800">
                  2. Jadwal Penjemputan<span className="text-red-600">*</span>
                </label>
                <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Tanggal Penjemputan */}
                  <div
                    onClick={() => openPicker(dateInputRef)}
                    className="relative flex items-center gap-3 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-600/20 transition-all cursor-pointer hover:border-neutral-400"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                        <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3a.75.75 0 0 1 1.5 0v1.5h.75A2.25 2.25 0 0 1 21 6.75v12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18.75v-12A2.25 2.25 0 0 1 5.25 4.5h.75V3a.75.75 0 0 1 .75-.75Zm12.75 6H4.5v10.5c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75V8.25Z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[11px] font-bold text-slate-800 leading-tight pointer-events-none">Tanggal Penjemputan</span>
                      <input
                        ref={dateInputRef}
                        type="date"
                        value={jadwalTanggal}
                        onChange={(e) => setJadwalTanggal(e.target.value)}
                        onClick={(e) => {
                          try {
                            e.currentTarget.showPicker();
                          } catch {}
                        }}
                        className="w-full text-xs text-neutral-600 bg-transparent outline-none cursor-pointer mt-0.5 [&::-webkit-calendar-picker-indicator]:hidden"
                        required
                      />
                    </div>
                  </div>

                  {/* Waktu Penjemputan */}
                  <div
                    onClick={() => openPicker(timeInputRef)}
                    className="relative flex items-center gap-3 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-600/20 transition-all cursor-pointer hover:border-neutral-400"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[11px] font-bold text-slate-800 leading-tight pointer-events-none">Waktu Penjemputan</span>
                      <input
                        ref={timeInputRef}
                        type="time"
                        value={jadwalWaktu}
                        onChange={(e) => setJadwalWaktu(e.target.value)}
                        onClick={(e) => {
                          try {
                            e.currentTarget.showPicker();
                          } catch {}
                        }}
                        className="w-full text-xs text-neutral-600 bg-transparent outline-none cursor-pointer mt-0.5 [&::-webkit-calendar-picker-indicator]:hidden"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. KHUSUS STANDBY EVENT: JADWAL EVENT (TANGGAL + WAKTU MULAI/SELESAI + TOTAL DURASI) */}
            {jenisLayanan === 'standby-event' && (
              <div>
                <label className="block text-xs font-bold text-slate-800">
                  2. Jadwal Event<span className="text-red-600">*</span>
                </label>
                <div className="mt-1.5 space-y-2.5">
                  {/* Tanggal Event */}
                  <div
                    onClick={() => openPicker(eventDateInputRef)}
                    className="relative flex items-center gap-3 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-600/20 transition-all cursor-pointer hover:border-neutral-400"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                        <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3a.75.75 0 0 1 1.5 0v1.5h.75A2.25 2.25 0 0 1 21 6.75v12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18.75v-12A2.25 2.25 0 0 1 5.25 4.5h.75V3a.75.75 0 0 1 .75-.75Zm12.75 6H4.5v10.5c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75V8.25Z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[11px] font-bold text-slate-800 leading-tight pointer-events-none">Tanggal Event</span>
                      <input
                        ref={eventDateInputRef}
                        type="date"
                        value={jadwalTanggal}
                        onChange={(e) => setJadwalTanggal(e.target.value)}
                        onClick={(e) => {
                          try {
                            e.currentTarget.showPicker();
                          } catch {}
                        }}
                        className="w-full text-xs text-neutral-600 bg-transparent outline-none cursor-pointer mt-0.5 [&::-webkit-calendar-picker-indicator]:hidden"
                        required
                      />
                    </div>
                  </div>

                  {/* Waktu Mulai & Waktu Selesai */}
                  <div className="grid grid-cols-2 gap-3 w-full">
                    <div
                      onClick={() => openPicker(startTimeInputRef)}
                      className="min-w-0 w-full cursor-pointer"
                    >
                      <label className="block text-[11px] font-bold text-slate-700 pointer-events-none">Waktu Mulai</label>
                      <div className="mt-1 flex w-full min-w-0 items-center overflow-hidden rounded-lg border border-neutral-300 bg-white px-3 py-2 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-600/20 transition-all hover:border-neutral-400">
                        <input
                          ref={startTimeInputRef}
                          type="time"
                          value={waktuMulai}
                          onChange={(e) => setWaktuMulai(e.target.value)}
                          onClick={(e) => {
                            try {
                              e.currentTarget.showPicker();
                            } catch {}
                          }}
                          className="w-full min-w-0 max-w-full bg-transparent text-xs sm:text-sm text-slate-900 outline-none appearance-none cursor-pointer [&::-webkit-calendar-picker-indicator]:hidden"
                        />
                      </div>
                    </div>
                    <div
                      onClick={() => openPicker(endTimeInputRef)}
                      className="min-w-0 w-full cursor-pointer"
                    >
                      <label className="block text-[11px] font-bold text-slate-700 pointer-events-none">Waktu Selesai</label>
                      <div className="mt-1 flex w-full min-w-0 items-center overflow-hidden rounded-lg border border-neutral-300 bg-white px-3 py-2 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-600/20 transition-all hover:border-neutral-400">
                        <input
                          ref={endTimeInputRef}
                          type="time"
                          value={waktuSelesai}
                          onChange={(e) => setWaktuSelesai(e.target.value)}
                          onClick={(e) => {
                            try {
                              e.currentTarget.showPicker();
                            } catch {}
                          }}
                          className="w-full min-w-0 max-w-full bg-transparent text-xs sm:text-sm text-slate-900 outline-none appearance-none cursor-pointer [&::-webkit-calendar-picker-indicator]:hidden"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Banner Total Durasi */}
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-100/90 px-3.5 py-2.5 text-xs font-bold text-emerald-900">
                    <span className="text-base">⏱</span>
                    <span>Total Durasi: {durasiJam}</span>
                  </div>
                </div>
              </div>
            )}

            {/* LOKASI PENJEMPUTAN / LOKASI EVENT */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label className="block text-xs font-bold text-slate-800">
                  {jenisLayanan === 'gawat-darurat' && '2. Lokasi Penjemputan *'}
                  {(jenisLayanan === 'kontrol-kesehatan' || jenisLayanan === 'kedukaan') && '3. Lokasi Penjemputan *'}
                  {jenisLayanan === 'standby-event' && '3. Lokasi Event *'}
                </label>
                <button
                  type="button"
                  onClick={handleGetGpsLocation}
                  disabled={isGettingGps}
                  className="inline-flex items-center gap-1 rounded-full border border-red-300 bg-red-50/80 px-2.5 py-0.5 text-[11px] font-bold text-red-600 hover:bg-red-100 transition-colors cursor-pointer disabled:opacity-50"
                  title="Deteksi koordinat GPS otomatis"
                >
                  <span>📍</span>
                  <span>{isGettingGps ? 'Mendeteksi...' : 'Lokasi Otomatis'}</span>
                </button>
              </div>

              <input
                type="text"
                value={lokasiJemput}
                onChange={(e) => setLokasiJemput(e.target.value)}
                placeholder={
                  jenisLayanan === 'standby-event'
                    ? 'Contoh: JIExpo Kemayoran, GBK, ballroom hotel, atau alamat lokasi acara.'
                    : 'Contoh: Jl. Fatmawati No. 12, Cilandak, Jaksel (atau patokan dekat rumah)'
                }
                className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-neutral-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                required
              />

              {gpsError && (
                <p className="mt-1 text-[11px] text-amber-700 bg-amber-50 p-1.5 rounded border border-amber-200">
                  {gpsError}
                </p>
              )}

              {latJemput && lngJemput && (
                <p className="mt-1 text-[11px] text-emerald-700 font-mono flex items-center gap-1">
                  ✓ Titik GPS terkunci: {latJemput.toFixed(5)}, {lngJemput.toFixed(5)}
                </p>
              )}

              {/* Pemberitahuan Jika Di Luar Jabodetabek */}
              {isLuarJaksel && (
                <div className="mt-2 rounded-lg border border-amber-300 bg-amber-50 p-2 text-[11px] text-amber-900 leading-relaxed">
                  <strong>Wilayah Layanan:</strong> Layanan {SERVICES.find((s) => s.id === jenisLayanan)?.title} diprioritaskan untuk <strong>Jabodetabek</strong>. Hubungi WhatsApp untuk konfirmasi ketersediaan armada.
                </div>
              )}
            </div>

            {/* TUJUAN / RUMAH SAKIT */}
            <div>
              <label className="block text-xs font-bold text-slate-800">
                {jenisLayanan === 'gawat-darurat' && '3. Rumah Sakit Tujuan / Terdekat *'}
                {jenisLayanan === 'kontrol-kesehatan' && '4. Alamat / Rumah Sakit Tujuan *'}
                {jenisLayanan === 'kedukaan' && '4. Alamat / Lokasi Tujuan *'}
                {jenisLayanan === 'standby-event' && '4. Rumah Sakit Rujukan / Terdekat (Opsional)'}
              </label>
              <input
                type="text"
                value={lokasiTujuan}
                onChange={(e) => setLokasiTujuan(e.target.value)}
                placeholder={
                  jenisLayanan === 'gawat-darurat'
                    ? 'Contoh: RS Fatmawati / RS Siloam TB Simatupang / RS Pondok Indah'
                    : jenisLayanan === 'kontrol-kesehatan'
                    ? 'Contoh: RS tujuan kontrol, klinik, atau pusat fisioterapi'
                    : jenisLayanan === 'kedukaan'
                    ? 'Contoh: TPU Pondok Rangon, rumah duka, atau alamat tujuan lainnya.'
                    : 'Contoh: RS terdekat dari lokasi event, jika sudah ditentukan.'
                }
                className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-neutral-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                required={jenisLayanan !== 'standby-event'}
              />
            </div>

            {/* BARIS KONTAK: NAMA & NOMOR WHATSAPP (2 KOLOM) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                  NAMA PEMESAN <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={namaPemesan}
                  onChange={(e) => setNamaPemesan(e.target.value)}
                  placeholder="Nama Anda / Keluarga"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-neutral-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                  NOMOR WHATSAPP / HP AKTIF <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  value={nomorWa}
                  onChange={(e) => setNomorWa(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-neutral-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                  required
                />
              </div>
            </div>

            {/* KONDISI PASIEN / CATATAN TAMBAHAN (OPSIONAL) */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                {jenisLayanan === 'kedukaan' && 'CATATAN TAMBAHAN (OPSIONAL)'}
                {jenisLayanan === 'standby-event' && 'Detail Event / Catatan Tambahan (Opsional)'}
                {(jenisLayanan === 'gawat-darurat' || jenisLayanan === 'kontrol-kesehatan') &&
                  'KONDISI PASIEN / CATATAN TAMBAHAN (OPSIONAL)'}
              </label>
              <textarea
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder={
                  jenisLayanan === 'gawat-darurat'
                    ? 'Sesak napas, tidak sadarkan diri, kesulitan berjalan, atau membutuhkan oksigen.'
                    : jenisLayanan === 'kontrol-kesehatan'
                    ? 'Contoh: Jumlah Pendamping, Butuh tabung oksigen, Menggunakan kursi roda, sulit berjalan, atau membutuhkan bantuan saat naik turun kendaraan.'
                    : jenisLayanan === 'kedukaan'
                    ? 'Contoh: Permintaan khusus keluarga, kebutuhan upacara, atau informasi tambahan perjalanan.'
                    : 'Contoh: Konser musik, turnamen olahraga, jumlah peserta, area panggung, atau kebutuhan medis khusus.'
                }
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-neutral-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20 resize-none"
              />
            </div>

            {/* NOTIFIKASI ERROR */}
            {formError && (
              <div className="rounded-lg bg-red-50 p-2.5 text-xs font-semibold text-red-700 border border-red-200">
                {formError}
              </div>
            )}

            {/* TOMBOL KONFIRMASI PEMESANAN (HIJAU SESUAI DESAIN MOCKUP) */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[#00A859] hover:bg-[#00924d] active:bg-[#007d42] py-3.5 px-4 text-sm sm:text-base font-bold text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Menghubungkan ke Tim Siaga...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.031 2C6.495 2 2 6.496 2 12.032c0 1.956.564 3.784 1.542 5.337L2 22l4.805-1.503c1.5.892 3.245 1.393 5.226 1.393 5.536 0 10.031-4.496 10.031-10.032C22.062 6.496 17.567 2 12.031 2Zm-.01 16.516c-1.637 0-3.155-.472-4.437-1.288l-.318-.202-3.178.995.999-3.085-.221-.334c-.9-1.356-1.423-2.981-1.423-4.57 0-4.673 3.801-8.474 8.474-8.474 4.673 0 8.474 3.801 8.474 8.474 0 4.673-3.801 8.484-8.37 8.484Zm4.629-6.353c-.254-.127-1.503-.742-1.736-.826-.233-.085-.402-.127-.571.127-.17.254-.656.826-.804.995-.149.17-.297.19-.55.064-.254-.127-1.071-.395-2.04-1.259-.754-.672-1.263-1.502-1.411-1.756-.148-.254-.016-.391.111-.518.114-.114.254-.297.381-.445.127-.148.17-.254.254-.423.085-.17.042-.318-.021-.445-.064-.127-.571-1.376-.783-1.884-.206-.495-.415-.428-.571-.436-.148-.008-.318-.01-.487-.01s-.444.064-.677.318c-.233.254-.889.868-.889 2.117 0 1.249.91 2.455 1.037 2.625.127.17 1.789 2.731 4.334 3.832.606.262 1.079.418 1.448.536.608.193 1.162.166 1.6.101.488-.073 1.503-.614 1.714-1.207.212-.593.212-1.101.148-1.207-.063-.106-.233-.17-.487-.297Z" />
                    </svg>
                    <span>Konfirmasi Pemesanan</span>
                  </>
                )}
              </button>
              <p className="mt-2 text-center text-[11px] text-neutral-400">
                Setelah tombol ditekan, WhatsApp akan terbuka otomatis dengan data pesanan Anda terisi rapi.
              </p>
            </div>
          </form>
        </div>

        {/* ============================================================== */}
        {/* SISI KANAN: PANDUAN PENGISIAN FORM SESUAI DESAIN MOCKUP        */}
        {/* ============================================================== */}
        <div className="lg:col-span-6 xl:col-span-6 w-full flex flex-col space-y-4">
          
          <div className="rounded-2xl border border-neutral-300 bg-white p-6 sm:p-7 shadow-lg">
            {/* Header Panduan dengan Badge Dinamis */}
            <div className="border-b border-neutral-200 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-md px-3 py-1 text-xs font-bold ${activeGuide.badgeBg}`}
                >
                  {activeGuide.badge}
                </span>
                <span className="text-[11px] font-medium text-neutral-400">
                  Panduan Khusus Layanan
                </span>
              </div>
              <h3 className="mt-2 text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {activeGuide.headlinePrefix}
                <span className={activeGuide.headlineHighlightColor}>{activeGuide.headlineHighlight}</span>
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {activeGuide.subheadline}
              </p>
            </div>

            {/* Tahapan Panduan (Grid Kotak Warna Sesuai Desain Figma) */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeGuide.steps.map((step) => (
                <div
                  key={step.number}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-3 shadow-2xs transition-all ${step.bg}`}
                >
                  <div className="flex-1 min-w-0 pr-1">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                      {step.title}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-neutral-600 leading-tight">
                      {step.desc}
                    </p>
                  </div>
                  {renderStepIcon(step.iconType)}
                </div>
              ))}
            </div>

            {/* Checklist Yang Perlu Disiapkan */}
            <div className="mt-5 rounded-xl border border-neutral-200 bg-white p-4">
              <span className="block text-xs font-bold text-slate-800 mb-2">
                Yang Perlu Disiapkan:
              </span>
              <ul className="space-y-1.5 text-xs text-neutral-600">
                {activeGuide.checklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Catatan Penting */}
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-100/80 p-3.5 text-xs text-amber-950 leading-relaxed flex items-start gap-2.5">
              <span className="text-base shrink-0 leading-none">⚠️</span>
              <div>
                <strong className="block font-bold text-amber-900">Catatan Penting:</strong>
                <p className="mt-0.5 text-amber-900 leading-relaxed">{activeGuide.urgentNote}</p>
              </div>
            </div>

            {/* Tombol Merah Hubungi Ambulans Sekarang (Hanya untuk Gawat Darurat) */}
            {activeGuide.showEmergencyCallBtn && (
              <div className="mt-4">
                <a
                  href={buildDirectEmergencyCallLink()}
                  className="w-full rounded-xl bg-red-600 py-3.5 px-4 text-sm sm:text-base font-bold text-white shadow-md hover:bg-red-700 active:bg-red-800 transition-all flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.251.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                  </svg>
                  <span>Hubungi Ambulans Sekarang</span>
                </a>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
