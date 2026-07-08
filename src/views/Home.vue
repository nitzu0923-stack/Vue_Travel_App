<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import useAdStore from '@/stores/ad';
import useSummaryPlanStore from '@/stores/summaryPlan';
import useActivityStore from '@/stores/activity';
import useArticleStore from '@/stores/article';
import BaseRadio from '@/components/common/BaseRadio.vue';
import PlanCard from '@/components/PlanCard.vue';
import Article from '@/components/Home/Article.vue';
import BaseSection from '@/components/Home/BaseSection.vue';
import TripRanking from '@/components/Home/TripRanking.vue';
import BaseSwiper from '@/components/Home/BaseSwiper.vue';
import Masonry from '@/components/Home/Masonry.vue';

const adStore = useAdStore();
const summaryPlanStore = useSummaryPlanStore();
const activityStore = useActivityStore();
const articleStore = useArticleStore();

const locationOptions = [
  { label: '全部', value: 'all' },
  { label: '東京', value: 'tokyo' },
  { label: '台北', value: 'taipei' },
  { label: '京都', value: 'kyoto' },
  { label: '其他', value: 'other' },
];
const location = ref(locationOptions[0]!.value);

const mockRankingItems = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: `熱門行程 ${i + 1}`,
  image: `https://picsum.photos/seed/${i + 10}/600/800`,
  score: Number((5 - i * 0.1).toFixed(1)),
}));

onMounted(() => {
  adStore.init();
  summaryPlanStore.init();
  activityStore.init();
  articleStore.init();
});

watch(location, summaryPlanStore.fetchPlansByLocation);

</script>

<template>
  <BaseSwiper
    :ads="adStore.ads"
    aspectRatio="19/7"
  />
  <div
    class="
      flex flex-col gap-[80px]
      px-[24px] lg:px-[150px]
      mt-[32px] lg:mt-[64px]
    "
  >
    <BaseSection
      title="熱門景點"
    >
      <TripRanking :items="mockRankingItems" />
    </BaseSection>
    <BaseSection
      title="達人推薦"
    >
      <template #location>
        <BaseRadio
          v-model="location"
          :options="locationOptions"
          class="
            max-w-full
            pb-[8px]
            overflow-x-auto
          "
        />
      </template>
      <div class="flex gap-[20px]">
        <PlanCard
          v-for="plan in summaryPlanStore.plans"
          :key="plan.userId"
          v-model="plan.isFavorite"
          v-bind="plan"
        />
      </div>
    </BaseSection>
    <BaseSection
      title="最近活動"
    >
      <Masonry
        :activities="activityStore.activities"
      />
    </BaseSection>
    <BaseSection
      title="在地指南"
    >
      <div
        class="
          flex flex-row flex-wrap justify-center lg:justify-bwteen gap-[16px]
        "
      >
        <Article
          v-for="article in articleStore.articles"
          :key="article.id"
          v-bind="article"
        />
      </div>
    </BaseSection>
  </div>
</template>
