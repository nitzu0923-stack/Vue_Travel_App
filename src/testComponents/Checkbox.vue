<script setup lang="ts">
import { ref } from 'vue';
import Checkbox from '@/components/common/BaseCheckbox.vue';

const val1 = ref(true);
const val2 = ref(false);

</script>

<template>
  <div class="p-4 space-y-4">
    <!-- value: true 有 slot -->
    <Checkbox
      v-model="val1"
      @update="val1 = $event"
    >
      已勾選且有文字
    </Checkbox>

    <!-- value: false 沒有 slot -->
    <Checkbox
      v-model="val2"
      @update="val2 = $event"
    />
  </div>
</template>
