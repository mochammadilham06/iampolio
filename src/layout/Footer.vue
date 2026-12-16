<script setup lang="ts">
const currentYear = new Date().getFullYear();

const handleConnect = () => {
  window.open('https://www.linkedin.com/in/mochilham1006/', '_blank');
};

const navigationLinks = [
  { label: 'Overview', path: '/' },
  { label: 'Featured Works', path: '/works' },
  { label: 'Work Experience', path: '/experience' },
  { label: 'Technical Services', path: '/services' },
];

const externalProfiles = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mochilham1006/' },
  { label: 'GitHub', url: 'https://github.com/mochammadilham06' },
  { label: 'GitLab', url: 'https://gitlab.com/mochilhamz1006' },
  { label: 'Instagram', url: 'https://www.instagram.com/moch.ilham10?igsh=cGhnZ2x1enZlOWZr' },
];
</script>

<template>
  <footer class="relative mt-20 border-t border-white/10 bg-[#050508] text-[#adabc7] overflow-hidden">
    <!-- Subtle Ambient Footer Glow -->
    <div class="aurora-beam absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[350px] pointer-events-none opacity-50"></div>

    <!-- Statement Hero CTA -->
    <section
      v-reveal="{ stagger: 0.1, y: 40 }"
      class="max-w-5xl mx-auto px-6 py-20 md:py-28 text-center relative z-10"
    >
      <span class="apple-caption uppercase tracking-[0.25em] text-[#adabc7] font-medium block mb-4">
        Collaboration &amp; Opportunities
      </span>
      <h2 class="apple-display-lg md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#f5f5f7] mb-6 leading-tight">
        Let’s build dependable, high-impact systems together.
      </h2>
      <p class="apple-body text-[#adabc7] max-w-xl mx-auto mb-10">
        Open to core software engineering roles, enterprise architecture advisory, and technical consulting partnerships.
      </p>

      <div class="flex justify-center">
        <button
          @click="handleConnect"
          class="inline-flex items-center justify-center rounded-full bg-[#FF512F] hover:bg-[#FF6445] px-8 py-3.5 text-base md:text-[17px] font-medium text-white transition-all duration-200 active:scale-95 cursor-pointer shadow-[0_0_28px_-4px_rgba(255,81,47,0.5)] hover:shadow-[0_0_36px_-2px_rgba(255,81,47,0.7)] focus-visible:outline-2 focus-visible:outline-[#FF6B4D]"
        >
          Connect on LinkedIn
        </button>
      </div>
    </section>

    <!-- Apple Dense Directory Columns -->
    <div class="border-t border-white/5 max-w-6xl mx-auto px-6 py-12">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <!-- Col 1: Identity -->
        <div class="col-span-2 md:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-8 h-8 rounded-full overflow-hidden border border-white/15 bg-white/5">
              <img src="@/assets/logo.png" alt="Logo" class="w-full h-full object-cover" loading="lazy" />
            </div>
            <span class="text-sm font-semibold text-[#f5f5f7] tracking-tight">IAM POLIO</span>
          </div>
          <p class="text-xs text-[#adabc7]/80 leading-relaxed max-w-xs">
            Portfolio of Mochammad Ilham Maulana. High-precision software engineering, fintech platforms, and scalable enterprise architectures.
          </p>
        </div>

        <!-- Col 2: Navigation -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#f5f5f7] mb-3">
            Exploration
          </h4>
          <ul class="space-y-1.5">
            <li v-for="item in navigationLinks" :key="item.path">
              <router-link
                :to="item.path"
                class="apple-dense-link text-xs text-[#adabc7] hover:text-[#f5f5f7] transition-colors duration-200"
              >
                {{ item.label }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Col 3: Repositories & Profiles -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#f5f5f7] mb-3">
            Profiles
          </h4>
          <ul class="space-y-1.5">
            <li v-for="item in externalProfiles" :key="item.label">
              <a
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="apple-dense-link text-xs text-[#adabc7] hover:text-[#f5f5f7] transition-colors duration-200"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Col 4: Location & Status -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-[0.15em] text-[#f5f5f7] mb-3">
            Base
          </h4>
          <p class="text-xs text-[#adabc7] mb-2">Jakarta, Indonesia (GMT+7)</p>
          <div class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 border border-emerald-500/20 bg-emerald-500/10 text-emerald-300 text-[11px] font-normal">
            <span class="relative flex h-1.5 w-1.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            Available for hire
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#adabc7]/60">
        <p>© {{ currentYear }} Mochammad Ilham Maulana. All rights reserved.</p>
        <p class="flex items-center gap-1">
          Designed with Apple principles in Jakarta, Indonesia
        </p>
      </div>
    </div>
  </footer>
</template>
