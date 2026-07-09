<script setup lang="ts">

const {
  placeholder, options, multiple = false, disabled = false,
} = defineProps<{
  options: {
    label: string;
    value: string | number;
    disabled?: boolean;
  }[];
  disabled?: boolean;
  multiple?: boolean;
  placeholder?: string;
}>();

const modelValue = defineModel<string | string[]>();

</script>

<template>
  <select
    v-model="modelValue"
    :disabled="disabled"
    :multiple="multiple"
    required
    class="
      w-full
      focus:outline-none
      invalid:text-transit/50
    "
    :class="{ 'cursor-not-allowed': disabled }"
  >

    <option value="" disabled selected hidden>{{ placeholder }}</option>
    <option
      v-for="option in options"
      :key="option.value"
      :value="option.value"
      :disabled="option.disabled"
      class="text-black"
      :class="{ 'text-transit/50': option.disabled }"
    >
      {{ option.label }}
    </option>
  </select>
</template>
