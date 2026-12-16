<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { ExperienceService } from '@/service';

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  description: string;
  tech_stack: string[];
  start_date: string;
  end_date: string;
  link?: string;
  is_active: boolean;
  status: 'ACTIVE' | 'COMPLETED';
  category?: 'banking' | 'consultancy' | 'agency';
  monogram?: string;
  duration?: string;
  highlights: string[];
}

const { getExperience } = ExperienceService();
const isLoading = ref(true);
const rawExperiences = ref<any[]>([]);
const selectedFilter = ref<'all' | 'banking' | 'consultancy'>('all');

const COMPANY_ENRICHMENT: Record<
  string,
  {
    category: 'banking' | 'consultancy' | 'agency';
    monogram: string;
    duration: string;
    linkTitle: string;
    linkUrl: string;
    normalizedRole: string;
  }
> = {
  'PT Bank Rakyat Indonesia, Tbk': {
    category: 'banking',
    monogram: 'BRI',
    duration: 'Jan 2026 - Present',
    linkTitle: 'bri.co.id',
    linkUrl: 'https://bri.co.id',
    normalizedRole: 'Associate IT Project Officer',
  },
  'PT Orde Digital Intelektual': {
    category: 'banking',
    monogram: 'ORD',
    duration: 'Jun 2023 - Jan 2026 • 2 yrs 8 mos',
    linkTitle: 'ordent.co',
    linkUrl: 'https://ordent.co',
    normalizedRole: 'Software Engineer - Enterprise Platforms',
  },
  'Accenture': {
    category: 'consultancy',
    monogram: 'ACN',
    duration: 'Dec 2023 - Mar 2024 • 4 mos',
    linkTitle: 'accenture.com',
    linkUrl: 'https://www.accenture.com',
    normalizedRole: 'Software Engineer - Client Systems',
  },
  'PT Gebra Kreativa Global': {
    category: 'agency',
    monogram: 'GKG',
    duration: 'Mar 2023 - Jun 2023 • 4 mos',
    linkTitle: 'oxinos.id',
    linkUrl: 'https://www.oxinos.id',
    normalizedRole: 'Software Engineer - Web Applications',
  },
};

