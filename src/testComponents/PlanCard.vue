<script setup lang="ts">
import PlanCard from '@/components/PlanCard.vue';
</script>

<template>
  <div
    class="
      flex flex-wrap gap-6
      min-h-screen
      bg-gray-100
    "
  >
    <PlanCard
      :userId="'123'"
      :title="'北海道雪祭之旅'"
      :userAvatar="''"
      :image="''"
      :startDate="'2026/05/01'"
      :endDate="'2026/05/07'"
      :location="[
        { label: '東京', value: 'tokyo' },
        { label: '大阪', value: 'osaka' },
      ]"
      :costPerPerson="35000"
      :userName="'攝影大師'"
      :likeCount="56"
      :tags="['親子活動', '美食之旅', '自駕遊', '自駕遊', '自駕遊', '自駕遊']"
    />
  </div>
</template>
