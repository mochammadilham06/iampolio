<script setup lang="ts">
import type Lenis from 'lenis';
import type { Ref } from 'vue';
import { computed, inject, onMounted, onUnmounted, ref } from 'vue';
import { ProjectServices } from '@/service';
import { enrichProject, type EnrichedProject } from '@/service/mock';

type WorkItem = EnrichedProject;

const lenis = inject<Ref<Lenis | null>>('lenis', ref(null));
const { getProjects } = ProjectServices();

const rawProjects = ref<Array<Record<string, any>>>([]);
const isLoading = ref(true);
const selectedFilter = ref('All');
const searchQuery = ref('');
const imageErrors = ref<Record<string, boolean>>({});
const activeModalProject = ref<WorkItem | null>(null);
const activeScreenshotIndex = ref(0);

const formattedProjects = computed<WorkItem[]>(() =>
  rawProjects.value.map((item: any, idx: number) => enrichProject(item, idx))
);

const filterTabs = [
  'All',
  'Featured Flagships',
  'Enterprise & Banking',
  'Full-Stack & Systems',
  'Web Platforms',
];

const getTabCount = (tab: string): number => {
  if (tab === 'All') return formattedProjects.value.length;
  if (tab === 'Featured Flagships') return formattedProjects.value.filter((p) => p.featured).length;
  return formattedProjects.value.filter((p) => p.category === tab).length;
};

const filteredProjects = computed(() => {
  return formattedProjects.value.filter((p) => {
    let matchesFilter = true;
    if (selectedFilter.value === 'Featured Flagships') {
      matchesFilter = p.featured;
    } else if (selectedFilter.value !== 'All') {
      matchesFilter = p.category === selectedFilter.value;
    }

    const q = searchQuery.value.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.problem.toLowerCase().includes(q) ||
      p.architecture.toLowerCase().includes(q) ||
      p.outcome.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));

    return matchesFilter && matchesSearch;
  });
});

const handleFetch = async () => {
  isLoading.value = true;
  try {
    const res = await getProjects();
    rawProjects.value = res.myportfolio_portfolio || res || [];
  } catch (err) {
    console.error('[getProject]: ', err);
  } finally {
    isLoading.value = false;
  }
};

const onImgError = (id: string) => {
  imageErrors.value[id] = true;
};

const hasValidImage = (project: WorkItem): boolean => {
  if (!project.image) return false;
  if (imageErrors.value[project.id]) return false;
  return true;
};

const openProjectModal = (project: WorkItem) => {
  activeModalProject.value = project;
  activeScreenshotIndex.value = 0;
  lenis.value?.stop();
  document.documentElement.classList.add('lenis-stopped');
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  activeModalProject.value = null;
  lenis.value?.start();
  document.documentElement.classList.remove('lenis-stopped');
  document.body.style.overflow = '';
};

// Modal navigation (Previous & Next project)
const currentModalIndex = computed(() => {
  if (!activeModalProject.value) return -1;
  return filteredProjects.value.findIndex((p) => p.id === activeModalProject.value?.id);
});

const navigateModal = (direction: 'prev' | 'next') => {
  const list = filteredProjects.value;
  if (!list.length) return;
  let idx = currentModalIndex.value;
  if (direction === 'prev') {
    idx = idx <= 0 ? list.length - 1 : idx - 1;
  } else {
    idx = idx >= list.length - 1 ? 0 : idx + 1;
  }
  activeModalProject.value = list[idx];
  activeScreenshotIndex.value = 0;
};

const onKeyDown = (e: KeyboardEvent) => {
  if (!activeModalProject.value) return;
  if (e.key === 'Escape') {
    closeModal();
  } else if (e.key === 'ArrowLeft') {
    navigateModal('prev');
  } else if (e.key === 'ArrowRight') {
    navigateModal('next');
  }
};

onMounted(() => {
  handleFetch();
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
  lenis.value?.start();
  document.documentElement.classList.remove('lenis-stopped');
  document.body.style.overflow = '';
});
</script>

