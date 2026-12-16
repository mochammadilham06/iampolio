<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { prefersReducedMotion } from '@/utils/animations';

const cursorRef = ref<HTMLElement | null>(null);
const isVisible = ref(false);

const glowSize = 440;
let rafId: number | null = null;
let currentX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
let currentY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
let targetX = currentX;
let targetY = currentY;

const onMouseMove = (e: MouseEvent) => {
  targetX = e.clientX;
  targetY = e.clientY;
  if (!isVisible.value) isVisible.value = true;
};

const onMouseLeave = () => {
  isVisible.value = false;
};

const onMouseEnter = () => {
  isVisible.value = true;
};

const loop = () => {
  // Smooth spring-like lerp factor (0.12)
  currentX += (targetX - currentX) * 0.12;
  currentY += (targetY - currentY) * 0.12;

  if (cursorRef.value) {
    const x = currentX - glowSize / 2;
    const y = currentY - glowSize / 2;
    cursorRef.value.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  rafId = requestAnimationFrame(loop);
};

onMounted(() => {
  // Skip on touch-only devices or reduced motion
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) {
    return;
  }

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseleave', onMouseLeave);
  document.addEventListener('mouseenter', onMouseEnter);

  rafId = requestAnimationFrame(loop);
});

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove);
  document.removeEventListener('mouseleave', onMouseLeave);
  document.removeEventListener('mouseenter', onMouseEnter);
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<template>
  <div
    ref="cursorRef"
    class="cursor-glow"
    :class="{ 'opacity-100': isVisible, 'opacity-0': !isVisible }"
  ></div>
</template>

<style scoped>
.cursor-glow {
  position: fixed;
  top: 0;
  left: 0;
  width: 440px;
  height: 440px;
  background: radial-gradient(
    circle,
    rgba(255, 81, 47, 0.18) 0%,
    rgba(255, 107, 77, 0.08) 35%,
    rgba(240, 152, 25, 0.03) 55%,
    transparent 70%
  );
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: screen;
  filter: blur(28px);
  will-change: transform;
  transition: opacity 0.4s ease;
}
</style>