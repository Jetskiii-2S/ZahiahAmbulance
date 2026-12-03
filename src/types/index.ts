export type JenisLayanan =
  | 'gawat-darurat'
  | 'kontrol-kesehatan'
  | 'kedukaan'
  | 'standby-event';

export type StatusPesanan =
  | 'menunggu_konfirmasi'
  | 'diterima'
  | 'dalam_perjalanan'
  | 'selesai'
  | 'dibatalkan';

export interface Pesanan {
  id?: string;
  created_at?: string;
  nama_pemesan: string;
  nomor_wa: string;
  jenis_layanan: JenisLayanan;
  lokasi_jemput: string;
  lat_jemput?: number | null;
  lng_jemput?: number | null;
  lokasi_tujuan: string;
  is_luar_jaksel: boolean;
  catatan?: string | null;
  status?: StatusPesanan;
  ip_address?: string | null;
  jadwal_tanggal?: string | null;
  jadwal_waktu?: string | null;
  waktu_mulai?: string | null;
  waktu_selesai?: string | null;
  durasi_jam?: string | null;
}

export interface Tarif {
  id: string;
  created_at: string;
  kode_layanan: string;
  nama_layanan: string;
  tarif_dasar: string;
  satuan?: string | null;
  keterangan?: string | null;
  urutan: number;
}

export interface Armada {
  id: string;
  created_at: string;
  nama_unit: string;
  plat_nomor?: string | null;
  jenis_unit: string;
  fasilitas: string[];
  foto_key?: string | null;
  status_siaga: boolean;
  urutan: number;
}
