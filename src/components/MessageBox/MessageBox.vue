<script setup lang="ts">
import { onMounted, ref } from 'vue';
import BaseButton from '@/components/common/BaseButton.vue';

interface Props {
  title?: string;
  content?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
  cancelButtonVisible?: boolean;
  resolve: (value: 'cancel' | 'confirm') => void,
  remove: () => void,
}

const {
  title,
  content,
  confirmButtonText,
  cancelButtonText,
  resolve,
  remove,
} = defineProps<Props>();

// 讓元件有Transition效果
const isVisible = ref(false);

onMounted(() => {
  isVisible.value = true;
});

function handleCancel () {
  resolve('cancel');
  isVisible.value = false;
}

function handleConfirm () {
  resolve('confirm');
  isVisible.value = false;
}
</script>

<template>
  <Transition name="messageBox" @after-leave="remove">
    <div
      v-show="isVisible"
      class="
        fixed top-0 left-0 w-full h-full
        flex items-center justify-center
        bg-black/30
        z-messageBox
      "
    >
      <div
        class="
          message
          w-[90%] max-w-[400px]
          p-[24px]
          bg-white
          border-2 border-primary
          rounded-[12px]
          shadow-xl
        "
      >
        <div
          class="
            mb-[16px]
            text-[20px] font-[800]
          "
        >
          {{ title }}
        </div>

        <div
          class="
            mb-[24px]
            text-[16px]
          "
        >
          <slot>{{ content }}</slot>
        </div>

        <div
          class="
            flex flex-row justify-end
            gap-[12px]
          "
        >
          <BaseButton
            v-if="cancelButtonVisible"
            variant="secondary"
            @click="handleCancel"
          >
            {{ cancelButtonText }}
          </BaseButton>
          <BaseButton
            variant="primary"
            @click="handleConfirm"
          >
            {{ confirmButtonText }}
          </BaseButton>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.messageBox-enter-active,
.messageBox-leave-active {
  transition: opacity 0.3s ease;
}

.messageBox-enter-from,
.messageBox-leave-to {
  opacity: 0;
}

.messageBox-enter-active .message,
.messageBox-leave-active .message {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.messageBox-enter-from .message,
.messageBox-leave-to .message {
  opacity: 0;
  transform: translateY(40px) scale(0.9);
}
</style>
