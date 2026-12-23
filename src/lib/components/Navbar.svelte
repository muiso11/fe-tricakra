<script lang="ts">
  import { COMPANY, buildWhatsAppUrl } from '../config'

  const NAV_LINKS = [
    { href: '#keunggulan', label: 'Keunggulan' },
    { href: '#katalog', label: 'Katalog' },
    { href: '#cara-pesan', label: 'Cara Pesan' },
  ] as const
</script>

<nav
  class="sticky top-0 z-40 h-16 bg-slate-900/95 backdrop-blur border-b border-slate-800"
>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 h-full">
      <!-- Brand -->
      <div class="flex items-center gap-2 h-full">
        <svg
          class="w-6 h-6 text-emerald-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span class="text-lg font-bold tracking-tight text-white"
          >{COMPANY.name}</span
        >
      </div>

      <!-- Desktop nav links -->
      <div class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300 h-full">
        {#each NAV_LINKS as link}
          <a
            href={link.href}
            class="hover:text-white transition-colors py-4"
            >{link.label}</a
          >
        {/each}
      </div>

      <!-- CTA -->
      <div class="flex items-center gap-3 h-full">
        <a
          href={buildWhatsAppUrl(`Halo ${COMPANY.name}, saya ingin bertanya tentang produk ATK dan kertas HVS. Mohon informasinya, terima kasih.`)}
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2 text-sm font-medium rounded-lg border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/10 transition"
        >
          Hubungi WA
        </a>
      </div>
    </div>
  </div>
</nav>
