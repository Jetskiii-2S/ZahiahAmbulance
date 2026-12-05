# Zahiah Ambulance - Website Promosi & Pemesanan Ambulans 24 Jam

Website resmi dan sistem pemesanan ambulans **Zahiah Ambulance** (Jakarta Selatan), dibangun menggunakan **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase (PostgreSQL & RLS)**, dan **Leaflet / Mapbox API**.

---

## 🚑 Fitur Utama

1. **Aksi Cepat Mobile-First (2 Ketukan)**:
   - Tombol _Telepon Darurat_ dan _Chat WhatsApp_ terlihat jelas tanpa scroll di desktop dan menjadi _sticky CTA_ di bagian bawah layar pada smartphone.
2. **Formulir Pemesanan Efisien**:
   - Maksimal 3 isian utama: Jenis Layanan, Lokasi Jemput (dengan deteksi GPS otomatis), dan Alamat Tujuan.
   - Peringatan ramah jika lokasi jemput di luar Jakarta Selatan (tetap bisa konsultasi via WhatsApp).
   - Pengantaran jenazah / kedukaan mendukung rute antar kota.
   - Mengirim data pesanan ke database Supabase dan langsung membuka WhatsApp dengan format pesan rapi otomatis.
3. **Peta Interaktif Wilayah Operasional**:
   - Peta interaktif HD bertenaga Mapbox API menampilkan titik pusat operasional siaga dan radius prioritas 10 kecamatan Jakarta Selatan.
4. **Dashboard Admin Sederhana (`/admin`)**:
   - Memantau pesanan masuk secara real-time, tombol hubungi langsung ke pemesan via WhatsApp/telepon, cek GPS di Google Maps, dan mengubah status pesanan.
5. **Reusable Photo Slot Architecture**:
   - Tata letak tetap rapi dan tidak mengalami pergeseran (_layout shift_) baik saat foto asli belum ada (tampil placeholder micro-pattern berlabel jelas) maupun saat foto asli sudah diisi.

---

## 📸 Panduan Menambahkan Foto Asli

Anda cukup menaruh file gambar fisik di folder `public/images/`, lalu mendaftarkan path filenya di **`src/lib/photos.ts`**.

### Daftar Slot Foto, Rasio, & Nama File yang Disarankan:

| Nama Slot (ID)              | Lokasi Halaman                   | Rasio Aspek | Resolusi Disarankan | Nama File Disarankan            | Deskripsi Visual                                                                  |
| :-------------------------- | :------------------------------- | :---------: | :-----------------: | :------------------------------ | :-------------------------------------------------------------------------------- |
| `hero_ambulance`            | Beranda (Hero Banner Utama)      |   `16:9`    |   1920 x 1080 px    | `hero-ambulance.jpg`            | Foto armada tampak depan & samping dengan pencahayaan jelas di lokasi operasional |
| `layanan_gawat_darurat`     | Kartu Layanan & Halaman Detail   |    `4:3`    |    1200 x 900 px    | `layanan-gawat-darurat.jpg`     | Unit ambulans emergency dengan sirine / kru bersiap darurat                       |
| `layanan_kontrol_kesehatan` | Kartu Layanan & Halaman Detail   |    `4:3`    |    1200 x 900 px    | `layanan-kontrol-kesehatan.jpg` | Kabin ambulans dengan akses stretcher atau kursi roda pasien                      |
| `layanan_kedukaan`          | Kartu Layanan & Halaman Kedukaan |    `4:3`    |    1200 x 900 px    | `layanan-kedukaan.jpg`          | Unit kendaraan kedukaan yang bersih, tertutup, dan khidmat                        |
| `layanan_standby_event`     | Kartu Layanan & Halaman Event    |    `4:3`    |    1200 x 900 px    | `layanan-standby-event.jpg`     | Unit ambulans terparkir siaga di lokasi kegiatan publik/venue                     |
| `armada_emergency_1`        | Galeri Armada                    |   `16:9`    |    1600 x 900 px    | `armada-emergency-interior.jpg` | Interior kabin: stretcher, tabung oksigen & monitor/AED                           |
| `armada_pasien_1`           | Galeri Armada                    |   `16:9`    |    1600 x 900 px    | `armada-pasien.jpg`             | Kabin bersih rawat jalan dengan tempat duduk pendamping                           |
| `armada_jenazah_1`          | Galeri Armada                    |   `16:9`    |    1600 x 900 px    | `armada-kedukaan.jpg`           | Kendaraan kedukaan siap jalan jarak jauh antar kota                               |
| `tim_operasional`           | Halaman Tentang Kami             |   `16:9`    |    1600 x 900 px    | `tim-operasional.jpg`           | Foto pengemudi dan tim medis siaga di samping ambulans                            |

---

## 🛠️ Menjalankan Project Secara Lokal

1. **Clone atau buka folder project**:

   ```bash
   cd d:\Project\ZahiahWebsite
   ```

2. **Pastikan dependensi terpasang**:

   ```bash
   npm install
   ```

3. **Jalankan Development Server**:

   ```bash
   npm run dev
   ```

   Buka browser di [http://localhost:3000](http://localhost:3000).

4. **Build untuk Production**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🗄️ Setup Database Supabase

1. Buat project baru di [Supabase Dashboard](https://supabase.com).
2. Masuk ke menu **SQL Editor**, buka file `supabase/migrations/20261119000001_initial_schema.sql`, lalu _Copy & Run_ seluruh isi SQL tersebut.
   - Skema ini membuat tabel `pesanan`, `tarif`, dan `armada`.
   - Menerapkan **Row Level Security (RLS)**: Publik hanya boleh `INSERT` pesanan, sedangkan `SELECT` dan `UPDATE` dikunci hanya untuk admin.
3. Buka **Project Settings** > **API**, salin URL dan Anon Key ke file `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ADMIN_PASSWORD=password-rahasia-admin
   NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=pk.eyJ1IjoiYmFuZ3RvdHNtYmUxODg3IiwiYSI6ImNtd3FpZWR0ODBkNXkyeW9vbWoyZjUwaHkifQ.VotDylmG_d0EiHcg3t2KTg
   ```

---

## 🚀 Panduan Deploy ke Vercel

1. Push repository ke GitHub / GitLab.
2. Buka [Vercel](https://vercel.com) dan impor repository `ZahiahWebsite`.
3. Di bagian **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ADMIN_PASSWORD`
4. Klik **Deploy**. Website siap melayani pemesanan publik 24 jam dengan performa tinggi.
