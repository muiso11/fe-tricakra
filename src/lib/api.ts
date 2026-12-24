/**
 * Public API client for CV Tricakra Utama marketing site.
 * Read-only GET calls to the backend product/image services.
 */

const PRODUCTS_API_URL =
  (import.meta.env.VITE_PRODUCTS_API_URL ||
    'https://deb.muisox.my.id/dev/products/produk/katalog').replace(
    /\/+$/,
    '',
  )
const IMAGES_BASE_URL =
  (import.meta.env.VITE_IMAGES_BASE_URL ||
    'https://deb.muisox.my.id/dev/images').replace(/\/+$/, '')

/** UI-safe product shape — never expose harga, stock, or keterangan in the UI. */
export interface PublicProduct {
  id: number
  nama: string
  satuan: string
  stock_label: string
  kategori_id: number
  kategori_nama: string
}

/** Backend category grouping from the katalog endpoint. */
export interface CatalogCategory {
  kategori_id: number
  kategori_nama: string
  sort_order: number
  produk: Array<{
    id: number
    nama: string
    harga: number
    satuan: string
    stock: number
    stock_label: string
    keterangan: string
  }>
}

interface KatalogResponse {
  data: CatalogCategory[]
}

/** UI-safe flat product list (grouping info preserved per item). */
export interface PublicCatalog {
  categories: CatalogCategory[]
  products: PublicProduct[]
}

/** In-memory cache so each product image is fetched at most once per session. */
const imageCache = new Map<number, string | null>()

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`)
  }
  return (await res.json()) as T
}

/** Fetch grouped catalog from the backend. Categories sorted by sort_order asc.
 *  harga, stock, and keterangan are stripped from the flat product list. */
export async function fetchCatalog(): Promise<PublicCatalog> {
  try {
    const { data } = await fetchJson<KatalogResponse>(PRODUCTS_API_URL)
    const categories = data
      .slice()
      .sort((a, b) => a.sort_order - b.sort_order)

    const products: PublicProduct[] = []
    for (const cat of categories) {
      for (const p of cat.produk) {
        products.push({
          id: p.id,
          nama: p.nama,
          satuan: p.satuan,
          stock_label: p.stock_label,
          kategori_id: cat.kategori_id,
          kategori_nama: cat.kategori_nama,
        })
      }
    }

    return { categories, products }
  } catch (err) {
    console.error('fetchCatalog failed:', err)
    return { categories: [], products: [] }
  }
}

/** Lazy-fetch base64 product image for a product id. Cached per session. */
export async function fetchProductImage(id: number): Promise<string | null> {
  if (imageCache.has(id)) {
    return imageCache.get(id) ?? null
  }
  let result: string | null = null
  try {
    const data = await fetchJson<{
      data?: Array<{ image_url?: string }>
    }>(`${IMAGES_BASE_URL}/imagesname/produk/${id}`)
    const rawUrl = data?.data?.[0]?.image_url ?? null
    if (rawUrl) {
      if (/^https?:\/\//i.test(rawUrl) || /^data:/i.test(rawUrl)) {
        result = rawUrl
      } else {
        // relative path (e.g. /uploads/produk/...png) -> resolve against base
        result = `${IMAGES_BASE_URL}/${rawUrl.replace(/^\/+/, '')}`
      }
    }
  } catch (err) {
    // 404/500/CORS/missing → treat as no image available, never throw.
    result = null
  }
  imageCache.set(id, result)
  return result
}
