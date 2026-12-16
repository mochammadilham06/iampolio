<script setup lang="ts">
import { ref } from 'vue';

interface AwardItem {
  title: string;
  detail: string;
  year: string;
  tag: string;
}

const awards = ref<AwardItem[]>([
  {
    title: 'AI Innovation Challenge',
    detail: '1st Place for High-Throughput Intelligent Processing Platform',
    year: '2024',
    tag: 'National Honor',
  },
  {
    title: 'Engineering Code Sprint',
    detail: 'Top Performer for Distributed Architecture & Microservices Implementation',
    year: '2023',
    tag: 'Regional Recognition',
  },
  {
    title: 'Enterprise Hackathon',
    detail: 'Finalist for Banking Cash Management Workflow Solutions',
    year: '2022',
    tag: 'Finalist',
  },
]);
</script>

<template>
  <section class="py-16 md:py-24 max-w-7xl mx-auto px-4">
    <div v-reveal="{ y: 40 }" class="text-center mb-12">
      <span class="apple-caption uppercase tracking-[0.25em] text-[#adabc7] font-medium block mb-3">
        Proven Excellence
      </span>
      <h2 class="apple-display-lg text-[#f5f5f7] mb-3">
        Honors &amp; Achievements
      </h2>
      <p class="apple-body text-[#adabc7] max-w-xl mx-auto">
        Competitive engineering milestones in distributed systems architecture, artificial intelligence workflows, and performance optimization.
      </p>
    </div>

    <div
      v-reveal="{ stagger: 0.1, y: 35 }"
      class="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto"
    >
      <div
        v-for="award in awards"
        :key="award.title"
        v-spotlight
        class="spotlight-card group rounded-2xl border border-white/10 bg-[#0c0b13] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-white/25 hover:bg-[#100f19] apple-product-shadow"
      >
        <div>
          <div class="flex items-center justify-between mb-5">
            <div class="flex items-center gap-2.5">
              <img
                src="../../assets/svgs/premio.svg"
                alt="Laurel Award"
                class="w-7 h-6 object-contain opacity-85 group-hover:opacity-100 transition-opacity"
              />
              <span class="text-xs font-mono text-[#FF512F] font-semibold">{{ award.year }}</span>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-white/10 bg-white/5 text-[#adabc7]">
              {{ award.tag }}
            </span>
          </div>

          <h3 class="text-lg font-semibold text-[#f5f5f7] tracking-tight mb-2">
            {{ award.title }}
          </h3>
          <p class="text-sm text-[#adabc7] leading-relaxed">
            {{ award.detail }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
