<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/utils/animations';
import { KafkaIcon } from '@/assets/svgs';

gsap.registerPlugin(ScrollTrigger);

const macbookRef = ref<HTMLElement | null>(null);
const sectionRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

const techStack = ref([
  {
    name: 'Go & Node.js',
    description: 'High-throughput microservices, concurrent worker routines, resilient REST & gRPC APIs, and scalable backend event loops.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg'
  },
  {
    name: 'PostgreSQL & Redis',
    description: 'ACID-compliant transactional schema modeling, query indexing, distributed caching, and database connection pooling.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'
  },
  {
    name: 'Docker & Kubernetes',
    description: 'Containerized service topologies, cloud-native orchestration, automated CI/CD pipelines, and infrastructure governance.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'
  },
  {
    name: 'Kafka & Event Streaming',
    description: 'Asynchronous event streaming, message broker decoupling, background processing queues, and distributed telemetry.',
    icon: KafkaIcon
  },
  {
    name: 'TypeScript & Architecture',
    description: 'Strict end-to-end domain contracts, schema validation, and robust enterprise codebases resistant to runtime regressions.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'
  },
  {
    name: 'Modern Web Frontends',
    description: 'React, Next.js, and Vue 3 frontend architectures engineered for sub-second LCP, atomic components, and seamless API integration.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
  }
]);

onMounted(() => {
  if (prefersReducedMotion() || !macbookRef.value || !sectionRef.value) return;

  ctx = gsap.context(() => {
    gsap.fromTo(
      macbookRef.value,
      {
        y: 60,
        scale: 0.92,
        rotateX: 18,
        opacity: 0.8,
        transformOrigin: '50% 0%',
      },
      {
        y: 0,
        scale: 1,
        rotateX: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: macbookRef.value,
          start: 'top 85%',
          end: 'bottom 45%',
          scrub: 0.8,
        },
      }
    );
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="sectionRef" class="py-16 md:py-24 max-w-7xl mx-auto px-4">
    <!-- Header -->
    <div v-reveal="{ y: 40 }" class="text-center mb-12">
      <span class="apple-caption uppercase tracking-[0.25em] text-[#adabc7] font-medium block mb-3">
        Core Capabilities
      </span>
      <h2 class="apple-display-lg text-[#f5f5f7] mb-3">
        Technical Stack &amp; Tools
      </h2>
      <p class="apple-body text-[#adabc7] max-w-2xl mx-auto">
        Battle-tested technologies selected for resilience, maintainability, and enterprise-grade performance.
      </p>
    </div>

    <!-- Ticker Track -->
    <div v-reveal="{ y: 20 }" class="marquee-paused relative my-10 overflow-hidden">
      <div class="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#09090d] to-transparent z-10 pointer-events-none"></div>
      <div class="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#09090d] to-transparent z-10 pointer-events-none"></div>
      <div class="marquee-track items-center gap-4 py-2">
        <template v-for="n in 2" :key="n">
          <div
            v-for="(tech, index) in techStack"
            :key="index + '-' + n"
            class="flex items-center gap-3 shrink-0 rounded-full border border-white/10 bg-white/[0.035] px-5 py-2 hover:border-white/20 hover:bg-white/[0.06] transition-colors duration-200"
          >
            <img :src="tech.icon" :alt="tech.name" class="w-5 h-5 object-contain" loading="lazy" />
            <span class="text-sm font-normal text-[#f5f5f7]">{{ tech.name }}</span>
          </div>
        </template>
      </div>
    </div>

    <!-- Grid of Tech Cards (Linear & Apple Spotlight Cards) -->
    <div v-reveal="{ stagger: 0.08, y: 40 }" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
      <div
        v-for="(tech, index) in techStack"
        :key="index"
        v-spotlight
        class="spotlight-card group rounded-2xl border border-white/10 bg-[#0c0b13] p-6 flex flex-col justify-between transition-all duration-300 hover:border-white/25 hover:bg-[#100f19] apple-product-shadow"
      >
        <div>
          <div class="w-12 h-12 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 mb-5 flex items-center justify-center">
            <img
              :src="tech.icon"
              :alt="tech.name"
              class="w-full h-full object-contain grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
              loading="lazy"
            />
          </div>
          <h3 class="text-lg font-semibold text-[#f5f5f7] mb-2 tracking-tight">{{ tech.name }}</h3>
          <p class="apple-body text-sm text-[#adabc7] leading-relaxed">{{ tech.description }}</p>
        </div>
      </div>
    </div>

    <!-- Hardware Showcase (MacBook with signature product shadow and scroll scrub) -->
    <div ref="macbookRef" class="flex justify-center items-center mt-20 relative">
      <div class="relative max-w-3xl w-full flex justify-center">
        <img
          src="../../assets/macbook.png"
          class="w-full h-auto object-contain relative z-10"
          alt="MacBook Engineering Platform"
          loading="lazy"
        />
        <!-- Signature Ground Drop Shadow -->
        <div
          class="absolute bottom-4 w-4/5 h-10 bg-black/80 blur-2xl rounded-full z-0 pointer-events-none"
        ></div>
      </div>
    </div>
  </section>
</template>
