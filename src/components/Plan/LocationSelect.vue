<script setup lang="ts">
import { computed, onMounted, watch } from 'vue';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import defaultLocationOptions from '@/helpers/defaultLocationOptions';

const { locations } = defineProps<{
  locations?: string[];
}>();

const modelValue = defineModel<string[]>({ default: () => [] });
const selectedLocationOptiond = computed(() => {
  if (locations === undefined) {
    return [];
  }

  return defaultLocationOptions.filter((option) => locations.includes(option.value));
});

const toggleLocation = (option: { label: string; value: string }) => {
  const index = modelValue.value.findIndex((location) => location === option.value);

  // 因使用splice、push無法觸發defineModel使用的customRef的setter，導致上面computed等無法變更，故改用整個陣列重新賦值
  if (index !== -1) {
    modelValue.value = modelValue.value.filter((location) => location !== option.value);
  } else {
    modelValue.value = [...modelValue.value, option.value];
  }
};

onMounted(() => {
  if (locations) {
    modelValue.value = [...locations];
  }
});

watch(modelValue, (v) => {
  console.log(v);
}, { deep: true });

</script>

<template>
  <div
    class="
      text-[14px]
      p-[8px]
      select-none
    "
  >
    <div
      class="
        sticky top-0
        flex flex-row items-center gap-[8px]
        mb-[8px] pb-[4px]
        bg-white
        overflow-x-auto whitespace-nowrap
      "
    >
      <div class="text-transit font-bol">已選擇：</div>
      <div
        v-for="{ value, label } in selectedLocationOptiond"
        :key="value"
        class="
          px-[12px] py-[4px]
          bg-attraction/10 text-attraction
          rounded-full
        "
      >
        {{ label }}
      </div>
      <div
        v-if="selectedLocationOptiond.length === 0"
        class="
          py-[4px]
          text-transit
        "
      >
        尚未選擇地點
      </div>
    </div>

    <div class="flex flex-row flex-wrap gap-[30px]">
      <div
        v-for="option in defaultLocationOptions"
        :key="option.value"
        class="
          flex flex-col items-center gap-[8px]
          group
          cursor-pointer
        "
        @click="toggleLocation(option)"
      >

        <div
          class="relative"
        >
          <img
            :src="
              option.image"
            :alt="option.label"
            class="
              w-[130px]
              aspect-square
              object-cover
              rounded-[16px]
              group-hover:scale-105 transition-transform duration-300
            "
          />

          <span
            class="
              absolute bottom-0 left-1/2 -translate-x-1/2
              px-[6px]
              text-white bg-black/55 font-bold pointer-events-none
            "
          >
            {{ option.label }}
          </span>
        </div>
        <BaseCheckbox
          :modelValue="modelValue.some(location => location === option.value)"
          @update:modelValue="toggleLocation(option)"
        />
      </div>
    </div>
  </div>
</template>
