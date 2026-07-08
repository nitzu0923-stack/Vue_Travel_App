<script setup lang="ts">
import { markRaw } from 'vue';
import BaseButton from '@/components/common/BaseButton.vue';
import StayTravel from '@/components/TravelComponents/StayTravel.vue';
import useModal from '@/composable/useModal';

const { open, modalStack } = useModal();

const handleOpenModal = () => {
  open(markRaw(StayTravel), {
    name: '測試住宿',
  }, {
    showConfirm: true,
    confirmText: '確定',
  });
  console.log(modalStack.value);
};
</script>

<template>
  <div class="p-4">
    <BaseButton
      variant="primary"
      @click="handleOpenModal"
    >
      開啟 Modal
    </BaseButton>
  </div>
</template>
