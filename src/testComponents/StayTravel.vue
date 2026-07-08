<script setup lang="ts">
import StayTravel from '@/components/TravelComponents/StayTravel.vue';
</script>

<template>
  <div class="p-4">
    <StayTravel
      :id="1"
      :time="10"
      name="東京希爾頓酒店"
      :amount="5000"
      :isBooked="true"
      checkInTime="15:00"
      checkOutTime="11:00"
    />
  </div>
</template>
