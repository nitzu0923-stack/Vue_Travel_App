<script setup lang="ts">

const { options, multiple = false, disabled = false } = defineProps<{
  options: {
    label: string;
    value: string | number;
    disabled?: boolean;
  }[];
  disabled?: boolean;
  multiple?: boolean;
}>();

const modelValue = defineModel<string | string[]>();

</script>

<template>
  <select
    v-model="modelValue"
    :disabled="disabled"
    :multiple="multiple"
    class="
      w-full
      focus:outline-none
    "
    :class="{ 'cursor-not-allowed': disabled }"
  >
    <option
      v-for="option in options"
      :key="option.value"
      :value="option.value"
      :disabled="option.disabled"
      :class="{ 'cursor-not-allowed': option.disabled }"
    >
      {{ option.label }}
    </option>
  </select>
</template>
