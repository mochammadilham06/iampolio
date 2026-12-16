<script setup lang="ts">
type SizeButton = "sm" | "md" | "lg";

withDefaults(
  defineProps<{
    size?: SizeButton;
    label: string;
    variant?: "primary" | "secondary" | "ghost" | "utility" | "link";
    classNames?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
  }>(),
  {
    size: "md",
    variant: "primary",
    type: "button",
    disabled: false,
  }
);

const getVariantClasses = (variant: string) => {
  switch (variant) {
    case "primary":
      return "bg-[#FF512F] text-white hover:bg-[#FF6445] rounded-full shadow-none border border-transparent";
    case "secondary":
      return "bg-transparent text-[#FF512F] border border-[#FF512F] hover:bg-[#FF512F]/10 rounded-full";
    case "ghost":
      return "bg-white/10 text-white/90 hover:bg-white/15 hover:text-white rounded-full border border-white/10";
    case "utility":
      return "bg-white/5 text-white/90 hover:bg-white/10 rounded-lg border border-white/10 text-sm";
    case "link":
      return "bg-transparent text-[#FF512F] hover:text-[#FF6B4D] hover:underline p-0 border-none";
    default:
      return "bg-[#FF512F] text-white rounded-full";
  }
};

const getSizeClasses = (size: SizeButton, variant: string) => {
  if (variant === "link") return "text-sm";
  switch (size) {
    case "sm":
      return "text-xs font-medium px-3.5 py-1.5";
    case "md":
      return "text-[15px] md:text-[17px] font-normal px-5 py-2.5";
    case "lg":
      return "text-base md:text-lg font-light px-7 py-3.5";
    default:
      return "text-[17px] px-5 py-2.5";
  }
};
</script>

<template>
  <button
    :class="[
      'inline-flex items-center justify-center transition-all duration-200 cursor-pointer select-none active:scale-95 disabled:opacity-40 disabled:pointer-events-none disabled:active:scale-100 focus-visible:outline-2 focus-visible:outline-[#FF6B4D] focus-visible:outline-offset-2',
      getVariantClasses(variant),
      getSizeClasses(size, variant),
      classNames,
    ]"
    v-bind="$attrs"
    :type="type"
    :disabled="disabled"
  >
    {{ label }}
  </button>
</template>
