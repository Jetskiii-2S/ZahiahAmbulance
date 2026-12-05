
'use client';

import React, { useState } from 'react';

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const faqs: FaqItem[] = [
    {
      q: 'Apakah menyediakan layanan ambulans gratis?',
      a: 'Ya. Kami memiliki kepedulian terhadap masyarakat yang membutuhkan bantuan, khususnya kaum dhuafa, anak yatim piatu, dan fakir miskin. Dalam kondisi tertentu, pelayanan dapat diberikan secara gratis berdasarkan kebijakan dan kesediaan organisasi atau pengemudi ambulans yang bertugas. Ketersediaan layanan gratis tidak bersifat otomatis dan perlu dikonfirmasikan terlebih dahulu.',
    },
    {
      q: 'Berapa lama estimasi armada tiba di lokasi penjemputan?',
      a: 'Estimasi kedatangan bergantung pada jarak organisasi ambulans mitra yang ditugaskan, kondisi lalu lintas, ketersediaan armada, serta kondisi jalan menuju lokasi. Setelah permintaan dikonfirmasi, tim kami akan melakukan koordinasi dengan organisasi mitra terdekat dan menyampaikan estimasi kedatangan berdasarkan informasi yang tersedia. Kami mengutamakan penyampaian estimasi yang realistis daripada memberikan janji waktu yang tidak dapat dipastikan.',
    },
    {
      q: 'Bagaimana sistem Zahiah Ambulance?',
      a: 'Zahiah Ambulance bekerja sama dengan berbagai organisasi ambulans di wilayah Jabodetabek. Ketika terdapat permintaan layanan, kami akan mengoordinasikan penugasan kepada organisasi mitra yang memiliki armada terdekat dan tersedia untuk menjangkau lokasi pasien. Dengan demikian, pelayanan tidak hanya bergantung pada satu organisasi atau satu titik operasional.',
    },
    {
      q: 'Apakah Zahiah Ambulance melayani seluruh wilayah Jabodetabek?',
      a: 'Kami mengupayakan jangkauan pelayanan di wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi melalui jaringan organisasi ambulans mitra. Namun, ketersediaan armada bergantung pada lokasi, jadwal operasional, serta kesiapan organisasi mitra di wilayah tersebut. Untuk memastikan jangkauan layanan, silakan hubungi tim kami dengan menyertakan alamat penjemputan.',
    },
    {
      q: 'Apakah ambulans yang datang merupakan armada milik Zahiah Ambulance?',
      a: 'Tidak selalu. Armada yang bertugas dapat berasal dari organisasi ambulans mitra yang tergabung dalam jaringan kolaborasi Zahiah Ambulance. Identitas organisasi atau pihak yang bertugas dapat dikonfirmasikan kepada pelanggan sebelum pelayanan dilaksanakan.',
    },
    {
      q: 'Bagaimana sistem pembayaran layanan ambulans?',
      a: 'Pembayaran dilakukan melalui satu pintu, yaitu melalui Zahiah Ambulance sebagai pihak yang mengoordinasikan pemesanan. Besaran biaya akan diinformasikan dan disepakati terlebih dahulu sebelum pelayanan dilaksanakan. Administrasi pembayaran dikelola secara terpusat, kemudian dikoordinasikan secara internal dengan organisasi ambulans mitra yang bertugas.',
    },
    {
      q: 'Apakah semua jenis pemesanan bisa mendapatkan layanan gratis?',
      a: 'Tidak. Kebijakan pelayanan gratis yang dikoordinasikan melalui jaringan mitra memiliki cakupan tertentu, yaitu penjemputan pasien gawat darurat, penghantaran jenazah selama wilayah tujuan dapat dikoordinasikan dengan organisasi ambulans setempat, dan transportasi pasien untuk keperluan kontrol atau pemeriksaan medis. Pelaksanaannya tetap bergantung pada kondisi lapangan, ketersediaan armada, dan kebijakan organisasi atau pengemudi yang bertugas.',
    },
    {
      q: 'Apakah layanan penghantaran jenazah dapat dilakukan ke luar kota?',
      a: 'Kami dapat membantu mengoordinasikan permintaan penghantaran jenazah ke luar wilayah Jabodetabek sesuai jangkauan dan kesediaan organisasi mitra. Untuk perjalanan jarak jauh, rute, biaya, fasilitas kendaraan, serta kebutuhan pendamping keluarga akan dikonfirmasikan terlebih dahulu sebelum pemesanan disetujui.',
    },
    {
      q: 'Apakah keluarga pasien diperbolehkan ikut mendampingi di dalam ambulans?',
      a: 'Pada umumnya, keluarga dapat ikut mendampingi pasien selama kapasitas kabin dan kondisi operasional kendaraan memungkinkan. Jumlah pendamping akan disesuaikan dengan jenis armada, kebutuhan medis pasien, dan kebijakan organisasi yang bertugas.',
    },
    {
      q: 'Apakah bisa memesan ambulans untuk jadwal kontrol rutin di hari berikutnya?',
      a: 'Tentu. Kami menerima permintaan transportasi pasien untuk keperluan kontrol rutin, hemodialisa, rawat jalan, maupun kebutuhan medis terjadwal lainnya. Kami menyarankan pemesanan dilakukan minimal satu hari sebelumnya agar tim dapat mengoordinasikan armada dan jadwal organisasi mitra.',
    },
    {
      q: 'Apakah Zahiah Ambulance menyediakan layanan standby untuk acara atau kegiatan tertentu?',
      a: 'Kami dapat membantu mengoordinasikan kebutuhan ambulans standby untuk kegiatan olahraga, konser, gathering, acara perusahaan, maupun kegiatan masyarakat. Ketersediaan armada, tenaga medis, durasi penugasan, dan biaya akan disesuaikan dengan kebutuhan acara serta kesiapan organisasi mitra.',
    },
    {
      q: 'Bagaimana jika armada mitra yang dituju ternyata tidak tersedia?',
      a: 'Tim Zahiah Ambulance akan berupaya mencari alternatif organisasi mitra lain yang berada di sekitar lokasi dan memiliki ketersediaan armada. Apabila tidak ditemukan armada yang memungkinkan untuk bertugas, kami akan menyampaikan kondisi tersebut kepada pelanggan secara transparan.',
    },

    // Tambahan rekomendasi dari GPT

    {
      q: 'Apakah pembayaran dilakukan kepada pengemudi atau organisasi ambulans yang datang?',
      a: 'Seluruh administrasi pembayaran pemesanan yang dikoordinasikan melalui Zahiah Ambulance mengikuti informasi pembayaran resmi yang diberikan oleh tim kami. Pelanggan tidak perlu melakukan pembayaran tambahan kepada pihak lain di luar biaya yang telah disepakati, kecuali terdapat perubahan biaya yang telah dikomunikasikan dan disetujui sebelumnya.',
    },
    {
      q: 'Bagaimana cara memastikan organisasi ambulans yang bertugas?',
      a: 'Sebelum penjemputan, pelanggan dapat meminta informasi mengenai identitas organisasi mitra, nomor kontak petugas, serta estimasi kedatangan armada. Informasi tersebut disampaikan melalui saluran komunikasi Zahiah Ambulance agar pelanggan dan keluarga memperoleh kepastian mengenai pihak yang akan memberikan pelayanan.',
    },
    {
      q: 'Apakah Zahiah Ambulance merupakan layanan gawat darurat rumah sakit?',
      a: 'Zahiah Ambulance merupakan layanan koordinasi transportasi ambulans, bukan pengganti instalasi gawat darurat rumah sakit atau layanan pertolongan medis darurat. Untuk kondisi yang mengancam nyawa, segera hubungi layanan darurat medis setempat sembari menghubungi kami untuk kebutuhan transportasi ambulans.',
    },
  ];

  // Menentukan jumlah FAQ yang ditampilkan
  const visibleFaqs = showAll ? faqs : faqs.slice(0, 4);
  const remainingFaqs = faqs.length - 4;

  const toggleShowAll = () => {
    if (showAll && openIndex !== null && openIndex >= 4) {
      setOpenIndex(null);
    }

    setShowAll(!showAll);
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 bg-white border-b border-neutral-200"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Tanya Jawab
          </span>

          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>

          <p className="mt-3 text-sm sm:text-base text-neutral-600">
            Informasi penting seputar kesiapan operasional, waktu penjemputan, dan prosedur layanan.
          </p>
        </div>

        {/* Accordion FAQ */}
        <div className="mt-10 space-y-3.5">
          {visibleFaqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between p-5 text-left font-bold text-slate-900 hover:bg-neutral-50 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base pr-4">
                    {faq.q}
                  </span>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-transform ${
                      isOpen
                        ? 'rotate-180 bg-red-100 text-red-700'
                        : ''
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-neutral-100 bg-neutral-50/70 p-5 text-sm text-neutral-700 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Show More / Show Less Button */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={toggleShowAll}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition-all hover:border-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer"
            aria-expanded={showAll}
          >
            {showAll
              ? 'Tampilkan Lebih Sedikit'
              : `Lihat Pertanyaan Lainnya (${remainingFaqs})`}

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className={`h-4 w-4 transition-transform ${
                showAll ? 'rotate-180' : ''
              }`}
            >
              <path
                fillRule="evenodd"
                d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
