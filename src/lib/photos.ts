/**
 * Konfigurasi Path Foto Zahiah Ambulance
 * 
 * Pengguna cukup menaruh file foto asli di folder /public/images/
 * dan mengisi path pada objek di bawah ini.
 * Jika path bernilai empty string ("") atau undefined, komponen <PhotoSlot />
 * akan menampilkan visual placeholder terstandarisasi secara otomatis.
 */

export interface PhotoConfigItem {
  id: string;
  src?: string;
  label: string;
  aspectRatio: '16:9' | '4:3' | '1:1' | '3:2' | '21:9';
  recommendedResolution: string;
  recommendedFileName: string;
  pageLocation: string;
  description: string;
}

export const PHOTO_REGISTRY: Record<string, PhotoConfigItem> = {
  // Beranda / Hero
  hero_ambulance: {
    id: 'hero_ambulance',
    src: '/images/3-DualUnit.svg', // Contoh jika sudah ada: '/images/hero-ambulance.webp'
    label: 'Ambulans Siaga Zahiah Tampak Depan & Samping',
    aspectRatio: '16:9',
    recommendedResolution: '1920x1080 (16:9)',
    recommendedFileName: 'hero-ambulance.jpg',
    pageLocation: 'Beranda (Hero Banner Utama)',
    description: 'Foto armada utama dengan pencahayaan jelas, memperlihatkan kesiapan ambulans di lokasi kami.',
  },

  // 4 Layanan Utama
  layanan_gawat_darurat: {
    id: 'layanan_gawat_darurat',
    src: '',
    label: 'Penanganan Gawat Darurat & Respon Cepat',
    aspectRatio: '4:3',
    recommendedResolution: '1200x900 (4:3)',
    recommendedFileName: 'layanan-gawat-darurat.jpg',
    pageLocation: 'Kartu Layanan & Halaman Detail Gawat Darurat',
    description: 'Foto unit ambulans emergency atau petugas dalam kesiapsiagaan darurat.',
  },
  layanan_kontrol_kesehatan: {
    id: 'layanan_kontrol_kesehatan',
    src: '',
    label: 'Fasilitas Transportasi Antar-Jemput Pasien',
    aspectRatio: '4:3',
    recommendedResolution: '1200x900 (4:3)',
    recommendedFileName: 'layanan-kontrol-kesehatan.jpg',
    pageLocation: 'Kartu Layanan & Halaman Detail Kontrol Medis',
    description: 'Interior ambulans yang nyaman dengan akses stretcher atau kursi roda.',
  },
  layanan_kedukaan: {
    id: 'layanan_kedukaan',
    src: '',
    label: 'Armada Transportasi Jenazah Khidmat & Tertata',
    aspectRatio: '4:3',
    recommendedResolution: '1200x900 (4:3)',
    recommendedFileName: 'layanan-kedukaan.jpg',
    pageLocation: 'Kartu Layanan & Halaman Kedukaan Antar Kota',
    description: 'Foto bernada tenang dan khidmat, unit kendaraan kedukaan yang bersih dan tertutup rapi.',
  },
  layanan_standby_event: {
    id: 'layanan_standby_event',
    src: '',
    label: 'Unit Siaga Medis Standby Event / Acara Publik',
    aspectRatio: '4:3',
    recommendedResolution: '1200x900 (4:3)',
    recommendedFileName: 'layanan-standby-event.jpg',
    pageLocation: 'Kartu Layanan & Halaman Standby Event',
    description: 'Unit ambulans terparkir siaga di lokasi kegiatan atau venue acara.',
  },

  // Armada & Perlengkapan
  armada_emergency_1: {
    id: 'armada_emergency_1',
    src: '/images/UnitAmbulansVVIP.svg',
    label: 'Unit Emergency Utama - Interior & Tabung Oksigen',
    aspectRatio: '16:9',
    recommendedResolution: '1600x900 (16:9)',
    recommendedFileName: 'armada-emergency-interior.jpg',
    pageLocation: 'Halaman Armada & Galeri Kendaraan',
    description: 'Tampilan perlengkapan medis di dalam kabin (stretcher, tabung oksigen, suction).',
  },
  armada_pasien_1: {
    id: 'armada_pasien_1',
    src: '/images/UnitAmbulansVIP.svg',
    label: 'Unit Pasien Rawat Jalan - Kabin Penumpang',
    aspectRatio: '16:9',
    recommendedResolution: '1600x900 (16:9)',
    recommendedFileName: 'armada-pasien.jpg',
    pageLocation: 'Halaman Armada',
    description: 'Kabin ambulans yang bersih, higienis, dengan kursi pendamping keluarga.',
  },
  armada_jenazah_1: {
    id: 'armada_jenazah_1',
    src: '/images/UnitAmbulansJenazah.svg',
    label: 'Unit Kedukaan Lintas Kota',
    aspectRatio: '16:9',
    recommendedResolution: '1600x900 (16:9)',
    recommendedFileName: 'armada-kedukaan.jpg',
    pageLocation: 'Halaman Armada & Detail Kedukaan',
    description: 'Kendaraan khusus jenazah jarak jauh siap jalan.',
  },

  // Tim & Operasional
  tim_operasional: {
    id: 'tim_operasional',
    src: '',
    label: 'Pengemudi & Tim Medis Siaga 24 Jam',
    aspectRatio: '16:9',
    recommendedResolution: '1600x900 (16:9)',
    recommendedFileName: 'tim-operasional.jpg',
    pageLocation: 'Halaman Tentang Kami & Beranda',
    description: 'Foto tim berseragam rapi di samping kendaraan ambulans.',
  },
};
