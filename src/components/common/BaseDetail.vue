<script setup lang="ts">

const { placeholder, disabled = false } = defineProps<{
  placeholder?: string;
  disabled?: boolean;
}>();
const modelValue = defineModel<string>();

</script>

<template>
  <textarea
    v-model="modelValue"
    :disabled="disabled"
    :placeholder="placeholder ?? '請輸入內容'"
    class="
      w-full h-[60px]
      border border-black
    "
    :class="{ 'cursor-not-allowed': disabled }"
  />
</template>
