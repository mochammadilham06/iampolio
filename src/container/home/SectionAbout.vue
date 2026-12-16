<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const jakartaTime = ref('');
let timer: ReturnType<typeof setInterval> | null = null;

const updateTime = () => {
  const now = new Date();
  jakartaTime.value = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
};

const competencies = [
  {
    title: 'Distributed Microservices & APIs',
    detail: 'Architecting decoupled service domains, event-driven communication (Kafka), and containerized microservices in Go and Node.js.',
    metric: 'Decoupled Services',
  },
  {
    title: 'Mission-Critical Banking & SLAs',
    detail: 'Engineering high-concurrency transactional platforms with strict security, ACID compliance, and zero margin for error.',
    metric: '99.98% Uptime SLA',
  },
  {
    title: 'High-Throughput Systems Engineering',
    detail: 'Obsessive optimization across the full stack—from database indexing and Redis caching to sub-100ms API latency and resilient web frontends.',
    metric: '< 100ms Latency',
  },
];

onMounted(() => {
  updateTime();
  timer = setInterval(updateTime, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section class="py-12 md:py-16 px-4">
    <!-- Apple & Linear Executive Profile Card -->
    <div
      v-reveal="{ stagger: 0.12, y: 50 }"
      v-spotlight
      class="spotlight-card max-w-4xl mx-auto rounded-2xl bg-[#0c0b13] border border-white/10 flex flex-col md:flex-row items-center justify-between overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-[#100f19] apple-product-shadow"
    >
      <div class="flex flex-col sm:flex-row items-center gap-6 p-6 md:p-8 flex-grow w-full relative z-10">
        <!-- Avatar with crisp hairline border & ember status badge -->
        <div class="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-white/15 flex-shrink-0 bg-white/5 group">
          <img
            src="../../assets/me.png"
            alt="Mochammad Ilham Maulana"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div
            class="absolute bottom-1 right-1 w-5 h-5 bg-[#FF512F] rounded-md flex items-center justify-center text-white text-[9px] font-mono font-bold border border-[#09090d]"
          >
            SE
          </div>
        </div>

        <div class="text-center sm:text-left text-[#f5f5f7]">
          <h2 class="text-2xl md:text-3xl font-semibold tracking-tight flex items-center justify-center sm:justify-start gap-2.5">
            Mochammad Ilham Maulana
            <span class="inline-block w-5 h-5">
              <img src="../../assets/svgs/id.svg" alt="ID Flag" class="w-full h-full object-contain" />
            </span>
          </h2>

          <div
            class="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 text-sm text-[#adabc7] mt-2.5"
          >
            <p class="flex items-center gap-1.5 font-mono text-xs">
              <img src="../../assets/svgs/computer.svg" class="w-4 h-4 opacity-70" alt="" />
              <span>Software Engineer</span>
            </p>
            <p class="flex items-center gap-1.5 font-mono text-xs">
              <img src="../../assets/svgs/map.svg" class="w-4 h-4 opacity-70" alt="" />
              <span>Jakarta, ID ({{ jakartaTime }} WIB)</span>
            </p>
            <div class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 border border-emerald-500/20 bg-emerald-500/10 text-emerald-300 text-xs font-mono">
              <span class="relative flex h-1.5 w-1.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span>Open to Roles &amp; Advisory</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Subtle Dot Matrix Pattern -->
      <div class="hidden lg:block w-56 h-full overflow-hidden flex-shrink-0 self-stretch relative">
        <div class="absolute inset-0 dot-pattern opacity-40 transition-opacity duration-500 hover:opacity-70"></div>
        <div class="absolute inset-0 bg-gradient-to-l from-transparent to-[#0c0b13]/90"></div>
      </div>
    </div>

    <!-- Editorial Bio Statement -->
    <div v-reveal="{ y: 30, delay: 0.15 }" class="max-w-3xl mx-auto text-center mt-10 px-4">
      <p class="apple-body md:text-[19px] md:leading-[1.55] text-[#adabc7] font-normal">
        Software Engineer specializing in <span class="text-[#f5f5f7] font-semibold">Distributed Microservices</span>, high-concurrency <span class="text-[#f5f5f7] font-semibold">Transactional Backends</span>, and resilient <span class="text-[#f5f5f7] font-semibold">Enterprise Platforms</span>.
        Collaborating with technical leads, system architects, and cross-functional squads to engineer dependable, high-speed software architectures.
      </p>
    </div>

    <!-- 3 Engineering Pillars -->
    <div
      v-reveal="{ stagger: 0.08, y: 30, delay: 0.2 }"
      class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-8"
    >
      <div
        v-for="(comp, cIdx) in competencies"
        :key="cIdx"
        v-spotlight
        class="spotlight-card rounded-xl border border-white/10 bg-[#0c0b13]/80 p-5 flex flex-col justify-between transition-all duration-300 hover:border-white/20"
      >
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-[10px] font-mono uppercase tracking-widest text-[#FF512F]">{{ comp.metric }}</span>
          </div>
          <h3 class="text-sm font-semibold text-[#f5f5f7] mb-1.5 tracking-tight">{{ comp.title }}</h3>
          <p class="text-xs text-[#adabc7] leading-relaxed">{{ comp.detail }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dot-pattern {
  background-image: radial-gradient(rgba(255, 255, 255, 0.25) 1.5px, transparent 1.5px);
  background-size: 16px 16px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.1));
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.1));
}
</style>
