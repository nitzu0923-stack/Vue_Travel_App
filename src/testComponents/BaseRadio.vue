<script setup lang="ts">
import { ref } from 'vue';
import BaseRadio from '@/components/common/BaseRadio.vue';

const selectedValue = ref('option1');
const options = [
  { label: '選項一', value: 'option1' },
  { label: '選項二', value: 'option2' },
  { label: '選項三', value: 'option3' },
];
</script>

<template>
  <div class="p-10 flex flex-col gap-4">
    <h1 class="text-2xl font-bold mb-4">BaseRadio 測試</h1>

    <BaseRadio
      v-model="selectedValue"
      :options="options"
      name="test-group"
    />

    <div class="mt-4">
      當前選中值: {{ selectedValue }}
    </div>
  </div>
</template>
