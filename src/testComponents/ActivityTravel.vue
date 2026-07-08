<script setup lang="ts">
import ActivityTravel from '@/components/TravelComponents/ActivityTravel.vue';
</script>

<template>
  <div class="p-4">
    <ActivityTravel
      :itemId="1"
      :time="2.5"
      name="浮潛體驗"
      location="墾丁後壁湖"
      :amount="1200"
      :isBooked="false"
    />
  </div>
</template>
