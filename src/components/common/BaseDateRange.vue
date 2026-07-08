<script setup lang="ts">

const { disabled = false } = defineProps<{
  disabled?: boolean;
}>();

const modelValue = defineModel<{ startDate: string; endDate: string }>({
  default: () => ({ startDate: '', endDate: '' }),
});
</script>
<template>
  <div class="flex flex-col gap-[8px]">
    <div class="flex items-center gap-[8px]">
      <input
        v-model="modelValue.startDate"
        type="date"
        :disabled="disabled"
        class="
          flex-1 px-3 py-2
          border border-gray-300 rounded-md
          focus:outline-none focus:ring-2 focus:ring-attraction/50
        "
        :class="{ 'cursor-not-allowed': disabled }"
        placeholder="開始日期"
      />
      <span class="text-gray-500">至</span>
      <input
        v-model="modelValue.endDate"
        type="date"
        :disabled="disabled"
        class="
          flex-1 px-3 py-2
          border border-gray-300 rounded-md
          focus:outline-none focus:ring-2 focus:ring-attraction/50
        "
        :class="{ 'cursor-not-allowed': disabled }"
        placeholder="結束日期"
      />
    </div>
  </div>
</template>

<style scoped>
input[type="date"]::-webkit-calendar-picker-indicator {
  cursor: pointer;
  filter: invert(0.5);
}
</style>
```
