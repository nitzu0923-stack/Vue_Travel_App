<script setup lang="ts">
import { markRaw } from 'vue';
import LocationCard from '@/components/Plan/LocationCard.vue';
import LocationCardDetail from '@/components/Plan/LocationCardDetail.vue';
import useModal from '@/composable/useModal';

const { list } = defineProps<{
  list: {
    placeId: string;
    image: string;
    location: string;
    title: string;
    stars: number;
  }[]
}>();
const emit = defineEmits<{
  close: [];
}>();

const { open } = useModal();

function openLocationCardDetailModal (item: {
  placeId: string;
  title: string;
}) {
  const { placeId, title } = item;
  open(
    markRaw(LocationCardDetail),
    { placeId },
    { size: 'xl', title },
  );
}

</script>

<template>
  <div
    class="
      flex flex-col gap-[16px]
      w-[450px] h-[800px]
      p-[24px]
      bg-white
      border-transit/50 border-[1px]
      shadow-2xl
      rounded-r-[16px]
    "
  >
    <div class="flex flex-row justify-end">
      <div
        class="cursor-pointer"
        @click="emit('close')"
      >
        ✕
      </div>
    </div>
    <div
      class="
        flex flex-col gap-[16px]
        h-full
        pr-[8px]
        overflow-y-auto
      "
    >
      <LocationCard
        v-for="(item, index) in list"
        :key="index"
        v-bind="item"
        @click="openLocationCardDetailModal(item)"
      />
    </div>
  </div>
</template>
