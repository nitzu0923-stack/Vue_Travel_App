<script setup lang="ts">
import { computed, inject, onMounted } from 'vue';

const props = defineProps<{
  label: string;
  value: string;
}>();

const tabsProvider = inject<{
  modelValue: { value: string };
  registerTab: (tab: { label: string; value: string }) => void;
}>('tabsProvider');

const isActive = computed(() => tabsProvider!.modelValue.value === props.value);

onMounted(() => {
  if (tabsProvider) {
    tabsProvider.registerTab({
      label: props.label,
      value: props.value,
    });
  }
});
</script>

<template>
  <template v-if="isActive">
    <slot />
  </template>
</template>
