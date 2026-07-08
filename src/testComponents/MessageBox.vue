<script setup lang="ts">
import { ref } from 'vue';
import Prompt from '@/components/MessageBox/MessageBox.vue';
import BaseButton from '@/components/common/BaseButton.vue';

const isPromptOpen = ref(false);

function handleConfirm () {
  console.log('Confirmed');
  isPromptOpen.value = false;
}

function handleCancel () {
  console.log('Cancelled');
  isPromptOpen.value = false;
}
</script>

<template>
  <div class="p-4">
    <BaseButton
      @click="isPromptOpen = true"
    >
      打開提示框
    </BaseButton>

    <Prompt
      v-if="isPromptOpen"
      title="確認操作"
      content="您確定要執行此操作嗎？"
      confirm-button-text="確定"
      cancel-button-text="取消"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    />
  </div>
</template>
