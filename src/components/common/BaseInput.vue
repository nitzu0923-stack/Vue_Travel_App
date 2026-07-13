<script setup lang="ts">

const { placeholder, disabled = false, type = 'text' } = defineProps<{
  placeholder?: string;
  disabled?: boolean;
  type?: 'text' | 'password';
}>();

const modelValue = defineModel<string>();

</script>

<template>
  <div
    class="
      flex flex-row items-center
      w-full h-[32px]
      px-[16px] px-[4px]
      border border-black
      rounded-full
    "
  >
    <slot name="prefix" />
    <input
      v-model="modelValue"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      class="
        h-full
        px-[16px] px-[4px]
        border-0
        focus:outline-none
      "
      :class="{ 'cursor-not-allowed': disabled }"
    />

    <slot name="suffix" />
  </div>
</template>
