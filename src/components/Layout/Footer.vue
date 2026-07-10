<script setup lang="ts">
import { useRoute } from 'vue-router';
// TODO 需整個修改

const currentYear = new Date().getFullYear();

const route = useRoute();
</script>

<template>
  <footer
    class="
      w-full bg-white border-t border-gray-200 mt-[100px] py-10
    "
    :class="{
      'absolute bottom-0': route.name === 'loginPage',
    }"
  >
    <div class="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div class="flex flex-col gap-2">
        <div class="text-2xl font-bold text-attraction">TravelApp</div>
        <p class="text-sm text-gray-500">探索世界，分享你的精彩旅程。</p>
      </div>

      <div class="flex gap-8 text-sm text-gray-600">
        <a href="#" class="hover:text-attraction transition-colors">關於我們</a>
        <a href="#" class="hover:text-attraction transition-colors">服務條款</a>
        <a href="#" class="hover:text-attraction transition-colors">隱私政策</a>
        <a href="#" class="hover:text-attraction transition-colors">聯絡我們</a>
      </div>

      <div class="text-xs text-gray-400">
        © {{ currentYear }} TravelApp. All rights reserved.
      </div>
    </div>
  </footer>
</template>
