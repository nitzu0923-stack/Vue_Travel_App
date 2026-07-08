<script setup lang="ts" generic="T extends object">
import BaseButton from '@/components/common/BaseButton.vue';
import type { SchemaItem } from '@/types/schema';
import Form from './Form.vue';

const listData = defineModel<T[]>({ required: true, default: () => [] as T[] });

const {
  subSchema,
  defaultItem,
} = defineProps<{
  subSchema: SchemaItem<T>[];
  defaultItem: T;
  itemKey: string;
}>();

function add () {
  listData.value.push(structuredClone(defaultItem));
}

function remove (index: number) {
  listData.value.splice(index, 1);
}

</script>

<template>
  <BaseButton text="新增" @click="add" />
  <div
    v-for="(item, index) in listData"
    :key="index"
    class="
      flex flex-col gap-[12px]
      p-[4px]
      -ml-[80px] mb-[4px]
      bg-primary
      border border-black
    "
  >
    <Form
      v-model="listData[index]!"
      :schema="subSchema"
    />
    <BaseButton
      text="刪除"
      @click="remove(index)"
    />
  </div>
</template>
