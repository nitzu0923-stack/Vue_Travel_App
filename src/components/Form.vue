<script setup lang="ts" generic="T extends object">
import type { SchemaItem } from '@/types/schema';

const { disabled = false } = defineProps<{
  disabled?: boolean;
  schema: SchemaItem<T>[];
}>();

const formData = defineModel<T>({ required: true });
</script>

<template>
  <div
    class="
      flex flex-col gap-[24px]
    "
  >
    <div
      v-for="item in schema"
      :key="item.key"
      class="
        flex flex-row items-center gap-[8px]
      "
    >
      <label
        v-if="item.label"
        class="
          min-w-[80px] h-full
          text-[16px] text-nowrap
        "
      >
        {{ item.label }}
      </label>
      <div class="flex-1 min-w-0">
        <component
          :is="item.component"
          v-model="formData[item.key]"
          v-bind="item.props"
          :disabled="disabled"
          v-on="item.events || {}"
        />
        <slot
          :name="item.key"
          :value="formData[item.key]"
        />
      </div>
    </div>
  </div>
</template>
