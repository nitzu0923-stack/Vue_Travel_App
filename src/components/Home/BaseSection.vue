<script setup lang="ts">
const { title } = defineProps<{
  title: string;
}>();

</script>

<template>
  <div
    class="
      flex flex-col gap-[20px]
    "
  >
    <div
      class="
        flex items-end justify-between
        border-b-1 border-black/20
      "
    >
      <div
        class="
          flex items-end justify-between
          w-full
        "
      >
        <div class="text-[30px] font-bold text-black">
          {{ title }}
        </div>
        <div
          class="
            mb-[8px]
            text-transit font-bold text-[14px]
            hover:text-attraction transition-colors
            cursor-pointer
          "
        >
          查看更多 ➔
        </div>
      </div>
    </div>
    <slot name="location" />

    <div
      class="
        flex items-center flex-nowrap gap-[30px]
        max-w-full
        overflow-x-auto
        pb-[20px]
      "
    >
      <slot />
    </div>
  </div>
</template>
