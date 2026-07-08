<script setup lang="ts">
import TransitTravel from '@/components/TravelComponents/TransitTravel.vue';
</script>

<template>
  <div class="p-4">
    <TransitTravel
      :itemId="1"
      :time="2"
      :amount="100"
      :departureLocation="''"
      :destinationLocation="''"
      :isBooked="true"
    />
  </div>
</template>
