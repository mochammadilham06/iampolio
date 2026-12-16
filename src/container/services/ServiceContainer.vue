<script setup>
import { ref } from 'vue';

const services = ref([
  {
    id: 1,
    title: "Distributed Microservices & Backend Architecture",
    description: "Designing decoupled, event-driven microservices, asynchronous worker pipelines, and high-throughput REST/gRPC API gateways. Eliminating monolithic bottlenecks, enforcing domain-driven boundaries, and maximizing system scalability with Go, Node.js, and Docker.",
    tags: ["MICROSERVICES", "GO & NODE.JS", "DOCKER & K8S", "EVENT-DRIVEN", "REST & GRPC", "POSTGRESQL"],
    icon: "server"
  },
  {
    id: 2,
    title: "High-Concurrency Banking & Mission-Critical Systems",
    description: "Architecting resilient financial transaction engines, distributed caching layers with Redis, and ACID-compliant relational schemas—engineered for zero downtime, sub-100ms response, and banking-grade security compliance.",
    tags: ["FINTECH SYSTEMS", "POSTGRESQL", "REDIS CACHING", "ACID TRANSACTIONS", "SECURITY SLA"],
    icon: "shield"
  },
  {
    id: 3,
    title: "Resilient Full-Stack Engineering & Web Performance",
    description: "Engineering end-to-end software solutions connecting robust backend services to intuitive, sub-second web frontends. Auditing and optimizing for Core Web Vitals, fault tolerance, and accessible responsive interfaces.",
    tags: ["FULL-STACK", "TYPESCRIPT", "REACT & VUE 3", "CORE WEB VITALS", "API INTEGRATION"],
    icon: "code"
  }
]);
</script>

<template>
  <div class="min-h-screen bg-[#09090d] text-[#f5f5f7] relative overflow-hidden">
    <!-- Linear-style Aurora Glow -->
    <div class="aurora-beam absolute -top-32 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] pointer-events-none opacity-50"></div>

    <div class="max-w-7xl mx-auto pt-28 pb-16 px-4 md:px-8 md:py-24 relative z-10">

      <!-- Editorial Header Section -->
      <div v-reveal="{ stagger: 0.1, y: 40 }" class="mb-16 max-w-3xl">
        <span class="apple-caption uppercase tracking-[0.25em] text-[#adabc7] font-medium block mb-3">
          Disciplines &amp; Scope
        </span>
        <h1 class="apple-hero-display tracking-tight text-[#f5f5f7] mb-4">
          Engineering Services
        </h1>
        <p class="apple-lead text-[#adabc7]">
          Delivering end-to-end technical excellence across the modern stack. Specialized in scalable distributed architectures, enterprise banking platforms, and precision system design.
        </p>
      </div>

      <!-- 3-Column Utility Card Grid (Apple & Linear Spotlight Cards) -->
      <div v-reveal="{ stagger: 0.1, y: 50 }" class="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div
          v-for="service in services"
          :key="service.id"
          v-spotlight
          class="spotlight-card rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
        >
        <div>
          <!-- Icon Container -->
          <div
            class="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6 text-[#FF512F]"
          >
            <svg
              v-if="service.icon === 'code'"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
            </svg>

            <svg
              v-else-if="service.icon === 'server'"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 17.25v-.75a.75.75 0 0 0-.75-.75h-15a.75.75 0 0 0-.75.75v.75m16.5 0c0 .414-.336.75-.75.75h-15a.75.75 0 0 1-.75-.75m16.5 0V12a2.25 2.25 0 0 0-2.25-2.25h-15A2.25 2.25 0 0 0 2.25 12v5.25m16.5 0a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25m16.5 0v-1.5m0 0V5.25a2.25 2.25 0 0 0-2.25-2.25h-15a2.25 2.25 0 0 0-2.25 2.25v9.75" />
            </svg>

            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a16.001 16.001 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
            </svg>
          </div>

          <h2 class="text-2xl font-semibold text-[#f5f5f7] mb-3 tracking-tight">
            {{ service.title }}
          </h2>

          <p class="apple-body text-[#adabc7] leading-relaxed mb-8">
            {{ service.description }}
          </p>
        </div>

        <div>
          <div class="h-px w-full bg-white/5 mb-4"></div>

          <!-- Skill Pills -->
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="tag in service.tags"
              :key="tag"
              class="px-2.5 py-1 text-[11px] font-normal text-[#adabc7] rounded-full border border-white/10 bg-white/[0.03] uppercase cursor-default"
            >
              {{ tag }}
            </span>
          </div>
        </div>

        </div>

      </div>

    </div>
  </div>
</template>
