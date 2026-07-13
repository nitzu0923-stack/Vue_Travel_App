<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  markRaw,
  type Component,
  watch,
} from 'vue';
import { useRoute } from 'vue-router';
import {
  VueDraggable,
} from 'vue-draggable-plus';
import useDetailPlanStore from '@/stores/detailPlan';
import type { TravelType } from '@/types/travel';
import BaseTabs from '@/components/common/BaseTabs.vue';
import BaseTabPane from '@/components/common/BaseTabPane.vue';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseButton from '@/components/common/BaseButton.vue';
// import BaseInput from '@/components/common/BaseInput.vue';
import TravelSummary from '@/components/TravelComponents/TravelSummary.vue';
import showMessage from '@/composable/showMessage';
import TransitTravel from '@/components/TravelComponents/TransitTravel.vue';
import AttractionTravel from '@/components/TravelComponents/AttractionTravel.vue';
import StayTravel from '@/components/TravelComponents/StayTravel.vue';
import ActivityTravel from '@/components/TravelComponents/ActivityTravel.vue';
import DiningTravel from '@/components/TravelComponents/DiningTravel.vue';
import ShoppingTravel from '@/components/TravelComponents/ShoppingTravel.vue';
import BackupTravel from '@/components/TravelComponents/BackupTravel.vue';
import PlanForm from '@/components/Plan/PlanForm.vue';
import useProfileStore from '@/stores/profile';
import useModal from '@/composable/useModal';
import { toggleWishingWellVisible } from '@/composable/toggleWishingWell';
import SwitchDays from './SwitchDays.vue';
import MinusDays from './MinusDays.vue';

const route = useRoute();
const profileStore = useProfileStore();
const detailPlanStore = useDetailPlanStore();
const { open } = useModal();
const activeTab = ref('');
const daysOptions = computed(() => detailPlanStore.planDetail!.days.map((day) => ({
  value: day.dayNumber,
  label: `第${day.dayNumber}天`,
})));

const onEnd = async (dailyId: string) => {
  const currentDay = detailPlanStore.planDetail!.days.find(
    (day) => day.dailyId === dailyId,
  );
  const travelIds = currentDay!.travels.map((travel) => travel.travelId);
  const currentDraftDay = detailPlanStore.draftPlanDetail!.days.find(
    (day) => day.dailyId === dailyId,
  );
  const currentDraftTravelIds = currentDraftDay!.travels.map((travel) => travel.travelId);

  if (currentDraftTravelIds.every((id, index) => id === travelIds[index])) {
    return;
  }

  const result = await detailPlanStore.switchPlanDetail({
    dailyId,
    travelIds,
  });

  if (!result) {
    showMessage({
      text: '變更失敗，請重新嘗試',
      type: 'error',
    });

    return;
  }

  showMessage({
    text: '變更成功',
    type: 'success',
  });
};

function openTravelDetailModal (type: `${TravelType[keyof TravelType]}`) {
  let component: Component;

  switch (type) {
    case 'transit':
      component = TransitTravel;
      break;
    case 'attraction':
      component = AttractionTravel;
      break;
    case 'stay':
      component = StayTravel;
      break;
    case 'activity':
      component = ActivityTravel;
      break;
    case 'dining':
      component = DiningTravel;
      break;
    case 'shopping':
      component = ShoppingTravel;
      break;
    default:
      component = BackupTravel;
      break;
  }

  open(
    markRaw(component),

  );
}

async function addTravelDays () {
  await detailPlanStore.addTravelDays();

  showMessage({
    text: '新增成功',
    type: 'success',
  });
}

const moreSettingPanelVisible = ref(false);

function toggleMoreSettingPanelVisible (force?: boolean) {
  moreSettingPanelVisible.value = force ?? !moreSettingPanelVisible.value;
}

async function openPlanModal () {
  const result = await open(
    markRaw(PlanForm),
    {
      title: detailPlanStore.planDetail!.title,
      img: detailPlanStore.planDetail!.coverImage,
      dateRange: {
        startDate: detailPlanStore.planDetail!.startDate,
        endDate: detailPlanStore.planDetail!.endDate,
      },
      locations: detailPlanStore.planDetail!.locations,
      members: detailPlanStore.planDetail!.members,
      isExpired: detailPlanStore.isExpired,
      type: 'edit',
      src: detailPlanStore.planDetail!.qrcode,
      userId: profileStore.my.userId,
      userName: profileStore.my.name,
      avatar: profileStore.my.avatar,
      onInvited: (userName: string, role: 'editor' | 'viewer' | 'helper') => {
        detailPlanStore.invite(userName, role);
      },
    },
    { size: 'md', title: '編輯行程' },
  );

  console.log(result);
}

async function openSwitchDaysModal () {
  const result = await open(
    markRaw(SwitchDays),
    {
      daysOptions: daysOptions.value,
    },
    {
      size: 'sm',
      title: '轉換天數',
    },
  );

  if (result.type === 'close') {
    return;
  }

  if (result.data[0] === '' || result.data[1] === '') {
    showMessage({
      text: '轉換失敗，請確認天數是否正確',
      type: 'error',
    });

    return;
  }

  const responseResult = await detailPlanStore.switchPlanDays(result.data);

  if (responseResult) {
    showMessage({
      text: '轉換成功',
      type: 'success',
    });

    return;
  }

  showMessage({
    text: '轉換失敗，請重新嘗試',
    type: 'error',
  });
}

