<script lang="ts">
  import { COMPANY, buildWhatsAppUrl } from '../config'

  const WA_MESSAGE = encodeURIComponent(
    `Halo ${COMPANY.name}, saya ingin memesan produk ATK dan kertas HVS. Mohon informasi harga dan ketersediaan stok, terima kasih.`,
  )
  const WA_URL = buildWhatsAppUrl(WA_MESSAGE)
  const steps = [
    { no: 1, title: 'Kirim Daftar Kebutuhan', desc: 'Isi daftar barang ATK & kertas HVS yang dibutuhkan via form atau WhatsApp kami.' },
    { no: 2, title: 'Terima Penawaran', desc: 'Kami akan memberikan penawaran harga grosir yang transparan dan kompetitif.' },
    { no: 3, title: 'Pengiriman', desc: 'Barang dikirim cepat ke lokasi Anda dengan stok stabil dan terjamin.' },
  ]
</script>

<!-- Proses Pemesanan B2B — light section, visually separated from the dark footer -->
<section id="cara-pesan" class="bg-slate-50 border-t border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
  <div class="max-w-5xl mx-auto">
    <div class="text-center mb-12">
      <h6 class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Cara Pemesanan</h6>
      <h2 class="text-2xl font-bold text-slate-900 mb-3">Proses Pemesanan B2B</h2>
      <p class="text-slate-600">Tiga langkah mudah untuk pengadaan kertas HVS &amp; ATK kantor Anda.</p>
    </div>

    <div class="relative max-w-5xl mx-auto mt-12">
      <div class="hidden md:block absolute top-6 left-[16.67%] right-[16.67%] h-0.5 bg-slate-200"></div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {#each steps as step}
          <div class="relative flex flex-col items-center text-center">
            <div class="w-12 h-12 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center ring-4 ring-slate-50 relative z-10">
              {step.no}
            </div>
            <h3 class="mt-4 text-base font-semibold text-slate-900">{step.title}</h3>
            <p class="mt-2 text-sm text-slate-600 max-w-xs mx-auto">{step.desc}</p>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<footer class="bg-slate-900 text-slate-300 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
    <!-- Column 1: Company -->
    <div>
      <h3 class="text-white font-semibold text-lg mb-2">{COMPANY.name}</h3>
      <p class="text-slate-400 text-sm leading-relaxed">
        Gudang kertas dan distributor kertas HVS (A4, F4, A3), continuous form,
        serta supplier ATK kantor grosir yang melayani jual kertas Bekasi,
        Cikarang, dan Jabodetabek.
      </p>
      <p class="text-slate-500 text-xs mt-3 leading-relaxed">
        CV Tricakra Utama adalah gudang kertas dan distributor kertas HVS
        terpercaya yang menyediakan kertas HVS A4, F4, dan A3, continuous form,
        serta berbagai perlengkapan ATK kantor dengan harga grosir. Kami
        melayani jual kertas Bekasi, Cikarang, dan seluruh Jabodetabek untuk
        kebutuhan B2B dan grosir.
      </p>
      {#if COMPANY.shopeeUrl}
        <a
          href={COMPANY.shopeeUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="text-emerald-400 hover:text-emerald-300 hover:underline text-sm mt-2 inline-block flex items-center gap-1"
        >
          Toko Resmi Shopee &rarr;
        </a>
      {/if}
    </div>

    <!-- Column 2: Address -->
    <div>
      <h3 class="text-white font-semibold mb-2">Alamat</h3>
      <p class="text-slate-400 text-sm leading-relaxed">{COMPANY.address}</p>
      {#if COMPANY.gmapsUrl}
        <a
          href={COMPANY.gmapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="text-emerald-400 hover:text-emerald-300 hover:underline text-sm mt-2 inline-block"
        >
          Lihat di Google Maps &rarr;
        </a>
      {/if}
    </div>

    <!-- Column 3: Hours -->
    <div>
      <h3 class="text-white font-semibold mb-2">Jam Operasional</h3>
      {#each COMPANY.hours.split(' | ') as hour}
        <p class="text-slate-400 text-sm leading-relaxed">{hour}</p>
      {/each}
    </div>
  </div>

  <div class="border-t border-slate-800 mt-10 pt-6 text-center">
    <p class="text-xs text-slate-500">
      &copy; {new Date().getFullYear()} CV Tricakra Utama. Hak cipta dilindungi.
    </p>
  </div>
</footer>

<!-- Floating WhatsApp button -->
<a
  href={WA_URL}
  target="_blank"
  rel="noopener noreferrer"
  class="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-green-500 text-white rounded-full shadow-xl hover:bg-green-600 transition transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
  aria-label="Chat WhatsApp"
>
  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path
      d="M20.543 4.363c-.676-1.584-2.36-2.73-4.274-2.73h-6.538c-1.914 0-3.598 1.146-4.274 2.73l-2.37 5.394c-.676 1.584-.382 3.43.792 4.704l5.744 6.456c1.174 1.274 3.018 1.578 4.704.792l5.394-2.37c1.274-.676 3.12-.97 4.704-.792l2.37-5.394c1.176-2.604-.584-5.526-3.19-6.068zM1.5 12c0-5.8 4.69-10.5 10.5-10.5S22.5 6.2 22.5 12c0 4.46-2.84 8.21-6.82 9.6v-6.16c0-2.76-2.24-5-5-5s-5 2.24-5 5v6.16C4.34 20.21 1.5 16.46 1.5 12z"
    />
  </svg>
  Chat WA
</a>
