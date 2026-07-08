<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import {
  Navigation, Pagination, Scrollbar, A11y,
} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const { aspectRatio } = defineProps<{
  ads: {
    img: string;
    alt: string;
    link: string;
  }[],
  aspectRatio?: string
}>();

console.log(aspectRatio);

</script>

<template>
  <Swiper
    :modules="[Navigation, Pagination, Scrollbar, A11y]"
    :slides-per-view="2"
    :space-between="16"
    :centeredSlides="true"
    :loop="true"
    navigation
    class="
      bg-primary
      select-none
    "
    :pagination="{ clickable: true }"
  >
    <swiper-slide
      v-for="({ img, alt, link }, index) in ads"
      :key="index"
      class=""
      :style="aspectRatio ? { aspectRatio } : {}"
    >
      <a :href="link" target="_blank" rel="noopener noreferrer">
        <img
          :src="img"
          :alt="alt"
          class="
            w-full h-full
            rounded-[16px]
            object-top
            object-cover
          "
        />
      </a>
    </swiper-slide>
  </Swiper>
</template>
