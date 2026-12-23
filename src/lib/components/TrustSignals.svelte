<section id="keunggulan" class="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
  <div class="max-w-5xl mx-auto">
    <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
      <div>
        <h2 class="text-2xl font-bold text-slate-900">Kenapa Memilih Kami?</h2>
        <p class="text-slate-600 text-sm mt-1">
          Berkomitmen menjadi mitra bisnis Anda untuk kebutuhan ATK dan kertas
          HVS.
        </p>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each trustSignals as card}
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div class="w-10 h-10 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center mb-4">
            {@html card.iconHtml}
          </div>
          <h3 class="text-lg font-semibold text-slate-900 mb-2">
            {card.title}
          </h3>
          <p class="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<script lang="ts">
  const checkIconHtml = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
    </svg>
  `
  const globeIconHtml = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-1.353 3-9m0 18c-1.657 0-3-1.353-3-9m0 9a9 9 0 019-9"/>
    </svg>
  `
  const truckIconHtml = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7a2 2 0 012-2h20a2 2 0 012 2m-10 0H6.2a2 2 0 00-1.993 1.87L3.7 17.77a2 2 0 001.708 2.23h12.36c.67 0 1.19-.57 1.41-1.18l.02-.09z"/>
    </svg>
  `
  const boxIconHtml = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
    </svg>
  `

  const trustSignals = [
    {
      iconHtml: checkIconHtml,
      title: 'Badan Usaha Resmi CV',
      desc: 'Terpercaya sebagai mitra bisnis untuk kebutuhan ATK dan kertas HVS.',
    },
    {
      iconHtml: globeIconHtml,
      title: 'Harga Grosir & Transparan',
      desc: 'Harga kompetitif untuk pembelian besar tanpa biaya tersembunyi.',
    },
    {
      iconHtml: truckIconHtml,
      title: 'Pengiriman Cepat',
      desc: 'Distribusi tepat waktu ke lokasi Anda dengan pelayanan ramah.',
    },
    {
      iconHtml: boxIconHtml,
      title: 'Stok Stabil',
      desc: 'Ketersediaan barang siap kirim untuk mendukung operasional kantor.',
    },
  ]
</script>
