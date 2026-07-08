<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseButton from '@/components/common/BaseButton.vue';

const router = useRouter();
const isMenuOpen = ref(false);

const goPage = async (path: string) => {
  await router.push(path);
};
</script>

<template>
  <header
    class="
      fixed top-0 left-0
      flex items-center justify-between
      w-full h-[80px]
      px-6
      bg-primary
      z-header
    "
  >
    <div
      class="
        flex flex-row gap-[8px]
      "
    >

      <div
        class="md:hidden text-transit text-2xl cursor-pointer"
        @click="isMenuOpen = !isMenuOpen"
      >
        ☰
      </div>

      <div
        class="
          flex items-center justify-center
          w-[100px] h-[35px]
          bg-attraction/60
          rounded
          cursor-pointer
        "
        @click="goPage('/')"
      >
        <span
          class="
          text-primary font-bold
          "
        >
          LOGO
        </span>
      </div>
    </div>

    <div class="flex items-center gap-8">
      <nav class="hidden md:flex items-center gap-6 text-transit font-medium">
        <div @click="goPage('/attractions')" class="hover:text-attraction transition-colors cursor-pointer">找景點</div>
        <div @click="goPage('/explore')" class="hover:text-attraction transition-colors cursor-pointer">看行程</div>
        <div @click="goPage('/activities')" class="hover:text-attraction transition-colors cursor-pointer">最近活動</div>
      </nav>

      <div class="flex items-center gap-4">
        <BaseButton
          text="測試"
          @click="goPage('/plan')"
        >
          開始規劃
        </BaseButton>
      </div>

      <!-- User Avatar -->
      <div
        class="
          w-[40px] h-[40px]
          rounded-full
          bg-gray-300
          border-2 border-transparent
          cursor-pointer
          overflow-hidden
        "
        @click="goPage('/profile')"
      >
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
      </div>
    </div>
  </header>

  <!-- Mobile Menu Overlay -->
  <Transition name="fade">
    <div
      v-if="isMenuOpen"
      class="fixed inset-0 top-[80px] bg-primary z-header md:hidden flex flex-col items-center pt-10 gap-8 text-transit font-medium"
    >
      <div @click="goPage('/attractions')" class="text-xl">找景點</div>
      <div @click="goPage('/explore')" class="text-xl">看行程</div>
      <div @click="goPage('/activities')" class="text-xl">最近活動</div>
    </div>
  </Transition>

  <!-- Spacer for fixed header -->
  <div class="h-[80px]" />
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
