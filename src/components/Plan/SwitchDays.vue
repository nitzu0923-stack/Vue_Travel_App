<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import BaseSelect from '@/components/common/BaseSelect.vue'; // Adjust path as needed

const props = defineProps<{
  daysOptions: {
    value: string;
    label: string;
  }[];
}>();

const model = defineModel<[string, string]>({
  default: ['', ''],
});

const selectedLeft = ref<string>(model.value[0]);
const selectedRight = ref<string>(model.value[1]);

watch(selectedLeft, (newValue) => {
  model.value = [newValue, selectedRight.value];
});

watch(selectedRight, (newValue) => {
  model.value = [selectedLeft.value, newValue];
});

const leftOptions = computed(() => props.daysOptions.map((option) => ({
  ...option,
  disabled: option.value === selectedRight.value,
})));

const rightOptions = computed(() => props.daysOptions.map((option) => ({
  ...option,
  disabled: option.value === selectedLeft.value,
})));

</script>

<template>
  <div
    class="
      flex flex-col justify-center items-center gap-[16px]
      w-full h-full
    "
  >
    <div
      class="
        text-[24px]
        font-bold
        mb-[16px]
      "
    >
      將選擇指定兩天的行程對調
    </div>
    <div class="flex flex-row gap-[8px]">
      <BaseSelect
        v-model="selectedLeft"
        :options="leftOptions"
        placeholder="選擇要換天數"
        class="
          flex-1
          border-1 border-transit/80
          rounded-[16px]
        "
      />

      <span class="text-xl">↔</span>

      <BaseSelect
        v-model="selectedRight"
        :options="rightOptions"
        placeholder="選擇要換天數"
        class="
          flex-1
          border-1 border-transit/80
          rounded-[16px]
        "
      />
    </div>
  </div>
</template>
