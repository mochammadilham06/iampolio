<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LinkedinIcon, GithubIcon, GitlabIcon, InstagramIcon, DribbbleIcon } from "@/assets";
import { useRouter } from 'vue-router';
import { prefersReducedMotion } from '@/utils/animations';
import { CONST } from '@/utils/const';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

onMounted(() => {
  if (prefersReducedMotion() || !sectionRef.value) return;

  ctx = gsap.context(() => {
    const parallaxLayers: Record<string, { scale: number; yPercent: number }> = {
      '.parallax-people': { scale: 1.2, yPercent: 12 },
      '.parallax-visual': { scale: 1.18, yPercent: 10 },
      '.parallax-tech': { scale: 1.15, yPercent: -8 },
    };

    Object.entries(parallaxLayers).forEach(([selector, cfg]) => {
      gsap.fromTo(
        selector,
        {
          scale: cfg.scale,
          yPercent: -cfg.yPercent,
        },
        {
          scale: cfg.scale,
          yPercent: cfg.yPercent,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    });
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});

interface SocialLink {
  name: string;
  url: string;
  icon: string;
  customText?: string;
}

const socialsTop = ref<SocialLink[]>([
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mochilham1006', icon: LinkedinIcon },
  { name: 'Gitlab', url: 'https://gitlab.com/mochilhamz1006', icon: GitlabIcon },
]);

const socialsBottom = ref<SocialLink[]>([
  { name: 'Instagram', url: 'https://www.instagram.com/moch.ilham10?igsh=cGhnZ2x1enZlOWZr', icon: InstagramIcon },
  { name: 'GitHub', url: 'https://github.com/mochammadilham06', icon: GithubIcon },
  { name: 'Dribbble', url: 'https://dribbble.com/', icon: DribbbleIcon, customText: '' },
]);

const router = useRouter();

const handleDownloadCV = () => {
  window.open(CONST.BASEURLCV, "_blank")
}
</script>

<template>
  <section ref="sectionRef" class="w-full max-w-7xl mx-auto px-4 py-12 md:py-20">
    <div v-reveal="{ stagger: 0.1, y: 50 }" class="grid grid-cols-1 lg:grid-cols-4 gap-5">

      <!-- Bento 1: Tech Stack Preview -->
      <div v-spotlight
        class="spotlight-card group relative col-span-1 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between overflow-hidden min-h-[260px] transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]">
        <div class="p-6 relative z-10">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#adabc7]">Foundation</p>
          <h3 class="text-xl font-semibold text-[#f5f5f7] mt-1.5 tracking-tight">System Architecture</h3>
        </div>
        <div class="h-full w-full absolute inset-0 pt-16">
          <img src="@/assets/icon-tech.png"
            class="parallax-tech w-full h-full object-cover opacity-85 transition-opacity duration-300 group-hover:opacity-100"
            alt="Technology icons" loading="lazy" />
        </div>
        <div
          class="absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-transparent pointer-events-none">
        </div>
      </div>

      <!-- Bento 2: Social Media Marquee -->
      <div v-spotlight
        class="spotlight-card group relative rounded-2xl bg-white/[0.03] border border-white/10 col-span-1 lg:col-span-3 overflow-hidden p-6 flex flex-col justify-between transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#adabc7]">Network</p>
          <h3 class="text-2xl font-semibold text-[#f5f5f7] mt-1 tracking-tight">Engineering Profiles &amp; Repositories
          </h3>
        </div>

        <div class="mt-6 space-y-3.5 overflow-hidden w-full pb-2">
          <!-- Marquee Left -->
          <div class="flex overflow-hidden">
            <div class="animate-scroll-left flex w-max gap-3">
              <template v-for="n in 3" :key="'top-' + n">
                <a v-for="(link, i) in socialsTop" :key="i + '-' + n" :href="link.url" target="_blank"
                  rel="noopener noreferrer"
                  class="rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/25 px-5 py-2.5 flex items-center gap-3 shrink-0 transition-all duration-200 cursor-pointer active:scale-95">
                  <img :src="link.icon" class="w-5 h-5 object-contain" :alt="link.name" />
                  <span class="text-sm text-[#f5f5f7] font-normal">{{ link.name }}</span>
                </a>
              </template>
            </div>
          </div>

          <!-- Marquee Right -->
          <div class="flex overflow-hidden">
            <div class="animate-scroll-right flex w-max gap-3">
              <template v-for="n in 3" :key="'bot-' + n">
                <a v-for="(link, i) in socialsBottom" :key="i + '-' + n" :href="link.url" target="_blank"
                  rel="noopener noreferrer"
                  class="rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/25 px-5 py-2.5 flex items-center gap-3 shrink-0 transition-all duration-200 cursor-pointer active:scale-95">
                  <img :src="link.icon" class="w-5 h-5 object-contain" :alt="link.name" />
                  <span class="text-sm text-[#f5f5f7] font-normal">{{ link.name }}</span>
                </a>
              </template>
            </div>
          </div>
        </div>
      </div>

      <!-- Bento 3, 4, 5 (Bottom Row) -->
      <div class="lg:col-span-4 mt-2">
        <div v-reveal="{ stagger: 0.1, y: 50, delay: 0.1 }" class="grid grid-cols-1 lg:grid-cols-2 gap-5">

          <!-- Journey Card -->
          <div v-spotlight
            class="spotlight-card group relative rounded-2xl p-6 lg:p-8 flex flex-col justify-end overflow-hidden border border-white/10 bg-white/[0.03] min-h-[300px] transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]">
            <img src="@/assets/bg-visual.png" alt="Visual atmosphere"
              class="parallax-visual absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
              loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#09090d] via-[#09090d]/70 to-transparent"></div>

            <div class="relative z-10">
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-[#adabc7]">Specialization</p>
              <h3 class="text-2xl lg:text-3xl font-semibold tracking-tight text-[#f5f5f7] mt-1.5 leading-snug">
                From System Modeling to Full-Cycle Software Delivery
              </h3>
              <p class="mt-3 apple-body text-[#adabc7] text-sm max-w-sm">
                Architecting resilient platforms, streamlining data-fetching pipelines, and turning complex domain
                requirements into dependable digital products.
              </p>
              <button type="button" @click="router.push('/experience')"
                class="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-[#FF512F] hover:text-[#FF6B4D] transition-colors duration-200 cursor-pointer active:scale-95">
                View Professional Track Record
                <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Flagship Project Card -->
          <div v-spotlight
            class="spotlight-card group relative rounded-2xl border border-white/10 flex flex-col justify-between overflow-hidden min-h-[340px] bg-[#0d0c17] transition-all duration-300 hover:border-white/20">
            <img src="@/assets/people.png" alt="Qlola Cash Management"
              class="parallax-people absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-500"
              loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#09090d] via-black/40 to-transparent"></div>

            <div class="relative z-10 p-6 lg:p-8">
              <span class="text-xs font-semibold uppercase tracking-[0.25em] text-[#adabc7]">Enterprise Showcase</span>
              <h3 class="text-3xl lg:text-4xl font-semibold text-[#f5f5f7] mt-1 tracking-tight">Corporate Banking
                Platform
              </h3>
            </div>

            <div
              class="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-end p-6 lg:p-8 gap-4 bg-[#09090d]/80 backdrop-blur-md border-t border-white/10">
              <div>
                <p class="text-lg font-semibold text-[#f5f5f7]">Bank BRI — Qlola Cash Management</p>
                <p class="text-sm text-[#adabc7]">High-Throughput Fintech &bull; Micro-Frontend Architecture</p>
              </div>
              <a href="https://bricams.bri.co.id" target="_blank" rel="noopener noreferrer"
                class="inline-flex items-center justify-center rounded-full bg-[#FF512F] hover:bg-[#FF6445] text-white px-5 py-2 text-sm font-medium transition-all duration-200 active:scale-95 cursor-pointer shadow-none">
                Live Portal
              </a>
            </div>
          </div>

          <!-- Download CV Card with Apple Product Shadow -->
          <div v-spotlight @click="handleDownloadCV"
            class="spotlight-card group relative rounded-2xl border border-white/10 bg-[#0c0b13] p-6 lg:p-8 overflow-hidden min-h-[220px] transition-all duration-300 hover:border-white/25 hover:bg-[#100f19] cursor-pointer lg:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-6 apple-product-shadow">
            <div class="relative z-10 max-w-md">
              <span class="text-xs font-semibold uppercase tracking-[0.25em] text-[#adabc7]">Official Resume</span>
              <h3 class="text-3xl lg:text-4xl font-semibold tracking-tight text-[#f5f5f7] mt-1">Download Curriculum
                Vitae</h3>
              <p class="text-sm text-[#adabc7] mt-2">
                Detailed career chronology, enterprise project deliverables, technical competencies, and professional
                credentials.
              </p>
              <div class="mt-5">
                <span
                  class="inline-flex items-center justify-center rounded-full bg-white/10 border border-white/15 px-5 py-2 text-sm font-medium text-[#f5f5f7] group-hover:bg-[#FF512F] group-hover:border-[#FF512F] transition-all duration-200 active:scale-95">
                  Download PDF
                </span>
              </div>
            </div>

            <!-- Preview Mockup with Apple Product Shadow -->
            <div class="relative w-full sm:w-auto flex justify-center sm:justify-end">
              <div
                class="rounded-xl overflow-hidden apple-product-shadow border border-white/10 transition-transform duration-500 group-hover:scale-105 max-w-[280px]">
                <img src="@/assets/project.png" alt="Portfolio preview" class="w-full h-auto object-cover"
                  loading="lazy" />
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
@keyframes scrollLeft {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-33.333%);
  }
}

@keyframes scrollRight {
  0% {
    transform: translateX(-33.333%);
  }

  100% {
    transform: translateX(0);
  }
}

.animate-scroll-left {
  display: flex;
  width: max-content;
  animation: scrollLeft 35s linear infinite;
  will-change: transform;
}

.animate-scroll-right {
  display: flex;
  width: max-content;
  animation: scrollRight 35s linear infinite;
  will-change: transform;
}
</style>
