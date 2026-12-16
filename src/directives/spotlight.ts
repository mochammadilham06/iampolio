import type { Directive } from "vue";
import { prefersReducedMotion } from "@/utils/animations";

/**
 * v-spotlight
 * Linear / Apple style interactive spotlight directive.
 * Tracks pointer movement across the element and updates CSS custom properties:
 * --mouse-x, --mouse-y, --spotlight-opacity.
 * Zero reactive re-renders; runs purely on native events & rAF.
 */
export const vSpotlight: Directive<HTMLElement> = {
  mounted(el: HTMLElement) {
    if (prefersReducedMotion()) return;

    let rafId: number | null = null;

    const onPointerMove = (e: PointerEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty("--mouse-x", `${x}px`);
        el.style.setProperty("--mouse-y", `${y}px`);
        el.style.setProperty("--spotlight-opacity", "1");
      });
    };

    const onPointerLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.setProperty("--spotlight-opacity", "0");
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });

    (el as unknown as { _spotlightCleanup?: () => void })._spotlightCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
    };
  },
  unmounted(el: HTMLElement) {
    (el as unknown as { _spotlightCleanup?: () => void })._spotlightCleanup?.();
  },
};
