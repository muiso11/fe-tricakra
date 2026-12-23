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

<div
  id="cara-pesan"
  class="border-t border-slate-200 bg-slate-900 text-slate-200"
>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <!-- 3-step order flow -->
    <div class="max-w-2xl mx-auto mb-12">
      <h2 class="text-lg font-bold text-white mb-8 text-center uppercase tracking-wider text-sm">
        Proses Pemesanan B2B
      </h2>
      <div class="flex flex-col sm:flex-row gap-8 items-center justify-center">
        {#each steps as step, idx}
          <div class="flex flex-col items-center gap-3 w-full sm:w-auto">
            <div class="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/30">
              {step.no}
            </div>
            <div class="text-center">
              <div class="font-semibold text-white text-sm">{step.title}</div>
              <div class="text-xs text-slate-400 leading-relaxed mt-1">{step.desc}</div>
            </div>
            {#if idx < steps.length - 1}
              <div class="w-full sm:w-16 h-px bg-slate-700 mx-auto sm:mx-0"></div>
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <!-- Footer info -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 text-sm">
      <div>
        <h3 class="text-white font-semibold mb-3">{COMPANY.name}</h3>
        <p class="text-slate-400 leading-relaxed">
          Distributor Kertas HVS &amp; Supplier ATK Kantor terpercaya.
        </p>
      </div>
      <div>
        <h3 class="text-white font-semibold mb-3">Alamat</h3>
        <p class="text-slate-400 leading-relaxed">
          {COMPANY.address}
          {#if COMPANY.gmapsUrl}
            <br />
            <a
              href={COMPANY.gmapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="text-emerald-400 hover:text-emerald-300 hover:underline text-sm mt-1 inline-block"
              >Lihat di Google Maps &rarr;</a
            >
          {/if}
        </p>
      </div>
      <div>
        <h3 class="text-white font-semibold mb-3">Jam Operasional</h3>
        <p class="text-slate-400 leading-relaxed">
          {COMPANY.hours}
        </p>
        {#if COMPANY.shopeeUrl}
          <a
            href={COMPANY.shopeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="text-emerald-400 hover:text-emerald-300 hover:underline text-sm mt-1 inline-block"
            >Toko Resmi Shopee &rarr;</a
          >
        {/if}
      </div>
    </div>

    <div class="border-t border-slate-800 pt-6 text-center">
      <p class="text-xs text-slate-500">
        &copy; {new Date().getFullYear()} CV Tricakra Utama. Hak cipta dilindungi.
      </p>
    </div>
  </div>
</div>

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