<template>
  <div class="text-[#f5f5f7] min-h-screen px-4 py-8 md:p-8 bg-[#09090d] relative overflow-x-clip">
    <!-- Linear-style Aurora Glow (Subtle and restrained) -->
    <div class="aurora-beam absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[450px] pointer-events-none opacity-40"></div>

    <div class="relative z-10 pt-20 pb-16 md:py-24 max-w-7xl mx-auto">
      <!-- Apple Editorial Header -->
      <div v-reveal="{ y: 35 }" class="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
        <div>
          <span class="apple-caption uppercase tracking-[0.2em] text-[#adabc7] font-medium block mb-2.5">
            Engineering Archive
          </span>
          <h1 class="apple-hero-display tracking-tight text-[#f5f5f7]">
            Selected Works
          </h1>
        </div>

        <div class="md:max-w-md">
          <p class="apple-body text-[#adabc7]">
            Flagship enterprise platforms, distributed microservices, and high-concurrency software architectures delivered for banking, telecommunications, and high-growth services.
          </p>
        </div>
      </div>

      <!-- Controls: Category & Tech Filters Bar -->
      <div v-reveal="{ y: 25, delay: 0.1 }" class="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
        <!-- Category Filter Tabs -->
        <div class="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none" role="tablist">
          <button
            v-for="tab in filterTabs"
            :key="tab"
            role="tab"
            :aria-selected="selectedFilter === tab"
            @click="selectedFilter = tab"
            class="px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 shrink-0 cursor-pointer border active:scale-95"
            :class="
              selectedFilter === tab
                ? 'bg-[#FF512F] text-white border-[#FF512F] font-medium'
                : 'bg-white/[0.03] text-[#adabc7] border-white/10 hover:border-white/20 hover:text-[#f5f5f7]'
            "
          >
            {{ tab }}
            <span class="ml-1 opacity-75 text-[11px]">
              ({{ getTabCount(tab) }})
            </span>
          </button>
        </div>

        <!-- Search / Tech Filter Input -->
        <div class="relative w-full lg:w-80">
          <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#adabc7]/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by stack, keyword, or role..."
            aria-label="Filter projects"
            class="w-full pl-10 pr-9 py-2 rounded-full text-xs bg-white/[0.04] border border-white/10 text-[#f5f5f7] placeholder-[#adabc7]/60 focus:outline-none focus:border-[#FF512F] transition-all"
          />
          <button
            v-if="searchQuery"
            @click="searchQuery = ''"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#adabc7] hover:text-white"
            aria-label="Clear search"
          >
            ✕
          </button>
        </div>
      </div>

      <!-- Skeleton Loading State -->
      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="m in 6"
          :key="m"
          class="rounded-2xl bg-white/[0.02] border border-white/10 h-[480px] animate-pulse"
        ></div>
      </div>

      <!-- Empty State -->
      <div
        v-else-if="!filteredProjects.length"
        class="py-24 text-center rounded-2xl border border-white/10 bg-white/[0.02] max-w-2xl mx-auto"
      >
        <div class="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 text-[#FF512F] font-mono text-sm">
          00
        </div>
        <h3 class="text-lg font-semibold text-[#f5f5f7]">No matching software projects found</h3>
        <p class="text-sm text-[#adabc7] mt-1.5 max-w-md mx-auto">
          No projects match the current filter or query "{{ searchQuery }}". Try clearing your keyword or selecting another category.
        </p>
        <button
          @click="selectedFilter = 'All'; searchQuery = ''"
          class="mt-5 px-5 py-2 rounded-full text-xs font-mono bg-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </div>

      <!-- Project Grid with Stable Geometry (Prevents Layout Jumps) -->
      <div
        v-else
        v-reveal="{ stagger: 0.08, y: 35 }"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
      >
        <article
          v-for="(project, pIdx) in filteredProjects"
          :key="project.id"
          v-spotlight
          class="spotlight-card group rounded-2xl bg-[#0c0b13] border border-white/10 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-[#100f19] apple-product-shadow"
        >
          <!-- Card Visual Preview (16:10 Aspect Ratio) -->
          <div class="relative aspect-[16/10] w-full bg-[#07060a] overflow-hidden border-b border-white/10">
            <!-- macOS Window Header Bar -->
            <div class="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-3.5 py-2 bg-[#09090d]/90 backdrop-blur-md border-b border-white/5">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[#28C840]/80"></span>
              </div>
              <span class="font-mono text-[10px] text-[#adabc7]/70 truncate max-w-[180px]">
                {{ project.slug }}.sys
              </span>
              <div class="flex items-center gap-2">
                <span
                  v-if="project.featured"
                  class="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#FF512F]/15 border border-[#FF512F]/30 text-[#FF512F] font-medium"
                >
                  FLAGSHIP
                </span>
                <span class="text-[10px] font-mono text-[#adabc7]">{{ project.year }}</span>
              </div>
            </div>

            <!-- Preview Image (with eager/high priority for top cards, lazy for rest) -->
            <div v-if="hasValidImage(project)" class="w-full h-full pt-8 cursor-pointer" @click="openProjectModal(project)">
              <img
                :src="project.image"
                :alt="project.title + ' preview'"
                :loading="pIdx < 3 ? 'eager' : 'lazy'"
                :fetchpriority="pIdx < 3 ? 'high' : 'auto'"
                class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-103 opacity-90 group-hover:opacity-100"
                @error="onImgError(project.id)"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0c0b13] via-transparent to-transparent pointer-events-none"></div>
            </div>

            <!-- Architectural Blueprint Fallback -->
            <div
              v-else
              class="w-full h-full pt-8 p-5 flex flex-col justify-between relative overflow-hidden select-none bg-gradient-to-br from-[#0c0b13] via-[#09090d] to-[#12101e] cursor-pointer"
              @click="openProjectModal(project)"
            >
              <div class="absolute inset-0 bg-grid opacity-30 pointer-events-none"></div>

              <div class="relative z-10 flex items-center justify-between">
                <span class="text-[10px] font-mono tracking-widest text-[#FF512F] uppercase">
                  SPEC_MESH // {{ project.monogram }}
                </span>
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Verified Platform
                </span>
              </div>

              <div class="relative z-10 flex items-center justify-center my-auto">
                <div class="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-xl font-mono font-semibold text-[#f5f5f7]">
                  {{ project.monogram }}
                </div>
              </div>

              <div class="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#adabc7]/60 border-t border-white/5 pt-2">
                <span>{{ project.category.toUpperCase() }}</span>
                <span>STATUS: PRODUCTION</span>
              </div>
            </div>
          </div>

          <!-- Card Content Body -->
          <div class="p-6 flex flex-col justify-between flex-grow">
            <div>
              <!-- Category Pill & Role -->
              <div class="flex items-center justify-between gap-2 mb-2.5">
                <span class="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border border-white/10 bg-white/[0.03] text-[#adabc7]">
                  {{ project.category }}
                </span>
                <span class="text-[11px] font-medium text-[#adabc7]/80 truncate">
                  {{ project.role }}
                </span>
              </div>

              <!-- Title -->
              <h3
                @click="openProjectModal(project)"
                class="text-xl font-semibold tracking-tight text-[#f5f5f7] mb-2.5 group-hover:text-white transition-colors cursor-pointer"
              >
                {{ project.title }}
              </h3>

              <!-- Scannable Problem/Context Statement -->
              <p class="text-xs text-[#adabc7] leading-relaxed line-clamp-2 mb-4">
                {{ project.problem }}
              </p>

              <!-- Scannable Key Outcome Highlight -->
              <div class="p-3 rounded-xl bg-white/[0.02] border border-white/5 mb-5 flex items-start gap-2.5">
                <span class="w-4 h-4 rounded-full bg-[#FF512F]/15 border border-[#FF512F]/30 text-[#FF512F] flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                  ✓
                </span>
                <p class="text-xs text-[#f5f5f7]/90 leading-snug line-clamp-2">
                  <span class="font-medium text-[#f5f5f7]">Outcome:</span> {{ project.outcome }}
                </p>
              </div>
            </div>

            <div>
              <!-- Tech Stack Tags (Clean & Disciplined) -->
              <div class="flex flex-wrap gap-1.5 mb-5">
                <span
                  v-for="tag in project.tags.slice(0, 4)"
                  :key="tag"
                  class="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] border border-white/5 text-[#adabc7]"
                >
                  {{ tag }}
                </span>
                <span
                  v-if="project.tags.length > 4"
                  class="px-1.5 py-0.5 rounded text-[10px] font-mono text-[#adabc7]/70"
                >
                  +{{ project.tags.length - 4 }}
                </span>
              </div>

              <!-- Card Action Row -->
              <div class="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  @click="openProjectModal(project)"
                  class="inline-flex items-center gap-1.5 text-xs font-medium text-[#f5f5f7] hover:text-white transition-colors cursor-pointer group/btn"
                >
                  <span>Inspect Case Study</span>
                  <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 text-[#FF512F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <div class="flex items-center gap-2">
                  <a
                    v-if="project.repo"
                    :href="project.repo"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Repository"
                    class="p-1.5 rounded-full text-[#adabc7] hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>

                  <a
                    v-if="project.link"
                    :href="project.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FF512F]/15 hover:bg-[#FF512F] text-[#FF512F] hover:text-white border border-[#FF512F]/30 text-xs font-mono transition-all duration-200 cursor-pointer active:scale-95"
                  >
                    <span>Live</span>
                    <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Effortless & Informative Case Study Inspection Modal -->
    <Teleport to="body">
      <transition name="modal">
        <div
          v-if="activeModalProject"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="'modal-title-' + activeModalProject.id"
          data-lenis-prevent
          @wheel.stop
          @touchmove.stop
          class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl"
          @click.self="closeModal"
        >
          <div
            v-spotlight
            data-lenis-prevent
            @wheel.stop
            class="spotlight-card relative w-full max-w-3xl my-auto rounded-2xl border border-white/15 bg-[#0e0d17] p-5 sm:p-8 apple-product-shadow overflow-hidden text-[#f5f5f7] max-h-[92vh] flex flex-col"
          >
            <!-- Top Controls: Prev/Next project & Close button -->
            <div class="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  @click="navigateModal('prev')"
                  class="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 hover:bg-white/10 text-[#adabc7] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                  aria-label="Previous project"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  @click="navigateModal('next')"
                  class="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 hover:bg-white/10 text-[#adabc7] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                  aria-label="Next project"
                >
                  Next →
                </button>
                <span class="text-[11px] font-mono text-[#adabc7]/60 ml-2 hidden sm:inline-block">
                  Keyboard: ← / → / ESC
                </span>
              </div>

              <button
                type="button"
                @click="closeModal"
                class="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center text-[#adabc7] hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <!-- Scrollable Case Study Body (Strictly isolated from Lenis & parent scroll) -->
            <div
              data-lenis-prevent
              @wheel.stop
              class="flex-1 min-h-0 overflow-y-auto overscroll-contain py-5 space-y-6 pr-2 scrollbar-thin"
            >
              <!-- Meta Header -->
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-2">
                  <span class="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#FF512F]/15 border border-[#FF512F]/30 text-[#FF512F] uppercase">
                    {{ activeModalProject.category }}
                  </span>
                  <span class="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/10 text-[#adabc7]">
                    {{ activeModalProject.role }}
                  </span>
                  <span class="text-xs font-mono text-[#adabc7]">
                    Timeline: {{ activeModalProject.year }}
                  </span>
                </div>

                <h2
                  :id="'modal-title-' + activeModalProject.id"
                  class="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f5f5f7]"
                >
                  {{ activeModalProject.title }}
                </h2>
              </div>

              <!-- Screenshot Gallery Switcher -->
              <div v-if="hasValidImage(activeModalProject)" class="space-y-3">
                <div class="rounded-xl overflow-hidden border border-white/10 bg-black/60 aspect-[16/9] relative">
                  <img
                    :src="activeModalProject.images[activeScreenshotIndex] || activeModalProject.image"
                    :alt="activeModalProject.title + ' screenshot view ' + (activeScreenshotIndex + 1)"
                    class="w-full h-full object-cover object-top"
                  />
                </div>

                <!-- Gallery view toggle if multiple screenshots exist -->
                <div v-if="activeModalProject.images.length > 1" class="flex items-center gap-2 justify-center">
                  <button
                    v-for="(_, idx) in activeModalProject.images"
                    :key="idx"
                    @click="activeScreenshotIndex = idx"
                    class="px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer border"
                    :class="
                      activeScreenshotIndex === idx
                        ? 'bg-[#FF512F] border-[#FF512F] text-white'
                        : 'bg-white/5 border-white/10 text-[#adabc7] hover:text-white'
                    "
                  >
                    {{ idx === 0 ? '1. System Overview' : '2. Production Dashboard' }}
                  </button>
                </div>
              </div>

              <!-- Section 1: The Context & Problem -->
              <div class="space-y-2">
                <h4 class="text-xs font-mono uppercase tracking-wider text-[#FF512F]">
                  // 01. The Problem & Engineering Challenge
                </h4>
                <p class="text-sm text-[#adabc7] leading-relaxed">
                  {{ activeModalProject.problem }}
                </p>
              </div>

              <!-- Section 2: Architecture & Technical Decisions -->
              <div class="space-y-2">
                <h4 class="text-xs font-mono uppercase tracking-wider text-[#FF512F]">
                  // 02. Architectural Solution & Key Decisions
                </h4>
                <p class="text-sm text-[#adabc7] leading-relaxed">
                  {{ activeModalProject.architecture }}
                </p>
              </div>

              <!-- Section 3: Technical Challenges Solved -->
              <div class="space-y-2">
                <h4 class="text-xs font-mono uppercase tracking-wider text-[#FF512F]">
                  // 03. Key Technical Challenges Solved
                </h4>
                <ul class="space-y-2 pt-1">
                  <li
                    v-for="(challenge, cIdx) in activeModalProject.keyChallenges"
                    :key="cIdx"
                    class="flex items-start gap-2.5 text-xs text-[#adabc7] leading-relaxed"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-[#FF512F] mt-1.5 shrink-0"></span>
                    <span>{{ challenge }}</span>
                  </li>
                </ul>
              </div>

              <!-- Section 4: Quantitative Impact & Outcomes -->
              <div class="space-y-3 pt-2">
                <h4 class="text-xs font-mono uppercase tracking-wider text-[#FF512F]">
                  // 04. Validated Engineering Impact
                </h4>

                <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div
                    v-for="(metric, mIdx) in activeModalProject.impactMetrics"
                    :key="mIdx"
                    class="p-3.5 rounded-xl bg-white/[0.03] border border-white/5"
                  >
                    <span class="text-[10px] font-mono uppercase text-[#adabc7] block">
                      {{ metric.label }}
                    </span>
                    <span class="text-lg font-semibold text-[#f5f5f7] mt-1 block">
                      {{ metric.value }}
                    </span>
                  </div>
                </div>

                <p class="text-xs text-[#adabc7] leading-relaxed pt-1">
                  {{ activeModalProject.outcome }}
                </p>
              </div>

              <!-- Section 5: Technical Stack Matrix -->
              <div class="pt-2">
                <h4 class="text-xs font-mono uppercase tracking-wider text-[#adabc7] block mb-2.5">
                  Core Technologies &amp; Toolchain
                </h4>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tag in activeModalProject.tags"
                    :key="tag"
                    class="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-[#f5f5f7]"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Modal Footer Action Row -->
            <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10 shrink-0">
              <span class="text-xs font-mono text-[#adabc7]/70 hidden sm:inline-block">
                Project {{ (currentModalIndex + 1) }} of {{ filteredProjects.length }}
              </span>

              <div class="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  @click="closeModal"
                  class="px-5 py-2 rounded-full text-xs font-mono border border-white/10 text-[#adabc7] hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>

                <a
                  v-if="activeModalProject.repo"
                  :href="activeModalProject.repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-5 py-2 rounded-full text-xs font-mono bg-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Repository</span>
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>

                <a
                  v-if="activeModalProject.link"
                  :href="activeModalProject.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-6 py-2 rounded-full text-xs font-mono bg-[#FF512F] hover:bg-[#FF6445] text-white transition-all cursor-pointer font-medium inline-flex items-center gap-1.5 active:scale-95"
                >
                  <span>Visit Platform</span>
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.97);
}
</style>
