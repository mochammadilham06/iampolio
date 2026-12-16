<script setup lang="ts">
import Button from "@/components/button/Button.vue";
import { nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const navPath = ref([
  { name: "Home", path: "/" },
  { name: "Works", path: "/works" },
  { name: "Experience", path: "/experience" },
  { name: "Services", path: "/services" },
]);

const scrolled = ref(false);
const hidden = ref(false);
const menuOpen = ref(false);
const overlayEl = ref<HTMLElement | null>(null);
const hamburgerBtn = ref<HTMLButtonElement | null>(null);

// Focus management: move focus into the menu dialog on open, restore it on close
watch(menuOpen, async (open) => {
  if (open) {
    await nextTick();
    overlayEl.value?.focus();
  } else {
    hamburgerBtn.value?.focus();
  }
});

let lastScrollY = 0;

const handleRedirect = () => {
  window.open("https://www.linkedin.com/in/mochilham1006/", "_blank");
};

const onScroll = () => {
  const y = window.scrollY;
  scrolled.value = y > 30;
  hidden.value = y > lastScrollY && y > 240 && !menuOpen.value;
  lastScrollY = y;
};

const onKeydown = (e: KeyboardEvent) => {
  if (!menuOpen.value) return;
  if (e.key === "Escape") menuOpen.value = false;
};

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("keydown", onKeydown);
});

const goTo = (path: string) => {
  menuOpen.value = false;
  if (route.path === path) return;
  router.push(path);
};
</script>

<template>
  <header
    class="fixed top-0 z-50 w-full px-4 py-3 transition-all duration-300"
    :class="[hidden ? '-translate-y-[115%]' : 'translate-y-0', scrolled ? 'py-2.5' : 'py-3.5']"
  >
    <div class="w-full max-w-4xl mx-auto">
      <div
        class="bg-[#09090d]/85 backdrop-blur-2xl backdrop-saturate-180 w-full mx-auto px-3.5 py-2 flex justify-between items-center text-[#f5f5f7] rounded-full border border-white/10 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300"
        :class="scrolled ? 'bg-[#09090d]/95 border-white/15' : 'bg-[#09090d]/80'"
      >
        <!-- Logo -->
        <button
          type="button"
          class="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 cursor-pointer border border-white/10 transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#FF6B4D]"
          aria-label="Go to homepage"
          @click="goTo('/')"
        >
          <img
            src="@/assets/logo.png"
            alt="Logo"
            class="w-full h-full object-cover rounded-full"
            loading="eager"
            fetchpriority="high"
          />
        </button>

        <!-- Desktop Navigation (Apple nav-link style: 13px, tracking -0.12px, clean pill items) -->
        <nav
          class="hidden md:flex items-center gap-1 bg-white/[0.04] border border-white/5 rounded-full p-1"
          aria-label="Main Navigation"
        >
          <RouterLink
            v-for="path in navPath"
            :key="path.path"
            :to="path.path"
            class="px-4 py-1.5 rounded-full text-[13px] font-normal transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#FF6B4D]"
            :class="[
              route.path === path.path
                ? 'bg-[#FF512F] text-white shadow-none font-medium'
                : 'text-[#adabc7] hover:text-[#f5f5f7] hover:bg-white/5'
            ]"
          >
            {{ path.name }}
          </RouterLink>
        </nav>

        <!-- Action / Hamburger -->
        <div class="flex items-center gap-2">
          <Button
            variant="primary"
            label="LinkedIn"
            size="sm"
            type="button"
            class="!rounded-full hidden sm:inline-flex"
            @click="handleRedirect"
          />

          <!-- Mobile Hamburger button -->
          <button
            ref="hamburgerBtn"
            class="md:hidden w-10 h-10 rounded-full flex flex-col items-center justify-center gap-[5px] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B4D]"
            :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
            :aria-expanded="menuOpen"
            @click="menuOpen = !menuOpen"
          >
            <span
              class="block w-4 h-[1.5px] bg-[#f5f5f7] rounded-full transition-all duration-200"
              :class="menuOpen ? 'translate-y-[6.5px] rotate-45' : ''"
            ></span>
            <span
              class="block w-4 h-[1.5px] bg-[#f5f5f7] rounded-full transition-all duration-200"
              :class="menuOpen ? 'opacity-0' : ''"
            ></span>
            <span
              class="block w-4 h-[1.5px] bg-[#f5f5f7] rounded-full transition-all duration-200"
              :class="menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''"
            ></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile overlay menu -->
    <Teleport to="body">
      <transition name="menu">
        <div
          v-if="menuOpen"
          ref="overlayEl"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          tabindex="-1"
          class="md:hidden fixed inset-0 z-40 bg-[#09090d]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-6 px-6 outline-none"
          @click.self="menuOpen = false"
        >
          <div class="flex flex-col items-center gap-4 w-full max-w-xs">
            <RouterLink
              v-for="(path, index) in navPath"
              :key="path.path"
              :to="path.path"
              class="menu-item text-3xl font-semibold tracking-tight text-[#f5f5f7] hover:text-[#FF512F] transition-colors duration-200 py-1"
              :class="route.path === path.path ? 'text-[#FF512F]' : ''"
              :style="{ transitionDelay: `${index * 50}ms` }"
              @click="menuOpen = false"
            >
              {{ path.name }}
            </RouterLink>
          </div>

          <div class="w-16 h-px bg-white/10 my-2"></div>

          <Button
            variant="primary"
            label="Connect on LinkedIn"
            size="md"
            class="!rounded-full w-full max-w-xs"
            @click="handleRedirect"
          />
        </div>
      </transition>
    </Teleport>
  </header>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
.menu-enter-active .menu-item {
  animation: menuIn 0.35s cubic-bezier(0.2, 0, 0, 1) both;
}
@keyframes menuIn {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
