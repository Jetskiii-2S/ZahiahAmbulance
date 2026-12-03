import { z } from 'zod';

export const pesananFormSchema = z.object({
  nama_pemesan: z
    .string()
    .min(2, { message: 'Nama pemesan wajib diisi (minimal 2 karakter)' })
    .max(100, { message: 'Nama maksimal 100 karakter' }),
  nomor_wa: z
    .string()
    .min(9, { message: 'Nomor WhatsApp tidak valid (minimal 9 digit)' })
    .max(16, { message: 'Nomor WhatsApp maksimal 16 digit' })
    .regex(/^[0-9+-\s]+$/, { message: 'Format nomor telepon hanya angka, +, atau spasi' }),
  jenis_layanan: z.enum(['gawat-darurat', 'kontrol-kesehatan', 'kedukaan', 'standby-event'], {
    error: 'Pilih jenis layanan ambulans yang dibutuhkan',
  }),
  lokasi_jemput: z
    .string()
    .min(5, { message: 'Alamat / titik penjemputan wajib diisi jelas' })
    .max(300, { message: 'Alamat jemput maksimal 300 karakter' }),
  lat_jemput: z.number().nullable().optional(),
  lng_jemput: z.number().nullable().optional(),
  lokasi_tujuan: z
    .string()
    .min(3, { message: 'Alamat / rumah sakit tujuan wajib diisi' })
    .max(300, { message: 'Alamat tujuan maksimal 300 karakter' }),
  is_luar_jaksel: z.boolean().default(false),
  catatan: z.string().max(500, { message: 'Catatan maksimal 500 karakter' }).optional(),
  // Honeypot field untuk anti-bot spam
  hp_field: z.string().max(0, { message: 'Bot terdeteksi' }).optional(),
});

export type PesananFormData = z.infer<typeof pesananFormSchema>;

export const adminLoginSchema = z.object({
  password: z.string().min(1, { message: 'Password wajib diisi' }),
});

export type AdminLoginFormData = z.infer<typeof adminLoginSchema>;
