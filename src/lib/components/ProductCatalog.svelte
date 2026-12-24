<script lang="ts">
  import { onMount } from 'svelte'
  import { fetchCatalog, type PublicProduct, type CatalogCategory } from '../api'
  import ProductCard from './ProductCard.svelte'

  let categories = $state<CatalogCategory[]>([])
  let products = $state<PublicProduct[]>([])
  let loading = $state(true)
  let error = $state(false)
  let search = $state('')
  let page = $state(1)
  const PER_PAGE = 12
  let selectedCategory = $state<string>('')

  onMount(async () => {
    try {
      const catalog = await fetchCatalog()
      categories = catalog.categories
      products = catalog.products
    } catch {
      error = true
    } finally {
      loading = false
    }
  })

  let filtered = $derived(
    products.filter((p) => {
      const matchSearch =
        p.nama.toLowerCase().includes(search.toLowerCase()) ||
        p.kategori_nama.toLowerCase().includes(search.toLowerCase())
      const matchCat =
        selectedCategory === '' ||
        p.kategori_nama === selectedCategory
      return matchSearch && matchCat
    }),
  )
  let totalPages = $derived(Math.max(1, Math.ceil(filtered.length / PER_PAGE)))
  $effect(() => {
    if (page > totalPages) page = totalPages
  })
  let paginated = $derived(
    filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE),
  )

  function prevPage() {
    if (page > 1) page -= 1
  }
  function nextPage() {
    if (page < totalPages) page += 1
  }
  function onSearch() {
    page = 1
  }
  function selectCategory(nama: string) {
    selectedCategory = selectedCategory === nama ? '' : nama
    search = selectedCategory === nama ? '' : search
    page = 1
  }
</script>

<section id="katalog" class="py-16 px-4 sm:px-6 lg:px-8 bg-white">
  <div class="max-w-6xl mx-auto">
    <div class="flex flex-wrap justify-between items-start lg:items-center gap-4 mb-8">
      <div>
        <h2 class="text-2xl font-bold text-slate-900">Katalog Produk</h2>
        <p class="text-slate-600 text-sm">
          {filtered.length} produk ATK & kertas siap kirim
        </p>
      </div>
      <div class="relative w-full sm:w-72 lg:w-80">
        <input
          type="text"
          placeholder="Cari produk…"
          bind:value={search}
          oninput={onSearch}
          class="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none sm:text-sm"
          aria-label="Cari produk"
        />
        <span class="absolute left-3 top-2.5 text-slate-400 text-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
      </div>
    </div>

    <!-- Category filter pills from backend (sorted by sort_order) -->
    <div class="flex flex-wrap gap-2 mb-8">
      <button
        onclick={() => {
          selectedCategory = ''
          search = ''
          page = 1
        }}
        class={`px-3 py-1.5 rounded-full border text-xs font-medium bg-white transition ${
          selectedCategory === '' && search === ''
            ? 'border-emerald-500 text-emerald-700 bg-emerald-50'
            : 'border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-400'
        }`}
      >
        Semua
      </button>
      {#each categories as cat}
        <button
          onclick={() => selectCategory(cat.kategori_nama)}
          class={`px-3 py-1.5 rounded-full border text-xs font-medium bg-white transition ${
            selectedCategory === cat.kategori_nama
              ? 'border-emerald-500 text-emerald-700 bg-emerald-50'
              : 'border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-400'
          }`}
        >
          {cat.kategori_nama}
        </button>
      {/each}
    </div>

    {#if error}
      <div class="p-4 bg-red-50 border border-red-200 rounded text-red-800 text-sm">
        Gagal memuat data produk. Silakan coba lagi nanti.
      </div>
    {:else if loading}
      <div class="text-center py-20 text-slate-500">Memuat katalog…</div>
    {:else if filtered.length === 0}
      <div class="text-center py-20 text-slate-500">
        Produk tidak ditemukan dengan kata kunci "{search}".
      </div>
    {:else}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {#each paginated as product (product.id)}
          <div class="relative">
            <ProductCard {product} />
          </div>
        {/each}
      </div>

      <nav class="mt-10 flex justify-center gap-2">
        <button
          onclick={prevPage}
          disabled={page <= 1}
          class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 disabled:opacity-50 disabled:pointer-events-none hover:bg-slate-50"
        >
          Prev
        </button>
        <span class="px-2 py-1.5 text-sm text-slate-600 font-medium"
          >Halaman {page} / {totalPages}</span
        >
        <button
          onclick={nextPage}
          disabled={page >= totalPages}
          class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 disabled:opacity-50 disabled:pointer-events-none hover:bg-slate-50"
        >
          Next
        </button>
      </nav>
    {/if}
  </div>
</section>
