<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from 'vue-router';
import { EASE, prefersReducedMotion } from '@/utils/animations';

gsap.registerPlugin(ScrollTrigger);

const heroRef = ref<HTMLElement | null>(null);
const consoleRef = ref<HTMLElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
const activeTab = ref<'services' | 'performance' | 'stack'>('services');
const router = useRouter();

let ctx: gsap.Context | null = null;
let animFrameId: number | null = null;

/** Interactive Constellation Particle Canvas for Distributed Systems vibe */
const initMeshCanvas = () => {
  const canvas = canvasRef.value;
  if (!canvas || prefersReducedMotion()) return;

  const ctx2d = canvas.getContext('2d');
  if (!ctx2d) return;

  let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
  let height = (canvas.height = canvas.parentElement?.clientHeight || 900);

  const onResize = () => {
    if (!canvas || !canvas.parentElement) return;
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
  };
  window.addEventListener('resize', onResize);

  interface Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    isPrimary?: boolean;
  }

  const nodeCount = Math.min(48, Math.floor(width / 30));
  const nodes: Node[] = [];

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() > 0.85 ? 2.5 : 1.5,
      isPrimary: Math.random() > 0.8,
    });
  }

  let mouseX = -9999;
  let mouseY = -9999;

  const onMouseMove = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  };
  window.addEventListener('mousemove', onMouseMove);

  const render = () => {
    ctx2d.clearRect(0, 0, width, height);

    // Draw connection lines
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      // Mouse interactivity: gentle repel
      const dxm = a.x - mouseX;
      const dym = a.y - mouseY;
      const distM = Math.sqrt(dxm * dxm + dym * dym);
      if (distM < 120) {
        a.x += (dxm / distM) * 0.8;
        a.y += (dym / distM) * 0.8;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.18;
          ctx2d.beginPath();
          ctx2d.moveTo(a.x, a.y);
          ctx2d.lineTo(b.x, b.y);
          ctx2d.strokeStyle = a.isPrimary || b.isPrimary
            ? `rgba(255, 81, 47, ${alpha * 1.5})`
            : `rgba(255, 255, 255, ${alpha})`;
          ctx2d.lineWidth = 0.8;
          ctx2d.stroke();
        }
      }

      // Draw node dot
      ctx2d.beginPath();
      ctx2d.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx2d.fillStyle = a.isPrimary
        ? 'rgba(255, 81, 47, 0.75)'
        : 'rgba(245, 245, 247, 0.45)';
      ctx2d.fill();
    }

    animFrameId = requestAnimationFrame(render);
  };

  animFrameId = requestAnimationFrame(render);

  return () => {
    window.removeEventListener('resize', onResize);
    window.removeEventListener('mousemove', onMouseMove);
    if (animFrameId) cancelAnimationFrame(animFrameId);
  };
};

let cleanupCanvas: (() => void) | undefined;

onMounted(() => {
  cleanupCanvas = initMeshCanvas();

  if (prefersReducedMotion() || !heroRef.value) return;

  ctx = gsap.context(() => {
    // Intro: text lines rise with Apple mask reveal
    gsap.from('.hero-line', {
      yPercent: 115,
      duration: 1.1,
      stagger: 0.12,
      ease: EASE,
      delay: 0.15,
    });

    // Intro: elements fade in sequentially
    gsap.from('.hero-fade', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.45,
    });

    // Scroll: 3D perspective tilt effect on interface console (Linear / Apple style)
    if (consoleRef.value) {
      gsap.fromTo(
        consoleRef.value,
        {
          rotateX: 18,
          scale: 0.94,
          y: 40,
          transformOrigin: '50% 0%',
        },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.value,
            start: 'top top',
            end: 'bottom 40%',
            scrub: 0.8,
          },
        }
      );
    }
  }, heroRef.value);
});

onUnmounted(() => {
  cleanupCanvas?.();
  ctx?.revert();
});

const scrollToWork = () => {
  const showcase = document.getElementById('featured-showcase');
  if (showcase) {
    showcase.scrollIntoView({ behavior: 'smooth' });
  } else {
    router.push('/works');
  }
};

const handleTalk = () => {
  window.open('https://www.linkedin.com/in/mochilham1006/', '_blank');
};
</script>

