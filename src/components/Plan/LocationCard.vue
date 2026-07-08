<script setup lang="ts">

const {
  image,
  location,
  title,
} = defineProps<{
  image: string;
  location: string;
  title: string;
}>();
</script>

<template>
  <div
    class="
      flex items-start gap-[16px]
      w-full h-[120px]
      text-[14px]
      rounded-[16px]
      shadow-lg
      cursor-pointer
      hover:bg-transit/30
    "
  >
    <img
      :src="image"
      :alt="title"
      class="
        w-[100px] h-[100px]
        object-cover
        rounded-[16px]
      "
    />
    <div
      class="
        flex flex-col gap-[8px]
        pt-[16px]
      ">
      <div class="text-18px font-bold">
        {{ title }}
      </div>
      <p
        class="text-gray-600"
      >
        {{ location }}
      </p>
    </div>
  </div>
</template>
