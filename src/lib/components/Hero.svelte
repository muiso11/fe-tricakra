<script lang="ts">
  import { COMPANY, buildWhatsAppUrl } from '../config'

  const STATS = [
    { label: 'SKU ATK & Kertas', value: '335+' },
    { label: 'Melayani Grosir', value: 'B2B' },
    { label: 'Invoice Resmi', value: 'CV' },
  ]

  const heroWAMessage = `Halo ${COMPANY.name}, saya ingin bertanya tentang produk ATK dan kertas HVS. Mohon informasi harga dan ketersediaan stok, terima kasih.`
</script>

<section
  class="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-800 text-white"
>
  <div class="max-w-5xl mx-auto text-center">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs font-semibold mb-6 uppercase tracking-wider">
      Distributor Resmi &amp; Supplier B2B
    </div>

    <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
      {COMPANY.name}
    </h1>
    <p class="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
      Gudang &amp; Distributor Kertas HVS dan jual kertas Bekasi &amp; Jabodetabek.
      Lengkap kebutuhan alat tulis kantor dengan harga grosir dan stok stabil untuk
      bisnis Anda.
    </p>

    <div class="flex flex-col sm:flex-row gap-3 justify-center">
      <a
        href={buildWhatsAppUrl(heroWAMessage)}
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
        Hubungi via WhatsApp
      </a>
      <a
        href="#katalog"
        class="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/20 text-white rounded-lg font-semibold hover:bg-white/10 transition"
      >
        Lihat Katalog
      </a>
    </div>

    <!-- B2B highlight strip -->
    <div class="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
      {#each STATS as stat}
        <div class="bg-white/5 border border-white/10 rounded-lg p-4">
          <div class="text-emerald-400 font-bold text-xl">{stat.value}</div>
          <div class="text-xs text-slate-400 mt-1">{stat.label}</div>
        </div>
      {/each}
    </div>

    <!-- Brand strip -->
    <div class="mt-12 flex flex-wrap justify-center gap-6 sm:gap-8 opacity-60">
      {#each COMPANY.brands as brand}
        <span
          class="text-xs font-medium text-slate-400 uppercase tracking-wider opacity-80"
          >{brand}</span
        >
      {/each}
    </div>
  </div>
</section>
