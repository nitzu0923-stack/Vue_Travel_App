<script setup lang="ts">
import {
  useTemplateRef,
  onMounted,
  onUnmounted,
  watch,
} from 'vue';
import { MasonryWall } from '@yeger/vue-masonry-wall';
import BaseButton from '@/components/common/BaseButton.vue';
import useDetailPlanStore from '@/stores/detailPlan';
import useProfileStore from '@/stores/profile';
import type { TravelType } from '@/types/travel';
import showMessage from '@/composable/showMessage';

const {
  scheduleVisible, list, isLoading, addWishingWellButtonVisible = false,
} = defineProps<{
  scheduleVisible: boolean;
  isLoading: boolean;
  list: {
    placeId: string;
    title: string;
    image: string;
    stars: number;
    location: string;
    isLiked: boolean;
    type: Exclude<`${TravelType[keyof TravelType]}`, 'backup'>;
  }[];
  addWishingWellButtonVisible?: boolean;
}>();
const emit = defineEmits<{
  loadMore: [];
  select: [value: {
    placeId: string;
    title: string;
  }];
  toggleLike: [placeId: string];
  addWishingWell: [placeId: string];
}>();

const detailPlanStore = useDetailPlanStore();
const profileStore = useProfileStore();
const scrollContainerRef = useTemplateRef('scrollContainerRef');
const sentinelRef = useTemplateRef('sentinelRef');

let savedScrollTop = 0;

async function addWishingWell (item: {
  placeId: string;
  title: string;
  image: string;
  stars: number;
  location: string;
  isLiked: boolean;
  type: Exclude<`${TravelType[keyof TravelType]}`, 'backup'>;
}) {
  await detailPlanStore.addWishingWell({
    placeId: item.placeId,
    title: item.title,
    placeImage: item.image,
    address: item.location,
    avatar: profileStore.my.avatar,
    userName: profileStore.my.name,
    userId: profileStore.my.userId,
    type: item.type,
  });

  showMessage({
    text: '新增成功',
    type: 'success',
  });
}

const loadMore = async () => {
  savedScrollTop = scrollContainerRef.value!.scrollTop;

  emit('loadMore');
};

// 手動處理變更資料後scrollTop會改變的問題
watch(() => list, () => {
  requestAnimationFrame(() => {
    scrollContainerRef.value!.scrollTop = savedScrollTop;
  });
});

function resetScrollTop () {
  savedScrollTop = 0;
  scrollContainerRef.value!.scrollTop = 0;
}

let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      // isLoading處理搜尋後直接回到頂點卻可以看到最底部導致重新loadMore的問題
      if (entries[0]!.isIntersecting && !isLoading) {
        loadMore();
      }
    },
    {
      root: scrollContainerRef.value,
      threshold: 0.1,
      rootMargin: '0px 0px 300px 0px',
    },
  );

  if (sentinelRef.value) {
    observer.observe(sentinelRef.value);
  }
});

onUnmounted(() => {
  observer?.disconnect();
});

defineExpose({
  resetScrollTop,
});

</script>

<template>
  <div
    ref="scrollContainerRef"
    class="
      h-[calc(100%-50px-16px))]
      px-[16px] pt-[16px]
      overflow-y-auto
    "
    :class="scheduleVisible ? 'w-[calc(100%-400px)]' : ''"
  >
    <MasonryWall
      :items="list"
      :ssr-columns="1"
      :column-width="400"
      :gap="32"
    >
      <template #default="{ item }">
        <div
          class="
            group
            relative
            flex flex-col
            bg-white
            text-[14px]
            border border-transit/20
            rounded-[8px]
            overflow-hidden
            shadow-sm
            cursor-pointer
          "
          @click="emit('select', {
            placeId: item.placeId,
            title: item.title,
          })"
        >
          <div
            v-if="addWishingWellButtonVisible && !detailPlanStore.isExpired"
            class="
              absolute right-[16px] top-[16px]
              opacity-0 group-hover:opacity-100
              transition-opacity duration-300
            "
          >
            <BaseButton
              v-if="!detailPlanStore.isExpired"
              variant="primary"
              @click.stop="addWishingWell(item)"
            >

              新增至許願池
            </BaseButton>
          </div>
          <img
            :src="item.image"
            :alt="item.title"
            class="
              w-full h-auto
              object-fit
            "
          />
          <div class="px-[16px] py-[8px]">
            <div
              class="
                flex flex-row justify-between items-center
                text-[20px] font-bold
                mb-[4px]
              "
            >
              {{ item.title }}
              <div
                class="
                  text-[24px]
                  select-none
                  cursor-pointer
                "
                @click.stop="emit('toggleLike', item.placeId)"
              >
                <span
                  v-if="item.isLiked"
                >
                  ❤️
                </span>
                <span v-else>🤍</span>
              </div>
            </div>
            <div class="flex flex-row justify-end">
              <div>{{ item.location }}</div>
            </div>
          </div>
        </div>
      </template>
    </MasonryWall>
    <div
      ref="sentinelRef"
      class="
        w-full h-[40px]
        shrink-0
      "
    />
  </div>
</template>
