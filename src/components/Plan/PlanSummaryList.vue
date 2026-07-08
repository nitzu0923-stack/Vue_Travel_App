<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseTabs from '@/components/common/BaseTabs.vue';
import BaseTabPane from '@/components/common/BaseTabPane.vue';
import PlanCard from '@/components/PlanCard.vue';
import useProfileStore from '@/stores/profile';

const router = useRouter();
const profileStore = useProfileStore();
const activeTab = ref<'upcomingAndUnderway' | 'past'>('upcomingAndUnderway');
const options = [
  {
    label: '即將來臨/進行中',
    value: 'upcomingAndUnderway',
  },
  {
    label: '已結束',
    value: 'past',
  },
];
const tabPanes = computed(() => options.map(({ value, label }) => {
  let dataList;

  if (value === 'upcomingAndUnderway') {
    dataList = profileStore.upcomingAndUnderwayPlans;
  } else {
    dataList = profileStore.pastPlans;
  }

  return {
    value,
    label,
    dataList,
  };
}));

function goDetail (planId: string) {
  router.push(`/plan/${planId}`);
}

</script>

<template>
  <BaseTabs
    v-model="activeTab"
  >
    <BaseTabPane
      v-for="({ dataList, label, value }) in tabPanes"
      :key="value"
      :label="label"
      :value="value"
    >
      <div
        class="flex flex-col gap-[32px]"
      >
        <PlanCard
          v-for="(item) in dataList"
          :key="item.userId"
          mode="summary"
          v-bind="item"
          class="w-full"
          @goDetail="goDetail"
        />
      </div>
    </BaseTabPane>
  </BaseTabs>
</template>
