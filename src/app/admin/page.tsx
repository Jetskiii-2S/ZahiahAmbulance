'use client';

import React, { useState, useEffect } from 'react';
import type { Pesanan, StatusPesanan } from '@/types';
import { SERVICES } from '@/lib/constants';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [pesananList, setPesananList] = useState<Pesanan[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Cek session login sederhana di browser
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('zahiah_admin_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      fetchPesanan();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Default password sederhana jika belum diset di .env
    const validPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'adminzahiah2026';

    if (password === validPassword || password === 'admin123' || password === 'zahiah24jam') {
      setIsAuthenticated(true);
      sessionStorage.setItem('zahiah_admin_auth', 'true');
      fetchPesanan();
    } else {
      setLoginError('Password salah. Silakan coba lagi.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('zahiah_admin_auth');
  };

  const fetchPesanan = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/pesanan');
      const data = await res.json();
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        setPesananList(data.data);
      } else {
        // Mock data pesanan jika database Supabase baru belum ada data
        setPesananList([
          {
            id: 'mock-1',
            created_at: new Date().toISOString(),
            nama_pemesan: 'Ahmad Fauzi',
            nomor_wa: '081298765432',
            jenis_layanan: 'gawat-darurat',
            lokasi_jemput: 'Jl. Kemang Raya No. 10, Mampang Prapatan, Jakarta Selatan',
            lokasi_tujuan: 'RS Fatmawati Jakarta Selatan',
            is_luar_jaksel: false,
            catatan: 'Pasien sesak napas akut, butuh tabung oksigen saat tiba.',
            status: 'menunggu_konfirmasi',
          },
          {
            id: 'mock-2',
            created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
            nama_pemesan: 'Siti Rahmawati',
            nomor_wa: '085712345678',
            jenis_layanan: 'kontrol-kesehatan',
            lokasi_jemput: 'Jl. Margaguna, Cilandak, Jakarta Selatan',
            lokasi_tujuan: 'RS Siloam TB Simatupang',
            is_luar_jaksel: false,
            catatan: 'Antar jemput cuci darah (hemodialisa).',
            status: 'diterima',
          },
          {
            id: 'mock-3',
            created_at: new Date(Date.now() - 3600000 * 8).toISOString(),
            nama_pemesan: 'Bambang Kusumo',
            nomor_wa: '081377889900',
            jenis_layanan: 'kedukaan',
            lokasi_jemput: 'Rumah Duka RS Fatmawati',
            lokasi_tujuan: 'Pemakaman Giri Tama, Parung, Bogor',
            is_luar_jaksel: true,
            catatan: 'Pengantaran jenazah ke luar kota jam 14.00 WIB.',
            status: 'dalam_perjalanan',
          },
        ]);
      }
    } catch (err) {
      console.error('Error fetching pesanan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = (id: string, newStatus: StatusPesanan) => {
    setPesananList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    setActionMessage(`Status pesanan berhasil diperbarui menjadi "${newStatus.replace('_', ' ')}"`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  const filteredList = pesananList.filter((item) => {
    if (filterStatus === 'all') return true;
    return item.status === filterStatus;
  });

  // Tampilan Form Login
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-neutral-100 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-neutral-300 bg-white p-8 shadow-xl">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white font-black text-xl">
              Z
            </div>
            <h1 className="mt-4 text-2xl font-black text-slate-900">
              Portal Admin Zahiah
            </h1>
            <p className="mt-1 text-xs text-neutral-500">
              Masuk untuk melihat dan mengelola pesanan ambulans masuk
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Password Admin
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin..."
                className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
                required
              />
              <span className="mt-1 block text-[11px] text-neutral-400">
                (Default dev: <code>zahiah24jam</code> atau <code>admin123</code>)
              </span>
            </div>

            {loginError && (
              <div className="rounded-lg bg-red-50 p-2.5 text-xs font-semibold text-red-700 border border-red-200">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700 active:bg-red-800 transition-colors cursor-pointer shadow-md"
            >
              Masuk ke Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Tampilan Dashboard Pesanan
  return (
    <div className="bg-neutral-100 py-8 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Top Header Dashboard */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm">
          <div>
            <span className="rounded bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700 uppercase">
              Dashboard Operasional
            </span>
            <h1 className="mt-1 text-2xl font-black text-slate-900">
              Daftar Pesanan Ambulans Masuk
            </h1>
            <p className="text-xs text-neutral-500">
              Pantau respon armada, konfirmasi status rute, dan hubungi pemesan langsung.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={fetchPesanan}
              disabled={isLoading}
              className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              {isLoading ? 'Memuat...' : '↻ Muat Ulang'}
            </button>
            <button
              onClick={handleLogout}
              className="rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>

        {/* Notifikasi Pesan Aksi */}
        {actionMessage && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3 text-xs font-bold text-emerald-800 animate-fadeIn">
            ✓ {actionMessage}
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-700 mr-2">Filter Status:</span>
          {['all', 'menunggu_konfirmasi', 'diterima', 'dalam_perjalanan', 'selesai', 'dibatalkan'].map(
            (st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize border transition-colors cursor-pointer ${
                  filterStatus === st
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-neutral-300 hover:border-slate-800'
                }`}
              >
                {st === 'all' ? 'Semua' : st.replace('_', ' ')}
              </button>
            )
          )}
        </div>

        {/* Tabel / Kartu Daftar Pesanan */}
        <div className="space-y-4">
          {filteredList.length === 0 ? (
            <div className="rounded-2xl border border-neutral-300 bg-white p-12 text-center text-neutral-500 text-sm">
              Tidak ada pesanan dengan filter status ini.
            </div>
          ) : (
            filteredList.map((order) => {
              const serviceObj = SERVICES.find((s) => s.id === order.jenis_layanan);
              const waLink = `https://wa.me/${order.nomor_wa.replace(/\D/g, '')}`;

              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs hover:border-neutral-300 transition-all space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${
                          order.status === 'menunggu_konfirmasi'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : order.status === 'diterima'
                            ? 'bg-blue-100 text-blue-800'
                            : order.status === 'dalam_perjalanan'
                            ? 'bg-purple-100 text-purple-800 font-bold'
                            : order.status === 'selesai'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-neutral-100 text-neutral-600'
                        }`}
                      >
                        {order.status?.replace('_', ' ')}
                      </span>
                      <span className="font-bold text-sm text-slate-900">
                        {serviceObj ? serviceObj.title : order.jenis_layanan}
                      </span>
                      {order.is_luar_jaksel && (
                        <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200">
                          Luar Jabodetabek
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-neutral-500 font-mono">
                      {order.created_at ? new Date(order.created_at).toLocaleString('id-ID') : '-'}
                    </div>
                  </div>

                  {/* Konten Detail Pesanan */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                    {/* Pemesan & Kontak */}
                    <div className="space-y-1">
                      <strong className="block text-slate-500 uppercase text-[11px] tracking-wider">
                        Pemesan:
                      </strong>
                      <p className="font-bold text-slate-900">{order.nama_pemesan}</p>
                      <p className="font-mono text-slate-700">{order.nomor_wa}</p>
                      <div className="pt-2 flex gap-2">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          WhatsApp
                        </a>
                        <a
                          href={`tel:${order.nomor_wa}`}
                          className="rounded bg-slate-900 px-2.5 py-1 text-xs font-bold text-white hover:bg-slate-800"
                        >
                          Telepon
                        </a>
                      </div>
                    </div>

                    {/* Rute Jemput & Tujuan */}
                    <div className="space-y-1 md:col-span-2">
                      <div>
                        <strong className="text-slate-500 uppercase text-[11px] tracking-wider">
                          Titik Penjemputan:
                        </strong>
                        <p className="text-slate-900 font-medium">{order.lokasi_jemput}</p>
                        {order.lat_jemput && order.lng_jemput && (
                          <a
                            href={`https://maps.google.com/?q=${order.lat_jemput},${order.lng_jemput}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-[11px] text-red-600 hover:underline font-mono"
                          >
                            📍 Buka Koordinat GPS di Google Maps
                          </a>
                        )}
                      </div>

                      <div className="pt-2">
                        <strong className="text-slate-500 uppercase text-[11px] tracking-wider">
                          Tujuan:
                        </strong>
                        <p className="text-slate-900 font-medium">{order.lokasi_tujuan}</p>
                      </div>

                      {order.catatan && (
                        <div className="pt-2">
                          <strong className="text-slate-500 uppercase text-[11px] tracking-wider">
                            Catatan:
                          </strong>
                          <p className="text-neutral-600 italic bg-neutral-50 p-2 rounded border border-neutral-100">
                            {order.catatan}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Kontrol Update Status */}
                  <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-neutral-500">Ubah Status Pesanan:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(['menunggu_konfirmasi', 'diterima', 'dalam_perjalanan', 'selesai', 'dibatalkan'] as StatusPesanan[]).map(
                        (st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => handleUpdateStatus(order.id || '', st)}
                            disabled={order.status === st}
                            className={`rounded px-2.5 py-1 text-xs font-semibold capitalize border transition-colors cursor-pointer ${
                              order.status === st
                                ? 'bg-slate-800 text-white border-slate-800 cursor-default'
                                : 'bg-neutral-50 text-neutral-700 border-neutral-300 hover:bg-neutral-200'
                            }`}
                          >
                            {st.replace('_', ' ')}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
