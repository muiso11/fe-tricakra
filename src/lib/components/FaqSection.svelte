<section id="faq" class="py-16 px-4 sm:px-6 lg:px-8 bg-white">
  <div class="max-w-4xl mx-auto">
    <div class="text-center mb-12">
      <h6 class="text-xs font-semibold uppercase tracking-wider text-emerald-500 mb-2">
        Pertanyaan Umum
      </h6>
      <h2 class="text-2xl font-bold text-slate-900 mb-3">FAQ — Gudang &amp; Distributor Kertas</h2>
      <p class="text-slate-600">
        Semua yang perlu Anda ketahui tentang pembelian kertas HVS &amp; ATK
        kantor grosir dari CV Tricakra Utama.
      </p>
    </div>

    <div class="space-y-3">
      {#each faqs as faq}
        <details
          class="group border border-slate-200 rounded-lg overflow-hidden"
        >
          <summary
            class="flex items-center justify-between px-4 py-3 text-left font-semibold text-slate-900 cursor-pointer list-none focus:outline-none"
          >
            <span>{faq.q}</span>
            <svg
              class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </summary>
          <div class="px-4 pb-4 text-slate-600 text-sm leading-relaxed">
            {faq.a}
          </div>
        </details>
      {/each}
    </div>

    <div class="mt-10 text-center">
      <p class="text-slate-600 text-sm mb-3">
        Masih punya pertanyaan? Hubungi admin kami untuk penawaran dan ketersediaan stok.
      </p>
      <a
        href={waUrl()}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition"
      >
        <svg
          class="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M20.543 4.363c-.676-1.584-2.36-2.73-4.274-2.73h-6.538c-1.914 0-3.598 1.146-4.274 2.73l-2.37 5.394c-.676 1.584-.382 3.43.792 4.704l5.744 6.456c1.174 1.274 3.018 1.578 4.704.792l5.394-2.37c1.274-.676 3.12-.97 4.704-.792l2.37-5.394c1.176-2.604-.584-5.526-3.19-6.068zM1.5 12c0-5.8 4.69-10.5 10.5-10.5S22.5 6.2 22.5 12c0 4.46-2.84 8.21-6.82 9.6v-6.16c0-2.76-2.24-5-5-5s-5 2.24-5 5v6.16C4.34 20.21 1.5 16.46 1.5 12z"
          />
        </svg>
        Konsultasi via WhatsApp
      </a>
    </div>
  </div>
</section>

<script lang="ts">
  import { COMPANY, buildWhatsAppUrl } from '../config'

  const faqs = [
    {
      q: 'Apakah CV Tricakra Utama melayani pembelian kertas HVS grosir dan dus-dusan di Bekasi?',
      a: 'Ya. Kami adalah gudang kertas dan distributor kertas HVS (A4, F4, A3) yang melayani pembelian grosir dari satu dus ke atas untuk kantor, percetakan, dan reseller di Bekasi, Cikarang, dan seluruh Jabodetabek. Stok kami stabil dan siap dikirim.',
    },
    {
      q: 'Merek kertas HVS dan produk apa saja yang tersedia?',
      a: 'Kami menyediakan kertas HVS dari merek populer seperti SiDU, Paperline, IK Copy, Ekon Copy, dan ZAP, termasuk continuous form, kertas buram, serta berbagai perlengkapan ATK kantor lainnya. Hubungi admin untuk daftar lengkap dan ketersediaan stok terkini.',
    },
    {
      q: 'Bagaimana cara mendapatkan daftar harga grosir atau penawaran resmi (quotation) untuk perusahaan?',
      a: 'Silakan hubungi admin kami melalui tombol WhatsApp di halaman ini. Sertakan daftar produk yang dibutuhkan beserta estimasi jumlah, sehingga admin dapat menyusun quotation harga grosir yang transparan dan kompetitif untuk perusahaan Anda.',
    },
    {
      q: 'Area mana saja yang dilayani untuk pengiriman dari gudang kertas Bekasi?',
      a: 'Kami melayani pengiriman ke area Bekasi, Kabupaten Bekasi, Cikarang, dan seluruh Jabodetabek. Untuk area luar kota, kami juga memiliki opsi pengiriman via kargo/ekspedisi. Konsultasikan rute dan biaya pengiriman langsung dengan admin.',
    },
    {
      q: 'Apakah stok yang tertera "Tanya ke admin" masih bisa dipesan?',
      a: 'Ya, tetap bisa dipesan. Produk dengan status tersebut masih tersedia untuk order, namun ketersediaan stoknya perlu dikonfirmasi langsung ke admin, termasuk estimasi waktu restock jika stok sedang kosong.',
    },
    {
      q: 'Apakah bisa berbelanja untuk kebutuhan pengadaan rutin kantor atau instansi?',
      a: 'Ya, kami melayani pengadaan rutin B2B untuk perusahaan, sekolah, lembaga, dan percetakan. Kami siap menjadi mitra suplir kertas HVS dan ATK kantor grosir untuk kebutuhan operasional rutin Anda.',
    },
  ];

  function waUrl() {
    return buildWhatsAppUrl(
      `Halo ${COMPANY.name}, saya memiliki pertanyaan seputar pembelian kertas HVS dan ATK kantor grosir. Mohon informasi daftar harga grosir dan ketersediaan stok, terima kasih.`,
    );
  }
</script>
