<script setup lang="ts">
import { computed, ref } from 'vue';

const { placeholder, disabled = false, type = 'text' } = defineProps<{
  placeholder?: string;
  disabled?: boolean;
  type?: 'text' | 'password';
}>();

const modelValue = defineModel<string>();
const showPassword = ref(false);
const actualInputType = computed(() => {
  if (type === 'text') {
    return type;
  }

  return showPassword.value ? 'text' : 'password';
});

</script>

<template>
  <div
    class="
      flex flex-row items-center
      w-full h-[32px]
      px-[16px] py-[4px]
      border border-black
      rounded-full
    "
  >
    <slot name="prefix" />
    <input
      v-model="modelValue"
      :type="actualInputType"
      :placeholder="placeholder"
      :disabled="disabled"
      class="
        h-full flex-grow
        border-0
        focus:outline-none
      "
      :class="{ 'cursor-not-allowed': disabled }"
    />
    <div
      v-if="type === 'password'"
      class="
        px-[4px]
        cursor-pointer
      "
      @click="showPassword = !showPassword"
    >
      <span v-if="showPassword">👁️</span>
      <span v-else>🔒</span>
    </div>
    <slot name="suffix" />
  </div>
</template>
