<script setup lang="ts">
import { TravelLabel } from '@/types/travel';

// TODO 修改class
defineProps<{
  id: number;
  title: string;
  image: string;
  content: string;
  date: string;
  tags?: ('transit' | 'dining' | 'activity' | 'attraction' | 'stay')[];
}>();

</script>

<template>
  <a
    :href="`/article/${id}`"
    class="
      flex
      w-[450px] h-[135px] max-w-full lg:w-[650px] lg:h-[200px]
      bg-white
      rounded-lg
      overflow-hidden
      hover:shadow-md
      transition-shadow
      no-underline
      text-inherit
    "
  >
    <!-- 左側圖片 -->
    <div
      class="
        flex-shrink-0
        w-[135px] h-[135px] lg:w-[200px] lg:h-[200px]
      "
    >
      <img
        :src="image"
        :alt="title"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- 右側內容 -->
    <div class="flex flex-col p-4 flex-1 min-w-0">
      <h3 class="text-lg font-bold text-gray-900 truncate mb-2">
        {{ title }}
      </h3>

      <p class="text-sm text-gray-600 mb-auto">
        {{ content }}
      </p>

      <div class="text-xs text-gray-400 mt-2">
        {{ date }}
      </div>

      <div v-if="tags && tags.length" class="flex flex-wrap gap-2 mb-2">
        <span
          v-for="tag in tags"
          :key="tag"
          class="px-2 py-0.5 rounded text-xs font-medium"
          :class="{
            'bg-transit/10 text-transit': tag === 'transit',
            'bg-dining/10 text-dining': tag === 'dining',
            'bg-stay/10 text-stay': tag === 'stay',
            'bg-activity/10 text-activity': tag === 'activity',
            'bg-attraction/10 text-attraction': tag === 'attraction',
          }"
        >
          #{{ TravelLabel[tag] }}
        </span>
      </div>
    </div>
  </a>
</template>
