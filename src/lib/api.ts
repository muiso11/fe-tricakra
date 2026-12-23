/**
 * Public API client for CV Tricakra Utama marketing site.
 * Read-only GET calls to the backend product/image services.
 */

const PRODUCTS_BASE = 'https://products.muisox.my.id/api/v1'
const IMAGES_BASE_URL =
  (import.meta.env.VITE_IMAGES_BASE_URL ||
    'https://deb.muisox.my.id/dev/images').replace(/\/+$/, '')

/** UI-safe product shape — never expose harga/stock/keterangan/timestamps. */
export interface PublicProduct {
  id: number
  nama: string
  satuan: string
  kategori_id: number
}

interface RawProduct {
  id: number
  nama: string
  stock: number
  harga: number
  satuan: string
  status: boolean
  keterangan: string
  tanggal: string
  kategori_id: number
  created_at: string
  updated_at: string
}

interface ProductsResponse {
  data: RawProduct[]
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

/** Fetch active products (status === true), UI-safe shape only. */
export async function fetchProducts(): Promise<PublicProduct[]> {
  try {
    const { data } = await fetchJson<ProductsResponse>(
      `${PRODUCTS_BASE}/products`,
    )
    return data
      .filter((p) => p.status === true)
      .map((p): PublicProduct => ({
        id: p.id,
        nama: p.nama,
        satuan: p.satuan,
        kategori_id: p.kategori_id,
      }))
  } catch (err) {
    console.error('fetchProducts failed:', err)
    return []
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
