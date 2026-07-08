<script setup lang="ts">
import { ref } from 'vue';
import BackupTravel from '@/components/TravelComponents/BackupTravel.vue';
import type { TravelType } from '@/types/travel';

const mockData = ref<Exclude<TravelType[keyof TravelType], TravelType['backup']>>('transit');
</script>

<template>
  <div class="p-4">
    <BackupTravel
      :travel-type="mockData"
      :itemId="1"
    />
  </div>
</template>
