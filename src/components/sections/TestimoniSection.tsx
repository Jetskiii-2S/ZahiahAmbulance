import React from 'react';

export default function TestimoniSection() {
  const contohTestimoni = [
    {
      id: 1,
      nama: 'Bpk. Hendra K.',
      wilayah: 'Cilandak, Jakarta Selatan',
      layanan: 'Kontrol Kesehatan Rutin',
      kutipan:
        'Sangat terbantu untuk mengantar ayah yang pasca stroke kontrol ke RS Fatmawati. Tim sangat sabar membantu tandu dari lantai 2 sampai masuk mobil dengan aman.',
    },
    {
      id: 2,
      nama: 'Ibu Ratna S.',
      wilayah: 'Kebayoran Baru, Jakarta Selatan',
      layanan: 'Gawat Darurat Medis',
      kutipan:
        'Respon cepat saat dini hari ibu saya mengalami sesak napas. Oksigen langsung terpasang di ambulans dan segera sampai di IGD. Terima kasih Zahiah Ambulance.',
    },
    {
      id: 3,
      nama: 'Keluarga Bpk. Wibowo',
      wilayah: 'Tebet ke Solo (Jawa Tengah)',
      layanan: 'Kedukaan Antar Kota',
      kutipan:
        'Pengantaran almarhum kakek ke pemakaman keluarga di Solo berjalan lancar, khidmat, dan tepat waktu. Sopir mengemudi dengan sangat hati-hati.',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">      
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Pengalaman Pelanggan
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kepercayaan Keluarga & Pasien
          </h2>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Dedikasi kami adalah menghadirkan ketenangan, rasa aman, dan respon tepat di saat keluarga Anda paling membutuhkan.
          </p>
        </div>

        {/* Grid Kartu Testimoni Contoh */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {contohTestimoni.map((t) => (
            <div
              key={t.id}
              className="relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
            >
              <div>
                {/* Tanda kutip simpel */}
                <div className="text-red-600 font-serif text-3xl leading-none">“</div>
                <p className="mt-2 text-sm text-neutral-700 italic leading-relaxed">
                  {t.kutipan}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100">
                <span className="block text-sm font-bold text-slate-900">
                  {t.nama}
                </span>
                <span className="block text-xs text-neutral-500">
                  {t.wilayah} • <strong className="text-red-700 font-medium">{t.layanan}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
