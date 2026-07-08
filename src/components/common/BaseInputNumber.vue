<script setup lang="ts">

const {
  step,
  min,
  unit,
  disabled = false,
} = defineProps<{
  step?: number;
  min?: number;
  unit?: string;
  disabled?: boolean;
}>();

const modelValue = defineModel<number>();

</script>

<template>
  <div
    class="
      flex flex-row gap-[8px]
    "
  >
    <input
      :value="modelValue"
      type="number"
      :disabled="disabled"
      :step="step ?? 1"
      :min="min ?? 0"
      placeholder="請輸入數量"
      class="
        border border-black
      "
      :class="{ 'cursor-not-allowed': disabled }"
    />
    <div>
      {{ unit }}
    </div>
  </div>
</template>
