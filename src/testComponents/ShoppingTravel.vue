<script setup lang="ts">
import ShoppingTravel from '@/components/TravelComponents/ShoppingTravel.vue';
</script>

<template>
  <div class="p-4">
    <ShoppingTravel
      :itemId="1"
      :time="2"
      :amount="1000"
      :name="'百貨公司'"
    />
  </div>
</template>
