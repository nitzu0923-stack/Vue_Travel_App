<script setup lang="ts">
defineProps<{
  image: string;
}>();
</script>

<template>
  <img
    :src="image"
    alt=""
    class="
      object-cover
      border-2 border-white
      rounded-full
      shadow-lg
    "
  />
</template>
