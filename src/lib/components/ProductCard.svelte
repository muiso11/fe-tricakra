<script lang="ts">
  import { onMount } from 'svelte'
  import { buildWhatsAppUrl, COMPANY } from '../config'
  import { fetchProductImage, type PublicProduct } from '../api'

  let { product }: { product: PublicProduct } = $props()
  let image = $state<string | null>(null)
  let loaded = $state(false)

  onMount(async () => {
    image = await fetchProductImage(product.id)
    loaded = true
  })

  function waUrl() {
    return buildWhatsAppUrl(
      `Halo ${COMPANY.name}, saya ingin menanyakan harga produk "${product.nama}" (${product.satuan}). Mohon penawaran terbaiknya, terima kasih.`,
    )
  }
</script>

<div class="flex flex-col h-full border border-slate-200 rounded-lg overflow-hidden bg-white group hover:shadow-sm hover:border-slate-300 transition">
  <div class="h-36 bg-slate-50 border-b border-slate-100 flex flex-col items-center justify-center gap-1.5 px-3 text-center">
    {#if loaded && image}
      <img
        src={image}
        alt={product.nama}
        class="w-full h-36 object-contain p-2 bg-white"
        onerror={() => {
          image = null
        }}
      />
    {:else if loaded}
      <div class="flex flex-col items-center justify-center gap-1.5">
        <svg
          class="w-8 h-8 text-slate-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <div class="text-[10px] text-slate-400 font-medium">Foto belum tersedia</div>
      </div>
    {:else}
      <div class="flex flex-col items-center justify-center gap-1.5 animate-pulse">
        <svg
          class="w-8 h-8 text-slate-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <div class="text-[10px] text-slate-200 font-medium">Memuat…</div>
      </div>
    {/if}
  </div>
  <div class="p-3">
    <h3 class="font-semibold text-slate-900 text-sm leading-snug mb-1 line-clamp-2 group-hover:text-emerald-600 transition">
      {product.nama}
    </h3>
    <span class="inline-block mt-2 px-2.5 py-0.5 rounded text-[10px] font-medium border">
      {product.satuan}
    </span>
    {#if product.stock_label}
      <span
        class={`inline-block mt-2 px-2.5 py-0.5 rounded text-[10px] font-medium border ${
          product.stock_label.toLowerCase() === 'tersedia'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
            : 'bg-slate-50 text-slate-700 border-slate-100'
        }`}
      >
        {product.stock_label}
      </span>
    {/if}
    <a
      href={waUrl()}
      target="_blank"
      rel="noopener noreferrer"
      class="mt-2.5 block w-full text-center px-3 py-2 text-[11px] font-semibold bg-slate-900 text-white rounded-md hover:bg-slate-800 transition"
    >
      Tanya Harga via WA
    </a>
  </div>
</div>
