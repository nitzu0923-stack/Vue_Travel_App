<script setup lang="ts">
// TODO 修改CSS
import { computed } from 'vue';

// 假設這是後端 API 回傳的資料結構
// importance 欄位決定了它在畫面上的視覺大小
const { activities } = defineProps<{
  activities: {
    id: number;
    title: string;
    image: string;
    priority: 1 | 2 | 3;
  }[];
}>();

const processedActivities = computed(() => activities.map((item, index) => {
  let importance: 'high' | 'low' | 'medium-h' | 'medium-v' = 'low';

  if (item.priority === 1) {
    importance = 'high';
  } else if (item.priority === 2) {
    importance = index % 2 === 0 ? 'medium-h' : 'medium-v';
  } else {
    importance = 'low';
  }

  return { ...item, importance };
}));

// 建立一個對應表 (Map)，把後端的字串轉成 Tailwind 的 Grid Class
const layoutClassMap: Record<string, string> = {
  high: 'col-span-2 row-span-2 aspect-square lg:col-span-2 lg:row-span-2', // 🌟 主推：大方格 (2x2)
  'medium-h': 'col-span-2 row-span-1 aspect-[2/1] lg:col-span-2 lg:row-span-1', // 💡 次推：橫長格 (2x1)
  'medium-v': 'col-span-1 row-span-2 aspect-[1/2] lg:col-span-1 lg:row-span-2', // 💡 次推：直長格 (1x2)
  low: 'col-span-1 row-span-1 aspect-square lg:col-span-1 lg:row-span-1', // ◽ 一般：小方格 (1x1)
};

// 寫一個小函式來取得對應的 class，並加上防呆機制
const getLayoutClass = (importance: string) => layoutClassMap[importance] || layoutClassMap.low;
</script>

<template>
  <div class="w-full">
    <div class="grid grid-cols-3 lg:grid-cols-6 gap-4 grid-flow-dense flex-wrap">
      <div
        v-for="item in processedActivities"
        :key="item.id"
        :class="getLayoutClass(item.importance)"
        class="
          relative
          rounded-xl
          overflow-hidden
          cursor-pointer
          group
        "
      >
        <img
          :src="item.image"
          alt=""
          class="
            w-full h-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />

        <div
          class="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/80 via-black/20 to-transparent
          "
        />

        <div
          class="
            absolute bottom-4 left-4 right-4
            text-white
          ">
          <h3 class="font-bold line-clamp-2" :class="item.importance === 'high' ? 'text-2xl' : 'text-lg'">
            {{ item.title }}
          </h3>
        </div>
      </div>
    </div>
  </div>
</template>
