export interface ServiceItem {
  id: 'gawat-darurat' | 'kontrol-kesehatan' | 'kedukaan' | 'standby-event';
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  targetUser: string;
  orderGuide: string;
  areaRestriction: 'jabodetabek' | 'antar_kota';
  isIntercityAllowed: boolean;
  priorityOrder: number;
  photoKey: string;
}

export const BUSINESS_INFO = {
  name: 'Zahiah Ambulance',
  tagline: 'Layanan Ambulans 24 Jam Cepat & Terpercaya',
  operationalHours: '24 Jam Nonstop',
  phoneDisplay: '089631746622',
  whatsappNumber: '6289631746622',
  baseLocation: {
    city: 'Jabodetabek',
    province: 'DKI Jakarta',
    address: 'Pusat Operasional Jabodetabek (Siaga 24 Jam)',
    coordinates: {
      lat: -6.2615,
      lng: 106.8106,
    },
  },
  primaryCoverageArea: 'Jabodetabek',
  intercityService: 'Kedukaan / Transportasi Jenazah Antar Kota',
} as const;

export const MAPBOX_ACCESS_TOKEN =
  process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN ||
  'pk.eyJ1IjoiYmFuZ3RvdHNtYmUxODg3IiwiYSI6ImNtd3FpZWR0ODBkNXkyeW9vbWoyZjUwaHkifQ.VotDylmG_d0EiHcg3t2KTg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'gawat-darurat',
    slug: 'gawat-darurat',
    title: 'Gawat Darurat',
    shortDesc: 'Respon cepat kondisi darurat medis dan rujukan darurat.',
    fullDesc: 'Layanan ambulans respon cepat untuk pasien kondisi gawat darurat medis, kecelakaan, atau rujukan segera ke IGD rumah sakit di wilayah Jabodetabek.',
    targetUser: 'Pasien serangan jantung, stroke, sesak napas akut, kecelakaan, atau kondisi kritis yang memerlukan tindakan cepat.',
    orderGuide: 'Tekan tombol Darurat / Telepon Langsung atau kirim formulir kilat, tim siaga akan segera merespons koordinat Anda.',
    areaRestriction: 'jabodetabek',
    isIntercityAllowed: false,
    priorityOrder: 1,
    photoKey: 'layanan_gawat_darurat',
  },
  {
    id: 'kontrol-kesehatan',
    slug: 'kontrol-kesehatan',
    title: 'Kontrol Kesehatan / Antar-Jemput Pasien',
    shortDesc: 'Transportasi medis aman untuk kontrol rutin, rawat jalan, atau hemodialisa.',
    fullDesc: 'Layanan antar-jemput pasien dari rumah ke rumah sakit / klinik untuk kontrol rutin, kemoterapi, fisioterapi, cuci darah (hemodialisa), atau pulang rawat inap.',
    targetUser: 'Lansia, pasien pasca operasi, pasien tirah baring, atau pengguna kursi roda yang membutuhkan transportasi nyaman.',
    orderGuide: 'Pesan jadwal H-1 atau beberapa jam sebelum waktu keberangkatan agar tim dapat menyesuaikan waktu penjemputan.',
    areaRestriction: 'jabodetabek',
    isIntercityAllowed: false,
    priorityOrder: 2,
    photoKey: 'layanan_kontrol_kesehatan',
  },
  {
    id: 'kedukaan',
    slug: 'kedukaan',
    title: 'Kedukaan / Transportasi Jenazah',
    shortDesc: 'Pelayanan pengantaran jenazah penuh hormat dalam kota dan antar kota.',
    fullDesc: 'Layanan transportasi jenazah dari rumah sakit/rumah duka ke pemakaman di area Jabodetabek maupun luar kota/provinsi dengan pendampingan penuh takzim.',
    targetUser: 'Keluarga yang memerlukan transportasi jenazah dalam kota maupun rute lintas provinsi / antar pulau.',
    orderGuide: 'Isi lokasi penjemputan dan kota tujuan pada formulir, atau hubungi langsung via WhatsApp untuk koordinasi perjalanan serta dokumen jalan.',
    areaRestriction: 'antar_kota',
    isIntercityAllowed: true,
    priorityOrder: 3,
    photoKey: 'layanan_kedukaan',
  },
  {
    id: 'standby-event',
    slug: 'standby-event',
    title: 'Standby Event',
    shortDesc: 'Siaga medis untuk acara olahraga, konser, pameran, dan kegiatan publik.',
    fullDesc: 'Penyediaan unit ambulans siaga lengkap dengan peralatan medis di lokasi acara untuk mitigasi risiko kesehatan selama kegiatan berlangsung.',
    targetUser: 'Event organizer, instansi, panitia turnamen olahraga, pernikahan, atau gathering perusahaan.',
    orderGuide: 'Reservasi tanggal acara minimal 3-7 hari sebelum pelaksanaan untuk persiapan armada dan jadwal tim medis.',
    areaRestriction: 'jabodetabek',
    isIntercityAllowed: false,
    priorityOrder: 4,
    photoKey: 'layanan_standby_event',
  },
];

export const AREA_RULES = {
  primaryArea: 'Jabodetabek',
  warningMessage:
    'Layanan ini diprioritaskan untuk wilayah Jabodetabek. Hubungi kami via WhatsApp untuk cek ketersediaan rute di luar wilayah ini.',
  wilayahJabodetabek: [
    'Jakarta Selatan',
    'Jakarta Pusat',
    'Jakarta Barat',
    'Jakarta Timur',
    'Jakarta Utara',
    'Bogor',
    'Depok',
    'Tangerang',
    'Tangerang Selatan',
    'Bekasi',
  ],
  kecamatanJaksel: [
    'Cilandak',
    'Jagakarsa',
    'Kebayoran Baru',
    'Kebayoran Lama',
    'Mampang Prapatan',
    'Pancoran',
    'Pasar Minggu',
    'Pesanggrahan',
    'Setiabudi',
    'Tebet',
  ],
} as const;

export const ESTIMASI_TARIF_PLACEHOLDER = [
  {
    layananId: 'gawat-darurat',
    nama: 'Gawat Darurat (Wilayah Jabodetabek)',
    hargaDasar: 'Mulai Rp 450.000*',
    catatan: 'Termasuk oksigen standar & pertolongan pertama dasar.',
  },
  {
    layananId: 'kontrol-kesehatan',
    nama: 'Antar-Jemput Pasien / Kontrol',
    hargaDasar: 'Mulai Rp 350.000*',
    catatan: 'Tarif one-way atau round-trip (tunggu di RS).',
  },
  {
    layananId: 'kedukaan',
    nama: 'Kedukaan / Jenazah Dalam Kota',
    hargaDasar: 'Mulai Rp 500.000*',
    catatan: 'Rute area Jabodetabek dan sekitarnya.',
  },
  {
    layananId: 'kedukaan-antar-kota',
    nama: 'Kedukaan / Jenazah Antar Kota',
    hargaDasar: 'Rp 12.000 - Rp 18.000 / km*',
    catatan: 'Dihitung berdasarkan jarak tempuh (km) dan tujuan kota.',
  },
  {
    layananId: 'standby-event',
    nama: 'Standby Medis Event',
    hargaDasar: 'Mulai Rp 1.500.000 / shift (4-6 jam)*',
    catatan: 'Disesuaikan dengan durasi dan kebutuhan tenaga medis.',
  },
];
