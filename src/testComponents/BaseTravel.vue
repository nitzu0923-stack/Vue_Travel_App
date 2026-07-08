<script setup lang="ts">
import { ref } from 'vue';
import BaseTravel from '@/components/TravelComponents/BaseTravel.vue';

const time = ref(1);

function click () {
  console.log('click');
}

</script>

<template>
  <div class="p-10">
    <BaseTravel
      :itemId="1"
      :type="'dining'"
      :time="time"
      :restaurantName="'Test Restaurant'"
      :tel="'0123456789'"
      :isBooked="false"
      @modelValue:time="time = $event"
      @click="click"
    />
  </div>
</template>
