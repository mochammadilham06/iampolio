<script setup lang="ts">
interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

const metrics: MetricItem[] = [
  {
    value: '3+ Years',
    label: 'Production Track',
    detail: 'Engineering high-availability distributed systems and backend APIs since 2023 under strict banking SLAs',
  },
  {
    value: '4 Leaders',
    label: 'Enterprise Clients',
    detail: 'Delivering core systems for Bank BRI, Accenture, Telkomsel, and IFG Life',
  },
  {
    value: '10+ Systems',
    label: 'Shipped Platforms',
    detail: 'Corporate fintech cash management, centralized MLOps pipelines, and high-concurrency microservices',
  },
  {
    value: '< 100ms',
    label: 'Service Latency',
    detail: 'Sub-100ms service response and high throughput through optimized Redis caching, connection pooling, and decoupled architectures',
  },
];
</script>

<template>
  <section class="py-10 md:py-16 max-w-7xl mx-auto px-4">
    <div
      v-reveal="{ stagger: 0.08, y: 35 }"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <div
        v-for="(item, index) in metrics"
        :key="index"
        v-spotlight
        class="spotlight-card group rounded-2xl border border-white/10 bg-[#0c0b13] p-6 flex flex-col justify-between transition-all duration-300 hover:border-white/25 hover:bg-[#100f19] apple-product-shadow"
      >
        <div>
          <span class="text-[11px] font-mono uppercase tracking-[0.2em] text-[#adabc7] block mb-3">
            {{ item.label }}
          </span>
          <div class="text-3xl md:text-4xl font-semibold text-[#f5f5f7] tracking-tight mb-2 group-hover:text-white transition-colors duration-200">
            {{ item.value }}
          </div>
        </div>
        <p class="text-xs text-[#adabc7] leading-relaxed mt-4 pt-3 border-t border-white/5">
          {{ item.detail }}
        </p>
      </div>
    </div>
  </section>
</template>
