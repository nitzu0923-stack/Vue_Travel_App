<script setup lang="ts">

const { text, disabled = false } = defineProps<{
  text?: string;
  disabled?: boolean;
}>();
const modelValue = defineModel<boolean>('modelValue');

</script>

<template>
  <div class="flex flex-row items-center gap-[8px]">
    <input
      v-model="modelValue"
      type="checkbox"
      class="
        w-[16px] h-[16px]
      "
      :disabled="disabled"
      :class="{ 'cursor-not-allowed': disabled }"
    />
    <slot>{{ text }}</slot>
  </div>
</template>
