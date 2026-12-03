import { BUSINESS_INFO, SERVICES } from './constants';
import type { Pesanan } from '@/types';

/**
 * Membuat link WhatsApp terformat dengan pesan otomatis
 */
export function buildWhatsAppLink(pesanan?: Partial<Pesanan>): string {
  const phone = BUSINESS_INFO.whatsappNumber;

  if (!pesanan) {
    const defaultText = `Halo ${BUSINESS_INFO.name}, saya butuh informasi / bantuan ambulans siaga 24 jam.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(defaultText)}`;
  }

  const serviceObj = SERVICES.find((s) => s.id === pesanan.jenis_layanan);
  const serviceName = serviceObj ? serviceObj.title : (pesanan.jenis_layanan || 'Ambulans');

  const lines = [
    `*PESANAN AMBULANS - ${BUSINESS_INFO.name.toUpperCase()}*`,
    `----------------------------------------`,
    `*Jenis Layanan:* ${serviceName}`,
    `*Nama Pemesan:* ${pesanan.nama_pemesan || '-'}`,
    `*No. WhatsApp:* ${pesanan.nomor_wa || '-'}`,
  ];

  if (pesanan.jadwal_tanggal) {
    lines.push(`*Jadwal Tanggal:* ${pesanan.jadwal_tanggal}`);
  }
  if (pesanan.jadwal_waktu) {
    lines.push(`*Waktu Penjemputan:* ${pesanan.jadwal_waktu}`);
  }
  if (pesanan.waktu_mulai && pesanan.waktu_selesai) {
    lines.push(`*Waktu Acara:* ${pesanan.waktu_mulai} s/d ${pesanan.waktu_selesai} (Durasi: ${pesanan.durasi_jam || 'Sesuai Jadwal'})`);
  }

  lines.push(`*Lokasi Jemput:* ${pesanan.lokasi_jemput || '-'}`);

  if (pesanan.lat_jemput && pesanan.lng_jemput) {
    lines.push(`*Koordinat GPS:* https://maps.google.com/?q=${pesanan.lat_jemput},${pesanan.lng_jemput}`);
  }

  lines.push(`*Lokasi Tujuan:* ${pesanan.lokasi_tujuan || '-'}`);

  if (pesanan.is_luar_jaksel) {
    lines.push(`*Catatan Wilayah:* Titik jemput terindikasi di luar Jabodetabek (Perlu konfirmasi ketersediaan rute).`);
  }

  if (pesanan.catatan && pesanan.catatan.trim()) {
    lines.push(`*Kondisi / Catatan Tambahan:* ${pesanan.catatan.trim()}`);
  }

  lines.push(`----------------------------------------`);
  lines.push(`Mohon konfirmasi ketersediaan armada dan estimasi tiba segera. Terima kasih.`);

  const message = lines.join('\n');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildDirectEmergencyCallLink(): string {
  return `tel:${BUSINESS_INFO.phoneDisplay}`;
}
