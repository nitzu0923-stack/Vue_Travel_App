<script setup lang="ts">
import type { TravelType } from '@/types/travel';
import travels from '@/helpers/travel';
import BaseButton from '@/components/common/BaseButton.vue';
import showMessageBox from '@/composable/showMessageBox';

const { type, isNested = false } = defineProps<{
  type: TravelType[keyof TravelType],
  isNested?: boolean
}>();

const emit = defineEmits<{
  (e: 'cancel'): void;
  (e: 'remove'): void;
  (e: 'confirm'): void;
}>();

const { label } = (travels.find((travel) => travel.type === type)!);

async function cancel () {
  const result = await showMessageBox({
    title: '確定要取消?',
    content: '取消編輯/新增行程',
    confirmButtonText: '確定',
    cancelButtonText: '取消',
  });

  if (result === 'cancel') {
    return;
  }

  emit('cancel');
}

async function remove () {
  const result = await showMessageBox({
    title: '確定要刪除?',
    content: '刪除編輯行程',
    confirmButtonText: '確定',
    cancelButtonText: '取消',
  });

  if (result === 'cancel') {
    return;
  }

  emit('remove');
}

</script>

<template>
  <div
    class="
      flex flex-col gap-[8px]
    "
    :class="!isNested ? [
      'w-[350px]',
      'p-[8px]',
      'border',
      'shadow-[0_4px_4px_0_rgba(255,255,255,0.25)]',
      'rounded-[8px]',
      {
        'border-transit': type === 'transit',
        'border-activity': type === 'activity',
        'border-attraction': type === 'attraction',
        'border-backup': type === 'backup',
        'border-dining': type === 'dining',
        'border-shopping': type === 'shopping',
        'border-stay': type === 'stay',
      },
    ] : ''"
  >
    <div
      v-if="!isNested"
      class="
        flex flex-row items-center justify-start gap-[8px]
      "
    >
      <div
        class="
          w-[40px] h-[40px]
          border
          rounded-full
        "
        :class="{
          'border-transit': type === 'transit',
          'border-activity': type === 'activity',
          'border-attraction': type === 'attraction',
          'border-dining': type === 'dining',
          'border-shopping': type === 'shopping',
          'border-stay': type === 'stay',
        }"
      >
        <img
          :src="`/src/assets/${type}.png`"
          alt=""
          class="
            w-full h-full
            p-[2px]
          "
        />
      </div>
      <div
        class="
          text-[24px] font-bold
        "
      >
        {{ label }}
      </div>
    </div>
    <slot />
    <div
      v-if="!isNested"
      class="
        flex flex-row items-center justify-end gap-[4px]
      "
    >
      <BaseButton
        :variant="'secondary'"
        @click="cancel"
      >
        取消
      </BaseButton>
      <BaseButton
        :variant="'tertiary'"
        @click="remove"
      >
        刪除
      </BaseButton>
      <BaseButton
        @click="emit('confirm')"
      >
        確認
      </BaseButton>
    </div>
  </div>
</template>
