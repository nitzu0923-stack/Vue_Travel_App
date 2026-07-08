<script setup lang="ts">
import {
  ref, onMounted, watch, computed,
} from 'vue';
import { useRoute } from 'vue-router';
import BaseButton from '@/components/common/BaseButton.vue';
import BaseTabs from '@/components/common/BaseTabs.vue';
import BaseTabPane from '@/components/common/BaseTabPane.vue';
import BasePreviewImage from '@/components/common/BasePreviewImage.vue';
import BaseAvatar from '@/components/common/BaseAvatar.vue';
import BaseRadio from '@/components/common/BaseRadio.vue';
import PlanCard from '@/components/PlanCard.vue';
import useProfileStore from '@/stores/profile';

const route = useRoute();
const activeTab = ref<'photos' | 'favorites' | 'plans'>('plans');
const type = ref<'plans' | 'attractions' | 'foods'>('plans');

const typeOptions = [
  { label: '行程', value: 'plans' },
  { label: '景點', value: 'attractions' },
  { label: '美食', value: 'foods' },
];

const profileStore = useProfileStore();
const isEdit = computed(() => route.params.userId === undefined);
const profile = computed(() => (route.params.userId ? profileStore.current : profileStore.my));

onMounted(() => {
  profileStore.getProfile();
  profileStore.getPlans();
});

watch(activeTab, (value) => {
  if (value === 'plans') {
    profileStore.getPlans();
  } else if (value === 'favorites') {
    profileStore.getFavorites();
  } else {
    profileStore.getPhotos();
  }
});
</script>

<template>
  <div
    class="
      min-h-screen
      bg-gray-50
    "
  >
    <div
      class="
        h-[200px] md:h-[300px] w-full
      "
    >
      <img
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200"
        class="
          w-full h-full object-cover
        "
        alt="cover"
      />
    </div>

    <div
      class="
        max-w-[1000px] mx-auto
        px-[24px]
      "
    >
      <div
        class="
          relative
          flex flex-col items-center md:items-start
          -mt-[50px] md:-mt-[75px] mb-[32px]
        "
      >
        <!-- 頭像 -->
        <BaseAvatar
          image="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
          class="
            w-[100px] h-[100px] md:w-[150px] md:h-[150px]
          "
        />

        <div
          class="
            flex flex-col md:flex-row md:items-end justify-between gap-[16px]
            w-full
            mt-[16px]
          "
        >
          <div class="text-center md:text-left">
            <h1 class="text-[30px] font-bold text-gray-900">Felix Chen</h1>

            <div
              class="
                flex flex-row gap-[24px] justify-center md:justify-start
                mt-[16px]
              "
            >
              <div class="flex gap-[4px] items-baseline">
                <span class="font-bold text-lg">{{ profile.followers }}</span>
                <span class="text-transit text-sm">粉絲</span>
              </div>
              <div class="flex gap-[4px] items-baseline">
                <span class="font-bold text-lg">{{ profile.following }}</span>
                <span class="text-transit text-sm">追蹤中</span>
              </div>
            </div>

            <p class="mt-[16px] text-gray-700 max-w-[600px]">
              {{ profile.bio }}
            </p>
          </div>

          <BaseButton
            v-if="isEdit"
            variant="primary"
          >
            編輯個人檔案
          </BaseButton>
        </div>
      </div>

      <BaseTabs
        v-model="activeTab"
        class="justify-center md:justify-start"
      >
        <BaseTabPane label="🗺️ 行程" value="plans">
          <div
            class="
              flex flex-row flex-wrap justify-center gap-[24px]
              min-h-[40vh]
              py-[32px]
            "
          >
            <PlanCard
              v-for="plan in profile.plans"
              :key="plan.userId"
              v-model="plan.isFavorite"
              v-bind="plan"
            />
          </div>
        </BaseTabPane>

        <BaseTabPane label="❤️ 最愛" value="favorites">
          <BaseRadio
            v-model="type"
            :options="typeOptions"
            class="
              max-w-full
              my-[16px]
              pb-[8px]
              overflow-x-auto
            "
          />
          <div
            class="
              flex flex-row justify-center items-center
              text-center text-gray-400
              min-h-[40vh]
            "
          >
            <div
              v-if="type === 'plans'"
              class="
                flex flex-row flex-wrap justify-center gap-[24px]
              "
            >
              <PlanCard
                v-for="plan in profile.favoritePlans"
                :key="plan.userId"
                v-model="plan.isFavorite"
                v-bind="plan"
              />
              <div v-if="profile.favoritePlans.length === 0">尚未收藏任何行程</div>
            </div>
            <div v-else-if="type === 'attractions'">
              <div
                v-for="attraction in profile.favoriteAttractions"
                :key="attraction.id">
                {{ attraction.name }}
              </div>
              <div v-if="profile.favoriteAttractions.length === 0">尚未收藏任何景點</div>
            </div>
            <div v-else>
              <div v-for="food in profile.favoriteFoods" :key="food.id">{{ food.name }}</div>
              <div v-if="profile.favoriteFoods.length === 0">尚未收藏任何餐廳</div>
            </div>
          </div>
        </BaseTabPane>

        <BaseTabPane
          label="🖼️ 圖片"
          value="photos">
          <div
            class="
              grid grid-cols-3 md:grid-cols-4 gap-2
              min-h-[40vh]
            ">
            <div
              v-for="(photo, index) in profile.photos"
              :key="index"
              class="
                aspect-square rounded-lg overflow-hidden
              "
            >
              <BasePreviewImage
                :src="photo"
                width="100%"
                height="100%"
              />
            </div>
          </div>
        </BaseTabPane>
      </BaseTabs>
    </div>
  </div>
</template>
