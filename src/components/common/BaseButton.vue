<script setup lang="ts">

const { disabled = false, variant = 'primary' } = defineProps<{
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'tertiary';
  text?: string;
}>();
const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

function handleClick (event: MouseEvent) {
  if (disabled) {
    return;
  }

  emit('click', event);
}

</script>

<template>
  <div
    class="
      inline-flex flex-row items-center justify-center
      px-[16px] py-[4px]
      text-[16px]
      border
      rounded-[20px]
      cursor-pointer
      whitespace-nowrap
      transition-transform duration-150
      active:scale-95
      select-none
    "
    :class="{
      'bg-primary text-attraction border-attractions': variant === 'primary',
      'bg-white text-attraction border-attractions': variant === 'secondary',
      'bg-white text-danger border-danger': variant === 'tertiary',
      'opacity-50 active:scale-100': disabled,
      'cursor-not-allowed!': disabled,
    }"
    @click="handleClick"
  >
    <slot>{{ text }}</slot>
  </div>
</template>
