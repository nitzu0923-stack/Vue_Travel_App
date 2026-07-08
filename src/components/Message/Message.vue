<script setup lang="ts">
import { onMounted, ref } from 'vue';

const {
  id,
  type,
  text,
  top,
  duration = 3000,
  onRemove,
} = defineProps<{
  id: number;
  type: 'success' | 'warning' | 'error' | 'info';
  text: string;
  duration?: number;
  top: number;
  onRemove: (id: number) => void;
}>();

const currentTop = ref(top);

const setTop = (newTop: number) => {
  currentTop.value = newTop;
};

// 讓元件有Transition效果
const visible = ref(false);

onMounted(() => {
  visible.value = true;

  setTimeout(() => {
    visible.value = false;
  }, duration);
});

defineExpose({
  setTop,
});

</script>

<template>
  <Transition
    name="message"
    @after-leave="onRemove(id)"
  >
    <div
      v-show="visible"
      class="
        message
        fixed left-1/2
        px-[24px] py-[8px]
        bg-white
        border-2
        rounded-lg
        shadow-lg
        z-message
        whitespace-nowrap
        transition-all duration-300 ease-in-out
      "
      :class="{
        'text-activity  border-activity': type === 'success',
        'text-transit  border-transit': type === 'info',
        'text-danger  border-danger': type === 'error',
        'text-dining  border-dining': type === 'warning',
      }"
      :style="{ top: `${currentTop}px` }"
    >
      {{ text }}
    </div>
  </Transition>
</template>

<style scoped>
.message {
  transform: translate(-50%, 0);
}

.message-enter-active,
.message-leave-active {
  transition: all 0.5s ease;
}

.message-enter-from,
.message-leave-to {
  opacity: 0;
  transform: translate(-50%, -100%);
}

.message-leave-active {
  position: absolute;
}
</style>
