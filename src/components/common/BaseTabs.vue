<script setup lang="ts">
import {
  ref, provide, onMounted,
} from 'vue';

const modelValue = defineModel<string>();

const tabList = ref<{ label: string; value: string }[]>([]);

function registerTab (tab: { label: string; value: string }) {
  tabList.value.push(tab);
}

provide('tabsProvider', {
  modelValue,
  registerTab,
});

// 使用useModal+BaseTabs的時候，因載入順序問題會有資料為undefined的錯誤，所以在初始如果為undefined則自動把第0個貼上
onMounted(() => {
  if (!modelValue.value) {
    modelValue.value = tabList.value[0]?.value;
  }
});

</script>

<template>
  <div
    class="
      flex flex-row
      w-full
      border-b border-transit/20
      overflow-x-auto whitespace-nowrap
    "
  >
    <div
      v-for="tableItem in tabList"
      :key="tableItem.value"
      @click="modelValue = tableItem.value"
      class="
        relative
        px-[24px] py-[12px]
        text-[14px]
        transition-colors
        cursor-pointer
        select-none
      "
      :class="modelValue === tableItem.value ? 'text-attraction border-bottom-1 border-attraction' : 'text-gray-500 hover:text-gray-700'"
    >
      {{ tableItem.label }}
    </div>
  </div>
  <slot />
</template>