async function openMinusDaysModal () {
  const result = await open(
    markRaw(MinusDays),
    {
      daysoptions: daysOptions.value,
    },
    {
      size: 'sm',
      title: '減少天數',
    },
  );

  if (result.type === 'close') {
    return;
  }

  if (result.data.length === 0) {
    showMessage({
      text: '減少失敗，請確認天數是否正確',
      type: 'error',
    });

    return;
  }

  if (result.data.length === daysOptions.value.length) {
    showMessage({
      text: '減少失敗，天數不可全部清除',
      type: 'error',
    });

    return;
  }

  await detailPlanStore.minusTravelDays(result.data);

  showMessage({
    text: '減少成功',
    type: 'success',
  });
}

onMounted(async () => {
  const { id } = route.params;

  await detailPlanStore.getPlanDetail(id as string);

  activeTab.value = detailPlanStore.planDetail!.days[0]!.dayNumber;
});

</script>

<template>
  <template v-if="detailPlanStore.planDetail">
    <div
      class="
        relative
        flex flex-row justify-end gap-[8px]
        w-full
      "
    >
      <BaseButton
        :disabled="detailPlanStore.isExpired"
        @click="toggleWishingWellVisible(true)"
      >
        開啟許願池
      </BaseButton>
      <BaseButton
        :disabled="detailPlanStore.isExpired"
        @click="toggleMoreSettingPanelVisible()"
      >
        更多設定
      </BaseButton>
      <div
        v-if="moreSettingPanelVisible"
        class="
          absolute right-0 top-[40px]
          flex flex-col gap-[8px]
          bg-white
          border-1 border-transit/50
          rounded-[16px]
          p-[8px]
          z-modal
        "
      >
        <BaseButton
          :disabled="detailPlanStore.isExpired"
          @click="openPlanModal"
        >
          編輯行程
        </BaseButton>
        <BaseButton
          :disabled="detailPlanStore.isExpired"
          @click="addTravelDays"
        >
          增加天數
        </BaseButton>
        <BaseButton
          :disabled="detailPlanStore.isExpired"
          @click="openMinusDaysModal"
        >
          減少天數
        </BaseButton>
        <BaseButton
          :disabled="detailPlanStore.isExpired"
          @click="openSwitchDaysModal"
        >
          交換天數
        </BaseButton>
      </div>
    </div>
    <BaseTabs
      v-model="activeTab"
    >
      <BaseTabPane
        label="事前準備"
        value="0"
      >
        <div
          class="
            flex flex-col gap-[8px]
            py-[32px]
          "
        >
          <!-- TODO未來增加 -->
          <!-- <BaseInput
            v-model="customPreparation"
            :disabled="detailPlanStore.isExpired"
            placeholder="請輸入自定義事前準備項目"
          />
          <BaseButton
            variant="primary"
            :disabled="detailPlanStore.isExpired"
          >
            新增自定義提示
          </BaseButton> -->
          <BaseCheckbox
            v-model="detailPlanStore.planDetail.preparation.hasFlightTicket"
            text="機票預訂"
            :disabled="detailPlanStore.isExpired"
          />
          <BaseCheckbox
            v-model="detailPlanStore.planDetail.preparation.hasHotel"
            text="住宿預定"
            :disabled="detailPlanStore.isExpired"
          />
          <BaseCheckbox
            v-model="detailPlanStore.planDetail.preparation.hasVisitWebJapan"
            text="全員Visit Web Japan登入"
            :disabled="detailPlanStore.isExpired"
          />
          <BaseCheckbox
            v-model="detailPlanStore.planDetail.preparation.hasPassport"
            text="全員護照期效大於半年"
            :disabled="detailPlanStore.isExpired"
          />
          <BaseCheckbox
            v-model="detailPlanStore.planDetail.preparation.hasCash"
            text="換外匯"
            :disabled="detailPlanStore.isExpired"
          />
          <BaseCheckbox
            v-model="detailPlanStore.planDetail.preparation.hasInternet"
            text="網路/esim"
            :disabled="detailPlanStore.isExpired"
          />
          <BaseCheckbox
            v-model="detailPlanStore.planDetail.preparation.hasInsurance"
            text="旅平險/不便險"
            :disabled="detailPlanStore.isExpired"
          />
        </div>
      </BaseTabPane>
      <BaseTabPane
        v-for="day in detailPlanStore.planDetail!.days"
        :key="day.dayNumber"
        :label="`第${day.dayNumber}天`"
        :value="day.dayNumber"
      >
        <VueDraggable
          v-if="day.travels.length > 0"
          v-model="day.travels"
          :animation="150"
          ghostClass="ghost"
          class="
            flex flex-col items-center
            py-[32px]
            h-[calc(100%-16px-72px-16px-32px-46px)]
            overflow-y-auto
          "
          :disabled="detailPlanStore.isExpired"
          @end="onEnd(day.dailyId)"
        >
          <TravelSummary
            v-for="(travel, index) in day.travels"
            :key="index"
            v-bind="travel"
            :stay-time="'1'"
            class="
              select-none
            "
            :class="detailPlanStore.isExpired ? 'cursor-not-allowed' : 'cursor-pointer'"
            @edit="openTravelDetailModal(travel.type)"
          />
        </VueDraggable>
        <div
          v-else
          class="
            flex flex-col justify-center items-center
            w-full h-full
          "
        >
          <img
            src="../../assets/NoScheduleBackground.png"
            alt=""
            class="
              w-[205px] h-[145px]
              object-contain
            "
          />
          請新增行程項目。
        </div>
      </BaseTabPane>
    </BaseTabs>
  </template>
</template>
