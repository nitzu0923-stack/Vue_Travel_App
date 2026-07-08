<script setup lang="ts">
const { disabled = false } = defineProps<{
  options: {
    label: string;
    value: string;
  }[];
  disabled?: boolean;
}>();

const modelValue = defineModel<string>();
</script>

<template>
  <div class="flex gap-[24px]">
    <label
      v-for="option in options"
      :key="option.value"
      class="
        flex justify-center items-center gap-[8px]
        min-w-[70px]
        px-[12px] py-[4px]
        rounded-full
        transition-colors
        cursor-pointer
        select-none
      "
      :class="modelValue === option.value ? 'bg-attraction' : 'bg-transit'"
    >
      <input
        type="radio"
        :value="option.value"
        :checked="modelValue === option.value"
        :disabled="disabled"
        class="hidden"
        :class="{ 'cursor-not-allowed': disabled }"
        @change="modelValue = option.value"
      />
      <span
        class="text-white"
      >
        {{ option.label }}
      </span>
    </label>
  </div>
</template>
