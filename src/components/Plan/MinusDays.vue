<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import BaseCheckbox from '../common/BaseCheckbox.vue';

const { daysoptions } = defineProps<{
  daysoptions: {
    value: string;
    label: string;
  }[];
}>();

// 新增一個變數去抓到v-for每個值
const selectedDayValues = ref<{ key: string, value: boolean }[]>([]);

onMounted(() => {
  selectedDayValues.value = daysoptions.map(({ value }) => ({
    key: value,
    value: false,
  }));
});
// modelValue依照這個變數去給一個陣列 裡面是value
const modelValue = defineModel<string[]>();

watch(selectedDayValues, (newValue) => {
  modelValue.value = newValue.filter(({ value }) => value).map(({ key }) => key);
}, { deep: true });

</script>

<template>
  <div
    class="
      w-full h-full
      flex flex-col gap-[8px]
      overflow-y-auto
    "
  >
    <BaseCheckbox
      v-for="selectedDay in selectedDayValues"
      :key="selectedDay.key"
      :model-value="selectedDay.value"
      @update:model-value="selectedDay.value = !selectedDay.value"
      :value="selectedDay.key"
      class="
        w-full h-[40px]
        px-[8px]
        bg-attraction/50
        rounded-[8px]
      "
    >
      {{ `第${selectedDay.key}天` }}
    </BaseCheckbox>
  </div>
</template>
