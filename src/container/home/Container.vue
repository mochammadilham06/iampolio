<script setup lang="ts">
// import Award from './Award.vue';
import Certification from './Certification.vue';
import ImpactMetrics from './ImpactMetrics.vue';
import ProjectProducts from './ProjectProducts.vue';
import SectionAbout from './SectionAbout.vue';
import Tech from './Tech.vue';
import Window from './Window.vue';
</script>

<template>
  <div class="px-4 md:px-8 pt-0 relative overflow-hidden">
    <!-- Ambient Continuous Lighting Nodes -->
    <div class="absolute left-1/2 -translate-x-1/2 top-48 w-[800px] h-[500px] bg-[#FF512F]/[0.035] rounded-full blur-[140px] pointer-events-none"></div>
    <div class="absolute left-1/4 top-[2200px] w-[600px] h-[400px] bg-[#FF512F]/[0.03] rounded-full blur-[150px] pointer-events-none"></div>
    <div class="absolute right-1/4 top-[4800px] w-[700px] h-[450px] bg-[#1a1235]/40 rounded-full blur-[160px] pointer-events-none"></div>

    <ImpactMetrics />
    <SectionAbout />
    <ProjectProducts />
    <Window />
    <Tech />
    <Certification />
    <!-- <Award /> -->
  </div>
</template>