const experiences = computed<ExperienceItem[]>(() => {
  return rawExperiences.value.map((item, idx) => {
    const enrichment = COMPANY_ENRICHMENT[item.company] || {
      category: 'consultancy',
      monogram: item.company?.slice(0, 3)?.toUpperCase() || 'ENG',
      duration: `${item.start_date} - ${item.end_date}`,
      linkTitle: 'Company Link',
      linkUrl: item.link || '',
      normalizedRole: item.role,
    };

    // Extract bullet points from description
    const descLines = String(item.description || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const summary = descLines.find((l) => !l.startsWith('•')) || descLines[0] || '';
    const highlights = descLines
      .filter((l) => l.startsWith('•'))
      .map((l) => l.replace(/^•\s*/, ''));

    return {
      id: item.id ?? `exp-${idx}`,
      role: enrichment.normalizedRole,
      company: item.company,
      description: summary,
      highlights: highlights.length ? highlights : [],
      tech_stack: item.tech_stack || ['TypeScript', 'Software Engineering'],
      start_date: item.start_date,
      end_date: item.end_date,
      link: enrichment.linkUrl || item.link,
      is_active: Boolean(item.is_active),
      status: item.is_active ? 'ACTIVE' : 'COMPLETED',
      category: enrichment.category,
      monogram: enrichment.monogram,
      duration: enrichment.duration,
    };
  });
});

const filteredExperiences = computed(() => {
  if (selectedFilter.value === 'all') return experiences.value;
  if (selectedFilter.value === 'banking') {
    return experiences.value.filter((e) => e.category === 'banking');
  }
  return experiences.value.filter((e) => e.category === 'consultancy' || e.category === 'agency');
});

const handleGetExperience = async () => {
  isLoading.value = true;
  try {
    const res = await getExperience();
    rawExperiences.value = res?.myportfolio_experience || [];
  } catch (error) {
    console.error('[getExperience]: ', error);
  } finally {
    isLoading.value = false;
  }
};

const handleDownloadCV = () => {
  window.open(
    'https://drive.google.com/file/d/18pZ1UrONICWv_xCaMizgYU2DnNS5N3hG/view?usp=sharing',
    '_blank'
  );
};

onMounted(() => {
  handleGetExperience();
});
</script>

<template>
  <div class="min-h-screen text-[#f5f5f7] px-4 pt-28 pb-20 md:p-8 md:py-24 relative overflow-hidden bg-[#09090d]">
    <!-- Linear-style Ambient Aurora Flare -->
    <div class="aurora-beam absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[450px] pointer-events-none opacity-50"></div>

    <div class="max-w-5xl mx-auto relative z-10">
      <!-- Apple Editorial Header -->
      <div v-reveal="{ y: 40 }" class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <span class="apple-caption uppercase tracking-[0.25em] text-[#adabc7] font-medium block mb-3">
            Professional Experience
          </span>
          <h1 class="apple-hero-display tracking-tight text-[#f5f5f7]">
            Work History &amp; Impact
          </h1>
          <p class="apple-body text-[#adabc7] mt-3 max-w-xl">
            A proven engineering track record across state-owned banking, global technology consulting, and enterprise digital platforms—specializing in high-concurrency transactional systems, distributed microservices, and enterprise software architectures.
          </p>
        </div>

        <!-- Metric Badges -->
        <div class="flex gap-6 text-left md:text-right" v-if="!isLoading">
          <div class="border-l md:border-l-0 md:border-r border-white/10 pl-4 md:pl-0 md:pr-6">
            <span class="text-[11px] font-mono uppercase tracking-wider text-[#adabc7] block">Track Record</span>
            <span class="text-2xl font-semibold text-[#f5f5f7]">{{ new Date().getFullYear() - 2023 }}+ Years</span>
          </div>
          <div>
            <span class="text-[11px] font-mono uppercase tracking-wider text-[#adabc7] block">Enterprise Scope</span>
            <span class="text-2xl font-semibold text-[#f5f5f7]">4 Organizations</span>
          </div>
        </div>
      </div>

      <!-- Filter Category Pills -->
      <div v-reveal="{ y: 20, delay: 0.1 }" class="flex items-center gap-2 mb-12 pb-4 border-b border-white/10">
        <button
          @click="selectedFilter = 'all'"
          class="px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer border active:scale-95"
          :class="
            selectedFilter === 'all'
              ? 'bg-[#FF512F] text-white border-[#FF512F] shadow-[0_0_16px_rgba(255,81,47,0.35)]'
              : 'bg-white/[0.03] text-[#adabc7] border-white/10 hover:border-white/20 hover:text-white'
          "
        >
          All Milestones ({{ experiences.length }})
        </button>
        <button
          @click="selectedFilter = 'banking'"
          class="px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer border active:scale-95"
          :class="
            selectedFilter === 'banking'
              ? 'bg-[#FF512F] text-white border-[#FF512F] shadow-[0_0_16px_rgba(255,81,47,0.35)]'
              : 'bg-white/[0.03] text-[#adabc7] border-white/10 hover:border-white/20 hover:text-white'
          "
        >
          Enterprise Banking
        </button>
        <button
          @click="selectedFilter = 'consultancy'"
          class="px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer border active:scale-95"
          :class="
            selectedFilter === 'consultancy'
              ? 'bg-[#FF512F] text-white border-[#FF512F] shadow-[0_0_16px_rgba(255,81,47,0.35)]'
              : 'bg-white/[0.03] text-[#adabc7] border-white/10 hover:border-white/20 hover:text-white'
          "
        >
          Consulting &amp; Solutions
        </button>
      </div>

      <!-- Timeline Structure -->
      <div class="relative">
        <!-- Connecting Hairline Spine with Gradient Glow -->
        <div class="absolute left-3.5 md:left-5 top-4 bottom-8 w-px bg-gradient-to-b from-[#FF512F] via-white/15 to-white/5"></div>

        <!-- Skeleton -->
        <div v-if="isLoading" class="space-y-8">
          <div v-for="i in 3" :key="i" class="relative ml-10 md:ml-14">
            <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-8 h-48 animate-pulse"></div>
          </div>
        </div>

        <!-- Experience Card List -->
        <div v-else v-reveal="{ stagger: 0.1, y: 40 }" class="space-y-8">
          <div
            v-for="(exp, index) in filteredExperiences"
            :key="exp.id ?? index"
            class="relative ml-10 md:ml-14 group"
          >
            <!-- Timeline Node Indicator -->
            <div
              class="absolute -left-[35px] md:-left-[46px] top-7 w-4 h-4 rounded-full border-2 border-[#09090d] z-20 transition-all duration-300 flex items-center justify-center"
              :class="
                exp.status === 'ACTIVE'
                  ? 'bg-[#FF512F] shadow-[0_0_16px_#FF512F]'
                  : 'bg-white/20 group-hover:bg-[#FF512F] group-hover:shadow-[0_0_12px_#FF512F]'
              "
            >
              <div v-if="exp.status === 'ACTIVE'" class="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>

            <!-- Apple & Linear Spotlight Card -->
            <div
              v-spotlight
              class="spotlight-card group rounded-2xl border border-white/10 bg-[#0c0b13] p-6 md:p-8 transition-all duration-300 hover:border-white/25 hover:bg-[#100f19] apple-product-shadow"
            >
              <!-- Card Header Row -->
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-white/5">
                <div class="flex items-center gap-3">
                  <!-- Monogram Badge -->
                  <div class="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center font-mono font-bold text-xs text-[#FF512F] group-hover:border-[#FF512F]/40 transition-colors">
                    {{ exp.monogram }}
                  </div>
                  <div>
                    <h3 class="text-base font-semibold text-[#f5f5f7] tracking-tight flex items-center gap-2">
                      <span>{{ exp.company }}</span>
                      <a
                        v-if="exp.link"
                        :href="exp.link"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-xs text-[#adabc7] hover:text-[#FF512F] transition-colors inline-flex items-center"
                        :title="exp.company"
                      >
                        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </h3>
                    <span class="text-xs font-mono text-[#adabc7]/70 block mt-0.5">
                      {{ exp.duration }}
                    </span>
                  </div>
                </div>

                <!-- Status Pill -->
                <div>
                  <span
                    v-if="exp.status === 'ACTIVE'"
                    class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-mono"
                  >
                    <span class="relative flex h-1.5 w-1.5">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    Current Role
                  </span>
                  <span
                    v-else
                    class="rounded-full px-3 py-1 border border-white/10 bg-white/[0.03] text-xs font-mono text-[#adabc7]"
                  >
                    Milestone Completed
                  </span>
                </div>
              </div>

              <!-- Role Title -->
              <h2 class="text-2xl md:text-3xl font-semibold text-[#f5f5f7] tracking-tight mb-3 group-hover:text-white transition-colors">
                {{ exp.role }}
              </h2>

              <!-- Summary Description -->
              <p v-if="exp.description" class="apple-body text-sm text-[#adabc7] leading-relaxed mb-4">
                {{ exp.description }}
              </p>

              <!-- Key Achievements / Highlights -->
              <div v-if="exp.highlights.length" class="space-y-2 mb-6 pt-1">
                <div
                  v-for="(hl, hIdx) in exp.highlights"
                  :key="hIdx"
                  class="flex items-start gap-2.5 text-xs text-[#adabc7] leading-relaxed"
                >
                  <span class="mt-1 w-1.5 h-1.5 rounded-full bg-[#FF512F] shrink-0"></span>
                  <span>{{ hl }}</span>
                </div>
              </div>

              <!-- Tech Stack Badges -->
              <div class="flex flex-wrap items-center gap-1.5 pt-4 border-t border-white/5">
                <span class="text-[10px] font-mono uppercase text-[#adabc7]/50 mr-1.5">Stack:</span>
                <span
                  v-for="tech in exp.tech_stack"
                  :key="tech"
                  class="px-2.5 py-0.5 text-xs font-mono rounded-full bg-white/[0.03] border border-white/10 text-[#f5f5f7] hover:border-white/20 transition-colors cursor-default"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Executive Inquiry & Resume Banner -->
      <div
        v-reveal="{ y: 30, delay: 0.15 }"
        v-spotlight
        class="spotlight-card rounded-2xl border border-white/10 bg-[#0c0b13] p-8 mt-16 flex flex-col md:flex-row items-center justify-between gap-6 apple-product-shadow"
      >
        <div class="max-w-xl text-center md:text-left">
          <span class="text-xs font-mono uppercase tracking-[0.2em] text-[#FF512F] block mb-1">
            Documentation &amp; Background
          </span>
          <h3 class="text-2xl font-semibold text-[#f5f5f7] tracking-tight">
            Need complete engineering credentials?
          </h3>
          <p class="text-xs text-[#adabc7] mt-1.5 leading-relaxed">
            Download the comprehensive PDF curriculum vitae detailing architectural impact, enterprise deliverables, and references.
          </p>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <button
            @click="handleDownloadCV"
            class="px-6 py-2.5 rounded-full bg-[#FF512F] hover:bg-[#FF6445] text-white text-xs font-mono font-medium transition-all duration-200 active:scale-95 cursor-pointer shadow-[0_0_20px_rgba(255,81,47,0.35)]"
          >
            Download PDF Resume
          </button>
          <a
            href="https://www.linkedin.com/in/mochilham1006/"
            target="_blank"
            rel="noopener noreferrer"
            class="px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10 text-[#f5f5f7] text-xs font-mono transition-all duration-200 active:scale-95 cursor-pointer"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
