/**
 * Centralized company configuration for CV Tricakra Utama marketing site.
 * Update contact details here in a single place, or via VITE_* env vars.
 */

const fallback = {
  name: 'CV Tricakra Utama',
  whatsappNumber: '6281234567890',
  address: 'Tangerang, Banten — Indonesia',
  hours: 'Senin – Jumat: 08.00 – 17.00 WIB | Sabtu: 08.00 – 12.00 WIB',
  gmapsUrl: '',
  shopeeUrl: '',
} as const

export const COMPANY = {
  name: import.meta.env.VITE_COMPANY_NAME ?? fallback.name,
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER ?? fallback.whatsappNumber,
  address: import.meta.env.VITE_ADDRESS ?? fallback.address,
  hours: import.meta.env.VITE_HOURS ?? fallback.hours,
  gmapsUrl: import.meta.env.VITE_GMAPS_URL ?? fallback.gmapsUrl,
  shopeeUrl: import.meta.env.VITE_SHOPEE_URL ?? fallback.shopeeUrl,
  brands: ['Paperline', 'IK Copy', 'SIDU', 'Deli', 'Epson', 'HP'],
} as const

/**
 * Build a WhatsApp deep link URL with an encoded message.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`
}
