<script setup>
import { reactive } from 'vue';
import Button from '@/components/button/Button.vue';
import { GoogleIcon, AwsIcon, HarvardIcon, HackerRankIcon, CiscoIcon, LinkedinIcon } from "@/assets/svgs";

/**
 * ✨ Optional AWS badge image URL
 */
const AWS_BADGE_IMAGE = '';

const certifications = reactive([
  {
    name: 'AWS Certified',
    issuer: 'Amazon Web Services',
    logo: AwsIcon,
    badge: AWS_BADGE_IMAGE,
    url: 'https://www.credly.com/earner/earned/badge/c00a9955-a6bd-4dcb-a874-b103cd0937c0',
    status: 'verified',
  },
  {
    name: 'Cloud & Engineering',
    issuer: 'Google',
    logo: GoogleIcon,
    badge: '',
    url: '',
    status: 'ongoing',
  },
  {
    name: 'Problem Solving',
    issuer: 'HackerRank',
    logo: HackerRankIcon,
    badge: '',
    url: '',
    status: 'ongoing',
  },
  {
    name: 'Professional Skills',
    issuer: 'LinkedIn Learning',
    logo: LinkedinIcon,
    badge: '',
    url: '',
    status: 'ongoing',
  },
  {
    name: 'Networking Fundamentals',
    issuer: 'Cisco',
    logo: CiscoIcon,
    badge: '',
    url: '',
    status: 'ongoing',
  },
  {
    name: 'Data & Web Science',
    issuer: 'Harvard',
    logo: HarvardIcon,
    badge: '',
    url: '',
    status: 'ongoing',
  },
]);

const handleRedirect = (url) => {
  if (url) window.open(url, "_blank");
};
</script>

<template>
  <section class="py-16 md:py-24">
    <div class="container max-w-6xl mx-auto px-4">
      <!-- Section Header -->
      <div v-reveal="{ y: 40 }" class="text-center mb-12">
        <span class="apple-caption uppercase tracking-[0.25em] text-[#adabc7] font-medium block mb-3">
          Verified Credentials
        </span>
        <h2 class="apple-display-lg text-[#f5f5f7] mb-3">
          Industry Certifications
        </h2>
        <p class="apple-body text-[#adabc7] max-w-lg mx-auto">
          Continuously accredited across cloud architecture, security principles, and enterprise systems engineering.
        </p>
      </div>

      <!-- Badge Grid (Apple Store Utility Card Grammar) -->
      <div
        v-reveal="{ y: 30, stagger: 0.08 }"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto mb-12"
      >
        <component
          :is="cert.url ? 'a' : 'div'"
          v-for="cert in certifications"
          :key="cert.name"
          v-spotlight
          :href="cert.url || undefined"
          :target="cert.url ? '_blank' : undefined"
          :rel="cert.url ? 'noopener noreferrer' : undefined"
          :class="[
            'spotlight-card group relative flex flex-col rounded-2xl border border-white/10 bg-[#0c0b13] p-6 transition-all duration-300 apple-product-shadow',
            cert.url
              ? 'cursor-pointer hover:border-white/25 hover:bg-[#100f19] hover:-translate-y-1'
              : 'cursor-default',
          ]"
        >
          <!-- Status Pill Chip -->
          <span
            v-if="cert.status === 'verified'"
            class="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300"
          >
            <svg class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd" />
            </svg>
            Verified
          </span>
          <span
            v-else
            class="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300"
          >
            <span class="relative flex h-1.5 w-1.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-400"></span>
            </span>
            Ongoing
          </span>

          <!-- Badge / Logo Container -->
          <div
            class="mb-5 flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-transform duration-300"
            :class="cert.url ? 'group-hover:scale-105' : ''"
          >
            <img
              v-if="cert.badge"
              :src="cert.badge"
              :alt="cert.name"
              class="h-full w-full object-contain"
              loading="lazy"
            />
            <img
              v-else
              :src="cert.logo"
              :alt="cert.name"
              class="h-full w-full object-contain grayscale opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
              loading="lazy"
            />
          </div>

          <h3 class="text-base font-semibold text-[#f5f5f7] tracking-tight">{{ cert.name }}</h3>
          <p class="mt-1 text-sm text-[#adabc7]">{{ cert.issuer }}</p>

          <!-- Footer Action -->
          <div class="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
            <span
              v-if="cert.status === 'verified'"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF512F] transition-colors duration-200 group-hover:text-[#FF6B4D]"
            >
              Verify credential
              <svg class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.25 5.5a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 1.5 0v4A2.25 2.25 0 0 1 12.75 17h-8.5A2.25 2.25 0 0 1 2 14.75v-8.5A2.25 2.25 0 0 1 4.25 4h5a.75.75 0 0 1 0 1.5h-5Z" clip-rule="evenodd" />
                <path fill-rule="evenodd" d="M6.194 12.753a.75.75 0 0 0 1.06.053L16.5 4.44v2.81a.75.75 0 0 0 1.5 0v-4.5a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0 0 1.5h2.553l-9.056 8.194a.75.75 0 0 0-.053 1.06Z" clip-rule="evenodd" />
              </svg>
            </span>
            <span
              v-else
              class="text-xs text-[#adabc7]/60"
            >
              In curriculum
            </span>
          </div>
        </component>
      </div>

      <!-- Action Pill CTAs -->
      <div v-reveal="{ y: 20, stagger: 0.1 }" class="flex justify-center items-center gap-3">
        <Button
          variant="primary"
          label="LinkedIn Profile"
          size="md"
          @click="handleRedirect('https://www.linkedin.com/in/mochilham1006/')"
        />
        <Button
          label="GitHub Repos"
          variant="secondary"
          size="md"
          @click="handleRedirect('https://github.com/mochammadilham06')"
        />
      </div>
    </div>
  </section>
</template>
