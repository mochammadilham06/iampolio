<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Tabs from '@/components/tabs/Tabs.vue';
import Button from '@/components/button/Button.vue';
import { useRouter } from 'vue-router';
import { ProjectServices } from '@/service';
import { enrichProject, type EnrichedProject } from '@/service/mock';
import { prefersReducedMotion } from '@/utils/animations';

gsap.registerPlugin(ScrollTrigger);

type WorkItem = EnrichedProject;

const projectTabs = ref(['All']);
const router = useRouter();

const { getProjects } = ProjectServices();

const rawProjects = ref<Array<Record<string, any>>>([]);
const isLoading = ref(true);
const showcaseRef = ref<HTMLElement | null>(null);
const showcaseMobileRef = ref<HTMLElement | null>(null);

const reducedMotion = prefersReducedMotion();

const formattedProjects = computed<WorkItem[]>(() =>
  rawProjects.value.map((item: any, idx: number) => enrichProject(item, idx))
);

const handleChangeTab = (_tab: string) => {
  // Only one tab for now
};

const handleFetch = async () => {
  isLoading.value = true;
  try {
    const res = await getProjects(3);
    rawProjects.value = res.myportfolio_portfolio || res || [];
  } catch (err) {
    console.error('[getProject]: ', err);
  } finally {
    isLoading.value = false;
  }
};

let ctx: gsap.Context | null = null;
let resizeTimer: number | null = null;

/**
 * Build one pinned Apple-style showcase inside a section.
 * `perPanelVh` = how much scroll each project consumes.
 */
