<script setup lang="ts">
import {
  computed, markRaw, onMounted,
} from 'vue';
import BaseAvatar from '@/components/common/BaseAvatar.vue';
import BasePreviewImage from '@/components/common/BasePreviewImage.vue';
import LocationCardDetail from '@/components/Plan/LocationCardDetail.vue';
import useModal from '@/composable/useModal';
import useDetailPlanStore from '@/stores/detailPlan';

const { open } = useModal();

const emit = defineEmits<{
  close: [];
}>();

const detailPlanStore = useDetailPlanStore();

const userWishList = computed(() => {
  const list = detailPlanStore.wishlist.reduce((acc, item) => {
    const {
      address,
      avatar,
      placeId,
      placeImage,
      title,
      type,
      userId,
      userName,
    } = item;

    if (!acc[userId]) {
      acc[userId] = {
        userName,
        avatar,
        items: [],
      };
    }

    acc[userId].items.push({
      placeId,
      placeImage,
      title,
      type,
      address,
    });

    return acc;
  }, {} as Record<string, { userName: string; avatar: string; items: any[] }>);

  return list;
});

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

function removeWhiteItem (placeId: string) {
  detailPlanStore.removeWishingItem(placeId);
}

onMounted(() => {
  detailPlanStore.getWishlist();
});

</script>

<template>
  <div
    class="
      absolute top-0 left-0
      flex flex-col gap-[16px]
      w-[calc(100%-400px)] h-full
      px-[16px]
      bg-white
      z-modal
      overflow-y-auto
    "
  >
    <div
      class="
        sticky top-0 left-0
        flex flex-row justify-end
        w-full min-h-[40px]
        pt-[16px] pr-[16px]
      "
    >
      <div
        class="
          text-[24px] font-bold
          cursor-pointer
        "
        @click="emit('close')"
      >
        ✕
      </div>
    </div>
    <div
      v-for="(value, userId) in userWishList"
      :key="userId"
      class="
        flex flex-col gap-[8px]
        w-full
      "
    >
      <div
        class="
          flex flex-row gap-[8px]
          pb-[4px]
          border-b border-transit/20
        "
      >
        <BaseAvatar
          :image="value.avatar"
          class="w-[40px] h-[40px]"
        />
        <div
          class="text-[18px] font-bold"
        >
          {{ value.userName }}
        </div>
      </div>
      <div
        class="
          flex flex-row gap-[16px]
          pb-[8px]
          w-full
          border-b border-transit/20
          overflow-x-auto
        "
      >
        <div
          v-for="item in value.items"
          :key="item.placeId"
          class="
            relative
            flex flex-col gap-[8px] shrink-0 items-center
            pt-[8px]
            border-1 border-transit/50
            bg-transit/10
            rounded-[16px]
            cursor-pointer
          "
          @click="openLocationCardDetailModal({ title: item.title, placeId: item.placeId })"
        >
          <div
            class="
              absolute top-[-2px] right-[-2px]
              flex flex-row justify-center items-center
              w-[24px] h-[24px]
              text-[16px]
              rounded-[16px]
              text-white
              bg-danger
              cursor-pointer
              z-1
            "
            @click.stop="removeWhiteItem(item.placeId)"
          >
            ✕
          </div>
          <BasePreviewImage
            :src="item.placeImage"
            alt=""
            width="120px"
            height="120px"
            object-fit="contain"
            @click.stop
          />
          <div
            class="
              px-[4px] py-[2px]
              space-y-[4px]
            "
          >
            <div
              class="
                w-[150px]
                truncate
              "
              :title="item.title"
            >
              {{ item.title }}
            </div>
            <div
              class="
                w-[150px]
                truncate
              "
              :title="item.address"
            >
              {{ item.address }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
