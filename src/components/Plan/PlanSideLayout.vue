<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import BaseButton from '@/components/common/BaseButton.vue';
import useDetailPlanStore from '@/stores/detailPlan';

const detailPlanStore = useDetailPlanStore();

const { visible } = defineProps<{
  visible: boolean;
}>();
const emit = defineEmits<{
  toggle: [value?: boolean];
}>();

const router = useRouter();
const route = useRoute();
const isDetailPage = computed(() => !!route.params.id);
const title = computed(() => (isDetailPage.value ? detailPlanStore.planDetail?.title : '我的行程'));

function goPrevPage () {
  router.back();
}

</script>

<template>
  <div
    class="
      absolute right-0 top-0
      w-[400px] h-screen
      bg-white
      border-l border-transit/20
      transition-transform duration-300 ease-in-out
    "
    :class="visible ? 'translate-x-0' : 'translate-x-full'"
  >
    <BaseButton
      v-if="!visible"
      class="
        absolute left-[-16px] top-[16px] -translate-x-full
        p-[8px]
        w-[40px] h-[40px]
        border border-r-0 border-transit/50
        shadow-2xl
        rounded-full
      "
      @click="emit('toggle', true)"
    >
      <span>←</span>
    </BaseButton>

    <div
      class="
        h-full
        p-[16px]
        overflow-hidden
      "
    >
      <div
        class="
          flex flex-row justify-between items-center
          mb-[16px]
          px-[4px]
          text-[24px] font-bold text-black
        "
      >
        <div class="flex flex-row gap-[8px]">
          <span
            v-if="isDetailPage"
            class="cursor-pointer"
            @click="goPrevPage"
          >
            &lt;
          </span>
          <div>{{ title }}</div>
        </div>
        <div
          class="cursor-pointer"
          @click="emit('toggle', false)"
        >
          ✕
        </div>
      </div>

      <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view>
    </div>
  </div>
</template>
