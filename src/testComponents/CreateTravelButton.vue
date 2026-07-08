<script setup lang="ts">
import CreatePlanButton from '@/components/CreatePlanButton.vue';

const handleSelect = (type: string) => {
  console.log('Selected type:', type);
};
</script>

<template>
  <CreatePlanButton @select="handleSelect" />
</template>
