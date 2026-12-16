<script setup lang="ts">
import { ref, watchEffect } from 'vue';

const props = defineProps<{
  tabs: string[];
  initialTab?: string | null;
}>();

const emit = defineEmits<{
  (e: 'tab-change', tab: string): void;
}>();

const activeTab = ref<string>('');

watchEffect(() => {
  if (props.initialTab && props.tabs.includes(props.initialTab)) {
    activeTab.value = props.initialTab;
  } else if (props.tabs && props.tabs.length > 0) {
    activeTab.value = props.tabs[0];
  }
});

const selectTab = (tab: string) => {
  activeTab.value = tab;
  emit('tab-change', tab);
};
</script>

<template>
  <div
    class="inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
    role="tablist"
  >
    <button
      v-for="tab in props.tabs"
      :key="tab"
      type="button"
      role="tab"
      :aria-selected="activeTab === tab"
      @click="selectTab(tab)"
      :class="[
        'px-5 py-2 text-sm font-medium rounded-full transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-2 focus-visible:outline-[#FF6B4D]',
        activeTab === tab
          ? 'bg-[#FF512F] text-white shadow-none'
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      ]"
    >
      {{ tab }}
    </button>
  </div>
</template>
