import type { Metadata } from 'next'
import { SITE_URL, CONTACT } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi – Sarau Luxury',
  description: 'Kebijakan privasi Sarau Luxury: data yang kami kumpulkan lewat formulir, cookie analitik (Google Tag Manager, GA4, Vercel Analytics), dan cara menghubungi kami.',
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: {
    title: 'Kebijakan Privasi – Sarau Luxury',
    description: 'Kebijakan privasi Sarau Luxury: data yang kami kumpulkan, cookie analitik, dan cara menghubungi kami.',
    url: `${SITE_URL}/privacy`,
    images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'Sarau Luxury – Kebijakan Privasi' }],
  },
}

const h2 = 'font-display text-xl font-bold text-bark mb-3'

export default function PrivacyPage() {
  return (
    <>
      <section className="pt-36 pb-12 gradient-forest relative overflow-hidden noise-overlay">
        <div className="container-tight relative z-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream mb-3">Kebijakan Privasi</h1>
          <p className="text-cream/80 text-sm">Terakhir diperbarui: 3 Desember 2026</p>
        </div>
      </section>
      <section className="bg-cream py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8 space-y-10 text-earth/80 leading-relaxed">
          <div>
            <h2 className={h2}>Data yang kami kumpulkan</h2>
            <p className="mb-3">Saat kamu mengisi formulir kontak, booking, atau unduh company profile, kami menerima:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Nama, nama perusahaan, alamat email, dan nomor telepon.</li>
              <li>Jenis layanan, perkiraan jumlah peserta, dan isi pesan.</li>
            </ul>
            <p className="mt-3">
              Data ini dipakai untuk membalas permintaan dan menyiapkan penawaran. Notifikasi dikirim ke tim kami lewat WhatsApp (Fonnte)
              dan email (Resend). Kami tidak menjual data kamu ke pihak lain.
            </p>
          </div>
          <div>
            <h2 className={h2}>Cookie dan analitik</h2>
            <p className="mb-3">Saat pertama membuka situs, banner cookie meminta pilihanmu:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Esensial: selalu aktif agar situs berfungsi, termasuk menyimpan pilihan cookie kamu di browser.</li>
              <li>Analitik: Google Tag Manager dan Google Analytics 4 mencatat halaman yang dibuka, perangkat, dan perkiraan lokasi. Aktif hanya jika kamu memilih &quot;Terima Semua&quot;, atau jika kamu berada di luar wilayah yang mewajibkan persetujuan.</li>
              <li>Vercel Analytics dan Speed Insights: statistik kunjungan dan performa halaman.</li>
            </ul>
            <p className="mt-3">Kamu bisa menghapus cookie kapan saja lewat pengaturan browser. Iklan dan personalisasi iklan tidak kami aktifkan.</p>
          </div>
          <div>
            <h2 className={h2}>Kontak</h2>
            <p>
              Pertanyaan privasi atau permintaan penghapusan data: <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-2">{CONTACT.email}</a> atau WhatsApp{' '}
              <a href={`https://wa.me/${CONTACT.phone1Wa}`} className="text-forest underline underline-offset-2">{CONTACT.phone1}</a>. Alamat: {CONTACT.address}. Jam layanan: {CONTACT.hours}.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
