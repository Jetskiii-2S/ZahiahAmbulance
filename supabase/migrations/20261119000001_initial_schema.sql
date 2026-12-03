-- ====================================================================
-- SKEMA DATABASE ZAHIAH AMBULANCE (Supabase PostgreSQL)
-- ====================================================================

-- 1. TABEL PESANAN
CREATE TABLE IF NOT EXISTS public.pesanan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    nama_pemesan TEXT NOT NULL,
    nomor_wa TEXT NOT NULL,
    jenis_layanan TEXT NOT NULL CHECK (jenis_layanan IN ('gawat-darurat', 'kontrol-kesehatan', 'kedukaan', 'standby-event')),
    lokasi_jemput TEXT NOT NULL,
    lat_jemput NUMERIC,
    lng_jemput NUMERIC,
    lokasi_tujuan TEXT NOT NULL,
    is_luar_jaksel BOOLEAN NOT NULL DEFAULT false,
    catatan TEXT,
    status TEXT NOT NULL DEFAULT 'menunggu_konfirmasi' CHECK (status IN ('menunggu_konfirmasi', 'diterima', 'dalam_perjalanan', 'selesai', 'dibatalkan')),
    ip_address TEXT
);

-- Indexing untuk pencarian cepat
CREATE INDEX IF NOT EXISTS idx_pesanan_created_at ON public.pesanan (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pesanan_status ON public.pesanan (status);
CREATE INDEX IF NOT EXISTS idx_pesanan_jenis_layanan ON public.pesanan (jenis_layanan);

-- 2. TABEL TARIF (Estimasi & Master Tarif)
CREATE TABLE IF NOT EXISTS public.tarif (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    kode_layanan TEXT NOT NULL UNIQUE,
    nama_layanan TEXT NOT NULL,
    tarif_dasar TEXT NOT NULL,
    satuan TEXT,
    keterangan TEXT,
    urutan INT NOT NULL DEFAULT 0
);

-- 3. TABEL ARMADA (Informasi Armada Siaga)
CREATE TABLE IF NOT EXISTS public.armada (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    nama_unit TEXT NOT NULL,
    plat_nomor TEXT,
    jenis_unit TEXT NOT NULL,
    fasilitas TEXT[] DEFAULT '{}',
    foto_key TEXT,
    status_siaga BOOLEAN NOT NULL DEFAULT true,
    urutan INT NOT NULL DEFAULT 0
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

ALTER TABLE public.pesanan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tarif ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.armada ENABLE ROW LEVEL SECURITY;

-- Aturan Tabel Pesanan:
-- 1. Publik (anon) & Authenticated BISA INSERT pesanan baru
CREATE POLICY "Publik dapat membuat pesanan"
    ON public.pesanan
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- 2. Hanya admin (authenticated / service_role) yang boleh melihat pesanan
CREATE POLICY "Admin dapat melihat semua pesanan"
    ON public.pesanan
    FOR SELECT
    TO authenticated
    USING (true);

-- 3. Hanya admin (authenticated / service_role) yang boleh update status pesanan
CREATE POLICY "Admin dapat mengupdate pesanan"
    ON public.pesanan
    FOR UPDATE
    TO authenticated
    USING (true);

-- Aturan Tabel Tarif:
-- Publik dapat melihat daftar tarif, hanya authenticated yang bisa mengubah
CREATE POLICY "Publik dapat melihat tarif"
    ON public.tarif
    FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Admin dapat mengelola tarif"
    ON public.tarif
    FOR ALL
    TO authenticated
    USING (true);

-- Aturan Tabel Armada:
-- Publik dapat melihat daftar armada, hanya authenticated yang bisa mengubah
CREATE POLICY "Publik dapat melihat armada"
    ON public.armada
    FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Admin dapat mengelola armada"
    ON public.armada
    FOR ALL
    TO authenticated
    USING (true);

-- ====================================================================
-- DATA AWAL (SEED PLACEHOLDERS)
-- ====================================================================

INSERT INTO public.tarif (kode_layanan, nama_layanan, tarif_dasar, satuan, keterangan, urutan)
VALUES
    ('gawat-darurat', 'Gawat Darurat Jakarta Selatan', 'Mulai Rp 450.000*', 'per rujukan', 'Prioritas respon darurat, termasuk tabung oksigen & alat resusitasi dasar', 1),
    ('kontrol-kesehatan', 'Antar-Jemput Pasien / Kontrol', 'Mulai Rp 350.000*', 'per trip', 'Cocok untuk jadwal kontrol RS, fisioterapi, hemodialisa', 2),
    ('kedukaan', 'Kedukaan / Jenazah Dalam Kota', 'Mulai Rp 500.000*', 'per rute', 'Pelayanan pemakaman area Jakarta Selatan', 3),
    ('kedukaan-antar-kota', 'Kedukaan / Jenazah Antar Kota', 'Rp 12.000 - Rp 18.000*', 'per km', 'Kalkulasi jarak tempuh keluar kota / provinsi', 4),
    ('standby-event', 'Standby Medis Event', 'Mulai Rp 1.500.000*', 'per shift', 'Unit siap siaga di lokasi event bersama paramedis', 5)
ON CONFLICT (kode_layanan) DO NOTHING;

INSERT INTO public.armada (nama_unit, plat_nomor, jenis_unit, fasilitas, foto_key, status_siaga, urutan)
VALUES
    ('Unit Ambulans Emergency Alpha', 'B 1234 SXX (Contoh)', 'Toyota HiAce / Hyundai Staria Emergency', ARRAY['Stretcher Otomatis', 'Tabung Oksigen & Regulator', 'Suction Pump', 'AED / Defibrillator Portable', 'First Aid Trauma Kit'], 'armada_emergency_1', true, 1),
    ('Unit Ambulans Pasien Beta', 'B 5678 SXX (Contoh)', 'Daihatsu Gran Max Medis Standar', ARRAY['Stretcher Medis', 'Kursi Roda Lipat', 'Oksigen Portabel', 'P3K Standar'], 'armada_pasien_1', true, 2),
    ('Unit Ambulans Jenazah Gamma', 'B 9012 SXX (Contoh)', 'Armada Khusus Kedukaan / Jenazah', ARRAY['Keranda / Brankar Khusus', 'Pendingin / Box Jenazah', 'Kapasitas Keluarga 2 Orang'], 'armada_jenazah_1', true, 3)
ON CONFLICT DO NOTHING;