const buildShowcase = (section: HTMLElement, perPanelVh: number) => {
  const details = Array.from(section.querySelectorAll<HTMLElement>('.detail-panel'));
  const images = Array.from(section.querySelectorAll<HTMLElement>('.img-panel'));
  const imagesB = Array.from(section.querySelectorAll<HTMLElement>('.img-panel-b'));
  const urls = Array.from(section.querySelectorAll<HTMLElement>('.url-panel'));
  const urlsB = Array.from(section.querySelectorAll<HTMLElement>('.url-panel-b'));
  const hint = section.querySelector('.showcase-hint');
  const n = details.length;
  if (!n) return;

  // Hide every panel first; only the active one is revealed while scrubbing
  gsap.set([...details.slice(1), ...images.slice(1), ...imagesB, ...urls.slice(1), ...urlsB], {
    autoAlpha: 0,
  });
  gsap.set([details[0], images[0], urls[0]], { autoAlpha: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => '+=' + n * perPanelVh + '%',
      scrub: 0.8,
      pin: true,
      anticipatePin: 1,
    },
  });

  details.forEach((detail, i) => {
    const image = images[i];
    const imageB = imagesB[i];
    const url = urls[i];
    const urlB = urlsB[i];

    // Enter project (first screenshot)
    if (i === 0) {
      tl.to(detail, { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' }, 0);
      tl.to(image, { autoAlpha: 1, scale: 1, duration: 1, ease: 'power2.out' }, 0);
      tl.to(url, { autoAlpha: 1, duration: 0.5 }, 0.2);
      if (hint) tl.to(hint, { autoAlpha: 0, duration: 0.5 }, 0.5);
    } else {
      tl.to(details[i - 1], { autoAlpha: 0, y: -60, duration: 0.8, ease: 'power2.in' }, '+=0.15');
      tl.to(imagesB[i - 1], { autoAlpha: 0, scale: 0.96, duration: 0.8, ease: 'power2.in' }, '<');
      tl.to(urlsB[i - 1], { autoAlpha: 0, duration: 0.4 }, '<');
      tl.fromTo(
        detail,
        { autoAlpha: 0, y: 60 },
        { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' },
        '+=0.25'
      );
      tl.fromTo(
        image,
        { autoAlpha: 0, scale: 1.05 },
        { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
        '<'
      );
      tl.fromTo(url, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, '<');
    }

    // Mid-segment: screenshot 1 (login) → screenshot 2 (dashboard)
    tl.to(image, { autoAlpha: 0, scale: 0.97, duration: 0.7, ease: 'power2.inOut' }, '+=0.7');
    tl.fromTo(
      imageB,
      { autoAlpha: 0, scale: 1.05 },
      { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power2.out' },
      '<'
    );
    tl.to(url, { autoAlpha: 0, duration: 0.4 }, '<');
    tl.fromTo(urlB, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, '<');
  });
};

/** Initialize the showcase for the currently visible breakpoint */
const initShowcase = () => {
  ctx?.revert();
  ctx = null;
  if (reducedMotion) return;

  nextTick(() => {
    const isDesktop = window.innerWidth >= 1024;
    const section = (isDesktop ? showcaseRef.value : showcaseMobileRef.value) ?? null;
    if (!section) return;

    ctx = gsap.context(() => {
      buildShowcase(section, isDesktop ? 65 : 55);
    }, section);
  });
};

const onResize = () => {
  if (resizeTimer) window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => initShowcase(), 200);
};

watch(isLoading, (v) => {
  if (!v) initShowcase();
});

onMounted(() => {
  handleFetch();
  window.addEventListener('resize', onResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', onResize);
  if (resizeTimer) window.clearTimeout(resizeTimer);
  ctx?.revert();
});

const onImgError = (e: Event) => {
  (e.target as HTMLImageElement).classList.add('error');
};

const pad = (n: number) => String(n).padStart(2, '0');
</script>

<template>
  <section id="featured-showcase" class="py-16 md:py-24 max-w-7xl mx-auto px-4 overflow-x-clip">
    <!-- Header (Apple Museum Headline) -->
    <div v-reveal="{ y: 40 }" class="text-center mb-12">
      <span class="apple-caption uppercase tracking-[0.25em] text-[#adabc7] font-medium block mb-3">
        Featured Engineering
      </span>
      <h2 class="apple-display-lg text-[#f5f5f7] mb-4">
        Selected Flagship Systems
      </h2>
      <p class="apple-body text-[#adabc7] max-w-2xl mx-auto mb-8">
        A curated showcase of production software platforms engineered for leading institutions—spanning corporate cash management transaction engines, centralized MLOps orchestrators, and high-availability enterprise services.
      </p>
      <div class="flex justify-center">
        <Tabs :tabs="projectTabs" :initialTab="projectTabs[0]" @tab-change="handleChangeTab" />
      </div>
    </div>

    <!-- Skeleton -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="m in 3"
        :key="m"
        class="h-72 rounded-[18px] bg-white/[0.035] border border-white/10 animate-pulse"
      ></div>
    </div>

    <!-- ===== Desktop Showcase (Pinned Apple Gallery) ===== -->
    <section
      v-if="!isLoading && !reducedMotion && formattedProjects.length"
      ref="showcaseRef"
      class="hidden lg:block h-screen relative overflow-hidden"
    >
      <div class="w-full h-full max-w-7xl mx-auto grid grid-cols-2 gap-14 items-center px-4">
        <!-- Left Column: Project Details -->
        <div class="relative h-[440px] xl:h-[480px]">
          <div
            v-for="(p, i) in formattedProjects"
            :key="'d-' + (p.id ?? i)"
            class="detail-panel absolute inset-0 flex flex-col justify-center"
          >
            <div class="flex items-center gap-3">
              <span class="font-mono text-xs text-[#FF512F] font-semibold tracking-wider">
                {{ pad(i + 1) }} / {{ pad(formattedProjects.length) }}
              </span>
              <span class="text-white/20">•</span>
              <span class="text-xs font-mono uppercase tracking-[0.15em] text-[#adabc7]">
                {{ p.category }}
              </span>
            </div>

            <h3 class="mt-2.5 text-3xl xl:text-4xl font-semibold tracking-tight text-[#f5f5f7] leading-tight">
              {{ p.title }}
            </h3>

            <p class="text-xs font-medium text-[#FF512F] mt-1">
              {{ p.role }}
            </p>

            <p class="mt-3.5 apple-body text-[#adabc7] max-w-md line-clamp-3 text-sm">
              {{ p.description }}
            </p>

            <!-- Key Outcome Box -->
            <div class="mt-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/5 max-w-md flex items-start gap-2.5">
              <span class="w-4 h-4 rounded-full bg-[#FF512F]/15 border border-[#FF512F]/30 text-[#FF512F] flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                ✓
              </span>
              <p class="text-xs text-[#f5f5f7]/90 leading-snug line-clamp-2">
                {{ p.outcome }}
              </p>
            </div>

            <!-- Tech stack tags -->
            <div class="mt-4 flex flex-wrap gap-1.5 max-w-md">
              <span
                v-for="tag in p.tags.slice(0, 4)"
                :key="tag"
                class="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] border border-white/10 text-[#adabc7]"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Action Link -->
            <div class="mt-5 flex items-center gap-4">
              <button
                type="button"
                @click="router.push('/works')"
                class="inline-flex items-center gap-1.5 text-xs font-medium text-[#f5f5f7] hover:text-white transition-colors cursor-pointer group/cta"
              >
                <span>Full System Architecture</span>
                <span class="text-[#FF512F] transition-transform duration-200 group-hover/cta:translate-x-0.5">→</span>
              </button>

              <a
                v-if="p.link"
                :href="p.link"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-mono text-[#adabc7] hover:text-[#f5f5f7] transition-colors"
              >
                Live URL ↗
              </a>
            </div>
          </div>
        </div>

        <!-- Right Column: Browser Mockup with Apple Product Shadow -->
        <div class="relative">
          <div
            class="rounded-2xl border border-white/10 bg-[#0d0c17] apple-product-shadow overflow-hidden"
          >
            <!-- Browser Header Strip -->
            <div class="flex items-center gap-1.5 px-4 py-3 bg-white/[0.03] border-b border-white/10">
              <span class="w-3 h-3 rounded-full bg-[#FF5F57]"></span>
              <span class="w-3 h-3 rounded-full bg-[#FEBC2E]"></span>
              <span class="w-3 h-3 rounded-full bg-[#28C840]"></span>
              <div class="ml-3 flex-1 h-6 rounded-md bg-white/[0.05] border border-white/5 text-[11px] text-[#adabc7]/70 font-mono relative overflow-hidden">
                <div
                  v-for="(p, i) in formattedProjects"
                  :key="'u-' + (p.id ?? i)"
                  class="url-panel absolute inset-0 flex items-center px-3"
                >
                  https://{{ p.slug }}
                </div>
                <div
                  v-for="(p, i) in formattedProjects"
                  :key="'v-' + (p.id ?? i)"
                  class="url-panel-b absolute inset-0 flex items-center px-3"
                >
                  https://{{ p.slug }}/dashboard
                </div>
              </div>
            </div>

            <!-- Viewport Screen -->
            <div class="relative h-[48vh] xl:h-[54vh] bg-[#0d0c17]">
              <!-- Screenshot 1 (Login) -->
              <div v-for="(p, i) in formattedProjects" :key="'i-' + (p.id ?? i)" class="img-panel absolute inset-0">
                <span
                  class="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-[#f5f5f7] border border-white/10"
                >
                  Overview
                </span>
                <img
                  :src="p.images[0]"
                  :alt="p.title + ' - overview'"
                  loading="lazy"
                  class="work-img w-full h-full object-cover object-top"
                  @error="onImgError"
                />
                <div
                  class="img-fallback absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#09090d] p-6 text-center"
                >
                  <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-lg text-[#FF512F] shadow-[0_0_20px_rgba(255,81,47,0.2)]">
                    SYS
                  </div>
                  <span class="text-lg font-semibold text-[#f5f5f7]">{{ p.title }}</span>
                  <span class="text-xs font-mono text-[#adabc7]">// Production System Architecture</span>
                </div>
              </div>

              <!-- Screenshot 2 (Dashboard) -->
              <div v-for="(p, i) in formattedProjects" :key="'j-' + (p.id ?? i)" class="img-panel-b absolute inset-0">
                <span
                  class="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-[#FF512F] border border-[#FF512F]/20"
                >
                  Dashboard
                </span>
                <img
                  :src="p.images[1]"
                  :alt="p.title + ' - dashboard'"
                  loading="lazy"
                  class="work-img w-full h-full object-cover object-top"
                  @error="onImgError"
                />
                <div
                  class="img-fallback absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#09090d] p-6 text-center"
                >
                  <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-lg text-[#FF512F] shadow-[0_0_20px_rgba(255,81,47,0.2)]">
                    SYS
                  </div>
                  <span class="text-lg font-semibold text-[#f5f5f7]">{{ p.title }}</span>
                  <span class="text-xs font-mono text-[#adabc7]">// Operational Dashboard Schematic</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== Mobile Showcase (Pinned Stack) ===== -->
    <section
      v-if="!isLoading && !reducedMotion && formattedProjects.length"
      ref="showcaseMobileRef"
      class="lg:hidden h-screen relative overflow-hidden"
    >
      <div class="w-full h-full max-w-md mx-auto flex flex-col justify-center gap-6 px-4">
        <!-- Details -->
        <div class="relative h-[230px]">
          <div
            v-for="(p, i) in formattedProjects"
            :key="'md-' + (p.id ?? i)"
            class="detail-panel absolute inset-0 flex flex-col justify-center"
          >
            <div class="flex items-center gap-2">
              <span class="font-mono text-xs text-[#FF512F] font-semibold">
                {{ pad(i + 1) }} / {{ pad(formattedProjects.length) }}
              </span>
              <span class="text-white/20">•</span>
              <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#adabc7]">
                {{ p.category }}
              </span>
            </div>
            <h3 class="mt-1 text-2xl font-semibold tracking-tight text-[#f5f5f7]">{{ p.title }}</h3>
            <p class="text-[11px] font-mono text-[#FF512F]">{{ p.role }}</p>
            <p class="mt-2 text-xs text-[#adabc7] leading-relaxed line-clamp-2">{{ p.description }}</p>
            <div class="mt-2.5 flex items-center gap-2">
              <span
                class="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.04] text-[10px] text-[#f5f5f7]"
              >
                {{ p.year }}
              </span>
              <span class="text-[11px] text-[#adabc7] line-clamp-1">✓ {{ p.outcome }}</span>
            </div>
          </div>
        </div>

        <!-- Browser Mockup -->
        <div class="rounded-2xl border border-white/10 bg-[#0d0c17] apple-product-shadow overflow-hidden">
          <div class="flex items-center gap-1.5 px-3 py-2 bg-white/[0.03] border-b border-white/10">
            <span class="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-[#28C840]"></span>
            <div class="ml-2 flex-1 h-5 rounded-md bg-white/[0.05] text-[10px] text-[#adabc7]/70 font-mono relative overflow-hidden">
              <div v-for="(p, i) in formattedProjects" :key="'mu-' + (p.id ?? i)" class="url-panel absolute inset-0 flex items-center px-2">
                https://{{ p.slug }}
              </div>
              <div v-for="(p, i) in formattedProjects" :key="'mv-' + (p.id ?? i)" class="url-panel-b absolute inset-0 flex items-center px-2">
                https://{{ p.slug }}/dashboard
              </div>
            </div>
          </div>

          <div class="relative h-[36vh] bg-[#0d0c17]">
            <div v-for="(p, i) in formattedProjects" :key="'mi-' + (p.id ?? i)" class="img-panel absolute inset-0">
              <span
                class="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-[9px] font-mono uppercase tracking-widest text-[#f5f5f7] border border-white/10"
              >
                Overview
              </span>
              <img
                :src="p.images[0]"
                :alt="p.title"
                loading="lazy"
                class="work-img w-full h-full object-cover object-top"
                @error="onImgError"
              />
            </div>

            <div v-for="(p, i) in formattedProjects" :key="'mj-' + (p.id ?? i)" class="img-panel-b absolute inset-0">
              <span
                class="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-[9px] font-mono uppercase tracking-widest text-[#FF512F] border border-[#FF512F]/20"
              >
                Dashboard
              </span>
              <img
                :src="p.images[1]"
                :alt="p.title"
                loading="lazy"
                class="work-img w-full h-full object-cover object-top"
                @error="onImgError"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== Static List (Reduced Motion / Direct View) ===== -->
    <div v-if="!isLoading && (reducedMotion || !formattedProjects.length)" class="flex flex-col gap-12">
      <div
        v-for="(item, index) in formattedProjects"
        :key="item.id ?? index"
        v-reveal="{ self: true, y: 40, delay: (index % 2) * 0.1 }"
        class="flex flex-col lg:flex-row items-center gap-10"
        :class="{ 'lg:flex-row-reverse': index % 2 !== 0 }"
      >
        <div class="w-full lg:w-1/2">
          <div class="rounded-2xl overflow-hidden apple-product-shadow border border-white/10 bg-[#0d0c17] relative aspect-[16/10]">
            <img
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              @error="onImgError"
              class="work-img w-full h-full object-cover transition-transform duration-500 hover:scale-102"
            />
            <div class="img-fallback absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#09090d] p-6 text-center">
              <span class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-sm text-[#FF512F]">
                SYS
              </span>
              <span class="text-base font-semibold text-[#f5f5f7]">{{ item.title }}</span>
              <span class="text-xs font-mono text-[#adabc7]">// Verified Architecture</span>
            </div>
          </div>
        </div>

        <div class="w-full lg:w-1/2 flex flex-col justify-center">
          <div class="flex items-center gap-2 mb-1.5">
            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-[#adabc7]">{{ item.category }}</span>
            <span class="text-white/20">•</span>
            <span class="text-xs font-mono text-[#FF512F]">{{ item.role }}</span>
          </div>
          <h3 class="text-2xl lg:text-3xl font-semibold text-[#f5f5f7] tracking-tight mb-2.5">{{ item.title }}</h3>
          <p class="apple-body text-[#adabc7] leading-relaxed text-sm mb-3">{{ item.description }}</p>
          <div class="p-3 rounded-xl bg-white/[0.02] border border-white/5 mb-4 flex items-start gap-2">
            <span class="text-[#FF512F] text-xs font-mono mt-0.5">✓</span>
            <p class="text-xs text-[#f5f5f7]/90 leading-snug">{{ item.outcome }}</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.04] text-xs text-[#f5f5f7]">{{ item.year }}</span>
            <button @click="router.push('/works')" class="text-xs font-mono text-[#FF512F] hover:underline cursor-pointer">Explore Specs →</button>
          </div>
        </div>
      </div>
    </div>

    <!-- See More CTA -->
    <div v-if="formattedProjects.length >= 3" class="flex justify-center mt-16">
      <Button label="View All Works" variant="secondary" size="md" @click="router.push('/works')" />
    </div>
  </section>
</template>

<style scoped>
.url-panel {
  white-space: nowrap;
  overflow: hidden;
}
</style>
