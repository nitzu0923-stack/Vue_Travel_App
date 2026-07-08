<script setup lang="ts">
import { ref } from 'vue';

const { alt = '', objectFit = 'contain' } = defineProps<{
  src: string;
  alt?: string;
  width?: string;
  height?: string;
  objectFit?: 'cover' | 'contain'
}>();

const isOpen = ref(false);

const toggleModal = () => {
  isOpen.value = !isOpen.value;
};
</script>

<template>
  <div
    class="
      select-none
    "
  >
    <div
      :style="{ width: width || 'auto', height: height || 'auto' }"
      class="
        rounded-lg
        overflow-hidden
        cursor-pointer
      "
      @click="toggleModal"
    >
      <img
        :src="src"
        :alt="alt"
        class="
          w-full h-full
          object-cover
          hover:scale-105
          transition-transform
          duration-300
        "
      />
    </div>

    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="isOpen"
          class="
            flex items-center justify-center
            fixed inset-0
            bg-black/80 p-4
            z-modal
          "
          @click="toggleModal"
        >
          <img
            :src="src"
            :alt="alt"
            class="max-w-full max-h-full shadow-2xl"
            :style="{ objectFit }"
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