<template>
  <section
    ref="heroRef"
    class="hero-section relative flex flex-col items-center justify-start overflow-hidden select-none bg-[#07060b] pt-24 md:pt-32 pb-24"
  >
    <!-- Background Layer 1: Multi-tier Deep Radial Glows & Aurora Beams (Retained animated depth) -->
    <div class="aurora-beam absolute -top-36 left-1/2 -translate-x-1/2 w-[1250px] h-[620px] pointer-events-none opacity-90"></div>
    <div class="absolute -top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF512F]/15 rounded-full blur-[140px] pointer-events-none"></div>
    <div class="absolute top-1/3 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-[#1a1235]/60 rounded-full blur-[160px] pointer-events-none"></div>

    <!-- Background Layer 2: Concentric Topology Radar Rings (Retained architectural blueprint) -->
    <div class="absolute top-36 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full border border-white/[0.04] pointer-events-none"></div>
    <div class="absolute top-20 left-1/2 -translate-x-1/2 w-[950px] h-[950px] rounded-full border border-white/[0.03] pointer-events-none"></div>
    <div class="absolute top-4 left-1/2 -translate-x-1/2 w-[1250px] h-[1250px] rounded-full border border-white/[0.02] border-dashed pointer-events-none"></div>

    <!-- Background Layer 3: High-Tech Blueprint Grid -->
    <div class="absolute inset-0 bg-grid opacity-70 pointer-events-none"></div>

    <!-- Background Layer 4: Interactive Live Network Constellation Canvas (The animation you liked!) -->
    <canvas
      ref="canvasRef"
      class="absolute inset-0 w-full h-full pointer-events-none z-0"
    ></canvas>

    <!-- Main Content Container (Restored to clean, confident Apple typography) -->
    <div class="relative z-10 text-center px-4 max-w-5xl mx-auto w-full">
      <!-- Status Badge (Clean capsule pill) -->
      <!-- <div class="hero-fade mb-8 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)] text-xs">
        <span class="relative flex h-2 w-2 shrink-0">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF512F] opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-[#FF512F]"></span>
        </span>
        <span class="font-medium text-[#f5f5f7]">Available for Core &amp; Senior Engineering Roles</span>
        <span class="text-white/25">•</span>
        <span class="text-[#adabc7] font-mono text-[11px]">Jakarta (GMT+7)</span>
      </div> -->

      <!-- Headline (Clean, monumental SF Pro tight tracking) -->
      <h1 class="apple-hero-display tracking-tight text-[#f5f5f7]">
        <span class="block overflow-hidden pb-1">
          <span class="hero-line block font-semibold text-white">SOFTWARE ENGINEER</span>
        </span>
        <span class="block overflow-hidden pb-1">
          <span class="hero-line block font-medium text-[#f5f5f7]">
            ARCHITECTING RESILIENT ENTERPRISE SYSTEMS
          </span>
        </span>
      </h1>

      <!-- Subcopy Hierarchy (<20 words, disciplined & clear) -->
      <p class="hero-fade apple-body text-[#adabc7] mt-6 max-w-2xl mx-auto leading-relaxed text-base sm:text-lg">
        Engineering high-throughput microservices, resilient distributed APIs, and enterprise transactional platforms with zero tolerance for failure.
      </p>

      <!-- Dual Action CTAs -->
      <div class="hero-fade flex flex-row items-center justify-center gap-3.5 mt-9">
        <button
          @click="scrollToWork"
          class="inline-flex items-center justify-center rounded-full bg-[#FF512F] hover:bg-[#FF6445] px-7 py-3 text-[15px] sm:text-[17px] font-medium text-white transition-all duration-200 active:scale-95 cursor-pointer shadow-[0_0_24px_-4px_rgba(255,81,47,0.45)] hover:shadow-[0_0_32px_-2px_rgba(255,81,47,0.65)] focus-visible:outline-2 focus-visible:outline-[#FF6B4D]"
        >
          Explore Selected Works
        </button>
        <button
          @click="handleTalk"
          class="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10 hover:border-white/25 px-7 py-3 text-[15px] sm:text-[17px] font-normal text-[#f5f5f7] transition-all duration-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B4D]"
        >
          Connect on LinkedIn
        </button>
      </div>

      <!-- 3D Perspective Interface Console (Signature Linear/Apple Scroll Move) -->
      <div class="device-perspective w-full max-w-4xl mx-auto mt-14 sm:mt-18">
        <div
          ref="consoleRef"
          v-spotlight
          class="spotlight-card rounded-2xl border border-white/10 bg-[#0d0c15]/90 apple-product-shadow overflow-hidden text-left"
        >
          <!-- Console Window Chrome -->
          <div class="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-[#FF5F57]/90"></span>
              <span class="w-3 h-3 rounded-full bg-[#FEBC2E]/90"></span>
              <span class="w-3 h-3 rounded-full bg-[#28C840]/90"></span>
              <span class="ml-3 font-mono text-[11px] text-[#adabc7]/70 hidden sm:inline-block">
                ilham.system.platform ~ software-engineering-runtime
              </span>
            </div>

            <!-- Interactive Console Tabs -->
            <div class="flex items-center gap-1 bg-white/[0.04] p-1 rounded-lg border border-white/5">
              <button
                @click="activeTab = 'services'"
                class="px-2.5 py-1 text-[11px] font-mono rounded-md transition-all duration-150 cursor-pointer"
                :class="activeTab === 'services' ? 'bg-[#FF512F] text-white' : 'text-[#adabc7] hover:text-[#f5f5f7]'"
              >
                Microservices
              </button>
              <button
                @click="activeTab = 'performance'"
                class="px-2.5 py-1 text-[11px] font-mono rounded-md transition-all duration-150 cursor-pointer"
                :class="activeTab === 'performance' ? 'bg-[#FF512F] text-white' : 'text-[#adabc7] hover:text-[#f5f5f7]'"
              >
                Throughput &amp; SLA
              </button>
              <button
                @click="activeTab = 'stack'"
                class="px-2.5 py-1 text-[11px] font-mono rounded-md transition-all duration-150 cursor-pointer"
                :class="activeTab === 'stack' ? 'bg-[#FF512F] text-white' : 'text-[#adabc7] hover:text-[#f5f5f7]'"
              >
                Architecture Stack
              </button>
            </div>
          </div>

          <!-- Console Screen Content -->
          <div class="p-5 sm:p-7 bg-[#0b0a12]/80 backdrop-blur-md">
            <!-- Tab 1: Microservices Topology -->
            <div v-if="activeTab === 'services'" class="space-y-4">
              <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-white/5 gap-2">
                <div>
                  <span class="text-xs uppercase font-mono tracking-wider text-[#FF512F]">Distributed Microservices Topology</span>
                  <p class="text-sm font-semibold text-[#f5f5f7] mt-0.5">Enterprise Banking, AI Workflows &amp; Telecom Core</p>
                </div>
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active Distributed Mesh
                </div>
              </div>

              <!-- Microservice Node Grid -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div class="rounded-xl border border-white/10 bg-white/[0.02] p-4 hover:border-white/20 transition-colors">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-[11px] font-mono text-[#adabc7]">SVC_01</span>
                    <span class="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#adabc7]">Bank BRI</span>
                  </div>
                  <h4 class="text-sm font-medium text-[#f5f5f7]">Qlola Transaction Engine</h4>
                  <p class="text-xs text-[#adabc7]/80 mt-1">High-throughput corporate treasury ledger</p>
                </div>

                <div class="rounded-xl border border-white/10 bg-white/[0.02] p-4 hover:border-white/20 transition-colors">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-[11px] font-mono text-[#adabc7]">SVC_02</span>
                    <span class="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#adabc7]">Telkomsel AI</span>
                  </div>
                  <h4 class="text-sm font-medium text-[#f5f5f7]">MLOps Orchestrator</h4>
                  <p class="text-xs text-[#adabc7]/80 mt-1">Containerized model drift &amp; inference queue</p>
                </div>

                <div class="rounded-xl border border-white/10 bg-white/[0.02] p-4 hover:border-white/20 transition-colors">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-[11px] font-mono text-[#adabc7]">SVC_03</span>
                    <span class="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#adabc7]">IFG Life</span>
                  </div>
                  <h4 class="text-sm font-medium text-[#f5f5f7]">Decoupled Policy Gateway</h4>
                  <p class="text-xs text-[#adabc7]/80 mt-1">High-concurrency policy API &amp; headless CMS</p>
                </div>
              </div>
            </div>

            <!-- Tab 2: Performance Metrics -->
            <div v-else-if="activeTab === 'performance'" class="space-y-4">
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div class="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span class="text-[11px] font-mono text-[#adabc7]">API Latency</span>
                  <p class="text-xl font-semibold text-emerald-400 mt-1">&lt; 45ms</p>
                  <span class="text-[10px] text-[#adabc7]">Gateway response</span>
                </div>
                <div class="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span class="text-[11px] font-mono text-[#adabc7]">Throughput</span>
                  <p class="text-xl font-semibold text-emerald-400 mt-1">10k+ RPS</p>
                  <span class="text-[10px] text-[#adabc7]">Concurrent load tested</span>
                </div>
                <div class="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span class="text-[11px] font-mono text-[#adabc7]">Uptime SLA</span>
                  <p class="text-xl font-semibold text-[#f5f5f7] mt-1">99.98%</p>
                  <span class="text-[10px] text-[#adabc7]">Banking-grade availability</span>
                </div>
                <div class="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span class="text-[11px] font-mono text-[#adabc7]">Data Loss</span>
                  <p class="text-xl font-semibold text-emerald-400 mt-1">0.00%</p>
                  <span class="text-[10px] text-[#adabc7]">ACID &amp; event consistency</span>
                </div>
              </div>
              <p class="text-xs font-mono text-[#adabc7] pt-2">
                // Zero-downtime microservices with distributed tracing, connection pooling, and automated failover.
              </p>
            </div>

            <!-- Tab 3: Stack Blueprint -->
            <div v-else class="space-y-3">
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">Go (Golang)</span>
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">Node.js &amp; TypeScript</span>
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">PostgreSQL &amp; Redis</span>
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">Docker &amp; Kubernetes</span>
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">Kafka &amp; Event Streams</span>
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">gRPC &amp; RESTful APIs</span>
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">Distributed Tracing</span>
                <span class="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#f5f5f7]">Modern Web Frontends</span>
              </div>
              <p class="text-xs text-[#adabc7] mt-2">
                Cloud-native distributed systems engineered with strict domain boundaries, event-driven decoupling, and ACID transactional integrity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  width: 100%;
  position: relative;
}
</style>
