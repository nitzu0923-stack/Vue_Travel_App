<script setup lang="ts">
// TODO 修改CSS
import { computed } from 'vue';

interface RankingItem {
  id: number;
  title: string;
  image: string;
  score: number;
}

const props = defineProps<{
  items: RankingItem[];
}>();

// 取前 10 名
const topTen = computed(() => props.items.slice(0, 10));

// 前三名特殊排序：[第二名, 第一名, 第三名]
const topThreeOrdered = computed(() => {
  const top3 = topTen.value.slice(0, 3);
  const ordered = [];
  if (top3[1]) ordered.push({ ...top3[1], rank: 2 }); // 第二名
  if (top3[0]) ordered.push({ ...top3[0], rank: 1 }); // 第一名
  if (top3[2]) ordered.push({ ...top3[2], rank: 3 }); // 第三名
  return ordered;
});

// 4-10 名
const remainingItems = computed(() => topTen.value.slice(3).map((item, index) => ({ ...item, rank: index + 4 })));
</script>

<template>
  <div
    class="
      flex flex-col items-center gap-10
      w-full
      py-[40px]
    "
  >
    <!-- 前三名展示區 -->
    <div class="flex items-end gap-2 lg:gap-6">
      <div
        v-for="item in topThreeOrdered"
        :key="item.id"
        class="
          relative
          group
          cursor-pointer
        "
      >
        <!-- 根據排名設定寬高 -->
        <div
          :class="[
            'relative overflow-hidden rounded-2xl shadow-xl transition-transform duration-300 group-hover:-translate-y-2',
            item.rank === 1 ? 'h-[200px] md:h-[350px] lg:h-[450px] aspect-[2/3]' : 'h-[150px] md:h-[300px] lg:h-[380px] aspect-[2/3]',
          ]"
        >
          <img :src="item.image" :alt="item.title" class="w-full h-full object-cover" />
          <div
            class="
              absolute
              inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent
            "
          />

          <!-- 排名標籤 -->
          <div
            class="
              absolute top-4 left-4
              w-10 h-10
              rounded-full
              flex items-center justify-center
              font-bold text-white
              shadow-lg
            "
            :class="{
              'bg-yellow-500 text-xl': item.rank === 1,
              'bg-slate-400': item.rank === 2,
              'bg-amber-700': item.rank === 3,
            }"
          >
            {{ item.rank }}
          </div>

          <div
            class="
              absolute bottom-6 left-0 right-0
              px-4
              text-center text-white
            ">
            <h3 class="font-bold text-lg truncate">{{ item.title }}</h3>
            <p class="text-sm opacity-90">評分: {{ item.score }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 4-10 名正方形展示區 -->
    <div
      class="
        grid grid-cols-4 gap-4
        w-full max-w-[1000px]
      "
    >
      <div
        v-for="item in remainingItems"
        :key="item.id"
        class="
          group
          relative aspect-square
          rounded-xl
          overflow-hidden
          cursor-pointer
          shadow-md
        "
      >
        <img
          :src="item.image"
          :alt="item.title"
          class="
            w-full h-full
            object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />
        <div
          class="
            absolute
            flex flex-col items-center justify-center
            p-[8px]
            text-white
            bg-black/40
            inset-0
            opacity-0
            group-hover:opacity-100
            transition-opacity
          "
        >
          <span class="font-bold text-xl">#{{ item.rank }}</span>
          <span class="text-xs text-center line-clamp-2">{{ item.title }}</span>
        </div>
        <!-- 常駐排名標籤 -->
        <div
          class="
            absolute top-[8px] left-[8px]
            flex items-center justify-center
            w-[24px] h-[24px]
            bg-white/90 text-transit
            rounded-md
            text-xs font-bold
          "
        >
          {{ item.rank }}
        </div>
      </div>

      <!-- 查看更多 -->
      <div
        class="
          group
          relative aspect-square
          flex flex-col items-center justify-center
          rounded-xl
          bg-transit/10
          border-2 border-dashed border-transit/30
          overflow-hidden
          cursor-pointer
          shadow-md
          hover:border-attraction hover:bg-transit/20
          transition-all
        "
      >
        <div
          class="
            flex flex-col items-center gap-1
            text-transit
            group-hover:text-attraction
          "
        >
          <span class="text-2xl">➔</span>
          <span class="font-bold text-sm">查看更多</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 讓第一名在視覺上置中且最突出 */

/* 簡單的進場動畫 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.group {
  animation: fadeInUp 0.6s ease-out forwards;
}
</style>
