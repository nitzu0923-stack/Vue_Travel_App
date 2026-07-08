<script setup lang="ts">
import {
  computed,
  markRaw,
  nextTick,
  onMounted,
  ref,
  useTemplateRef,
} from 'vue';
import { useRoute } from 'vue-router';
import LocationCardWall from '@/components/Plan/LocationCardWall.vue';
import PlanSideLayout from '@/components/Plan/PlanSideLayout.vue';
import Map from '@/components/Plan/Map.vue';
import LocationSearch from '@/components/Plan/LocationSearch.vue';
import PlanForm from '@/components/Plan/PlanForm.vue';
import useModal from '@/composable/useModal';
import LocationCardList from '@/components/Plan/LocationCardList.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import CreatePlanButton from '@/components/CreatePlanButton.vue';
import LocationCardDetail from '@/components/Plan/LocationCardDetail.vue';
import WishingWell from '@/components/Plan/WishingWell.vue';
import { toggleWishingWellVisible, wishingWellVisible } from '@/composable/toggleWishingWell';
import useAttractionStore from '@/stores/attraction';
import useProfileStore from '@/stores/profile';
import useDetailPlanStore from '@/stores/detailPlan';

const route = useRoute();
const { open } = useModal();
const profileStore = useProfileStore();
const attractionStore = useAttractionStore();
const detailPlanStore = useDetailPlanStore();
const mapRef = useTemplateRef<InstanceType<typeof Map>>('mapRef');
const attractionCardWallRef = useTemplateRef<InstanceType<typeof LocationCardWall>>('attractionCardWallRef');
const scheduleVisible = ref(false);
const LocationCardListVisible = ref(false);
const keyword = ref('');
const viewportState = ref<'map' | 'locationCardWall'>('locationCardWall');
const isLoading = ref(false);
const isDetailPlanPage = computed(() => route.params.id !== undefined);

function toggleScheduleVisible (force?: boolean) {
  scheduleVisible.value = force ?? !scheduleVisible.value;

  if (!scheduleVisible.value) {
    toggleWishingWellVisible(false);
  }
}

function toggleViewPortState () {
  viewportState.value = viewportState.value === 'map' ? 'locationCardWall' : 'map';
}

async function inputEnter () {
  attractionStore.resetCurrentPage();

  isLoading.value = true;

  await attractionStore.fetchAttractions('search', {
    keyword: keyword.value,
  });

  isLoading.value = false;

  if (viewportState.value === 'map') {
    LocationCardListVisible.value = true;
  }

  await nextTick();

  attractionCardWallRef.value!.resetScrollTop();
}

async function selectSuggestion (prediction: { placeId: string; title: string }) {
  const { Place } = await google.maps.importLibrary('places');
  const place = new Place({ id: prediction.placeId });

  await place.fetchFields({ fields: ['location'] });

  const lat = place.location!.lat();
  const lng = place.location!.lng();

  mapRef.value!.changeMarkerPosition({ lat, lng });
}

function loadMore () {
  if (attractionStore.currentPage === attractionStore.totalPage) {
    return;
  }

  attractionStore.fetchAttractions('loadMore');
}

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

function openPlanModal () {
  open(
    markRaw(PlanForm),
    {
      avatar: profileStore.my.avatar,
      userId: profileStore.my.userId,
      userName: profileStore.my.name,
      onInvited: detailPlanStore.invite,
    },
    { size: 'md', title: '建立新行程' },
  );
}

onMounted(() => {
  attractionStore.fetchAttractions('search');
});

onMounted(() => {
  if (!isDetailPlanPage.value) {
    openPlanModal();
  }
});

</script>

<template>
  <div
    class="
      w-screen h-screen
      pt-[16px]
      bg-transit/20
      overflow-hidden
    "
  >
    <div
      class="ml-[16px] mb-[16px]"
      :class="scheduleVisible ? 'w-[calc(100%-450px)]' : 'w-4/5'"
    >
      <LocationSearch
        v-model:keyword="keyword"
        :viewportState="viewportState"
        class="w-full"
        @toggleViewPortState="toggleViewPortState"
        @enter="inputEnter"
        @selectSuggestion="selectSuggestion"
      />
    </div>
    <LocationCardWall
      v-show="viewportState === 'locationCardWall'"
      ref="attractionCardWallRef"
      :list="attractionStore.list"
      :scheduleVisible="scheduleVisible"
      :isLoading="isLoading"
      :addWishingWellButtonVisible="isDetailPlanPage"
      @loadMore="loadMore"
      @select="openLocationCardDetailModal"
    />
    <Map
      v-show="viewportState === 'map'"
      ref="mapRef"
      class="mt-[-82px]"
    />
    <BaseButton
      v-if="viewportState === 'map' && !LocationCardListVisible"
      class="
        z-modal
        absolute top-[84px] left-[32px]
        bg-white
        shadow-xl
      "
      @click="LocationCardListVisible = !LocationCardListVisible"
    >
      📍搜尋列表
    </BaseButton>
    <Transition name="slide-fade">
      <LocationCardList
        v-if="LocationCardListVisible && viewportState === 'map'"
        :list="attractionStore.list"
        class="
          absolute top-[84px] left-0
          z-modal
        "
        @close="LocationCardListVisible = !LocationCardListVisible"
      />
    </Transition>
    <PlanSideLayout
      :visible="scheduleVisible"
      @toggle="toggleScheduleVisible"
    />
    <CreatePlanButton
      v-if="!isDetailPlanPage"
      @click="openPlanModal"
    />
    <Transition name="slide-fade-left">
      <WishingWell
        v-if="wishingWellVisible && isDetailPlanPage"
        @close="toggleWishingWellVisible"
      />
    </Transition>
  </div>
</template>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.5s ease-out;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}
.slide-fade-left-enter-active,
.slide-fade-left-leave-active {
 transition: all 0.3s ease-out;
}
.slide-fade-left-enter-from,
.slide-fade-left-leave-to {
 transform: translateX(-100%);
 opacity: 0;
}
</style>
