<script setup lang="ts">

const { placeholder, disabled = false } = defineProps<{
  placeholder?: string;
  disabled?: boolean;
}>();

const modelValue = defineModel<string>();

</script>

<template>
  <input
    v-model="modelValue"
    type="text"
    :placeholder="placeholder"
    :disabled="disabled"
    class="
      w-full h-[32px]
      px-[16px] px-[4px]
      border border-black
      rounded-full
      focus:outline-none
    "
    :class="{ 'cursor-not-allowed': disabled }"
  />
</template>
