<script setup lang="ts">
import DiningTravel from '@/components/TravelComponents/DiningTravel.vue';
</script>

<template>
  <div class="p-4">
    <DiningTravel
      :itemId="1"
      :time="1.5"
      restaurantName="美味餐廳"
      tel="02-12345678"
      :amount="500"
      :isBooked="true"
    />
  </div>
</template>
