<script setup lang="ts">
import travels from '@/helpers/travel';
import type { TravelType } from '@/types/travel';
import transitIcon from '@/assets/icons/transit.png';
import attractionIcon from '@/assets/icons/attraction.png';
import stayIcon from '@/assets/icons/stay.png';
import activityIcon from '@/assets/icons/activity.png';
import backupIcon from '@/assets/icons/backup.png';
import diningIcon from '@/assets/icons/dining.png';
import shoppingIcon from '@/assets/icons/shopping.png';
import { computed } from 'vue';

const {
  name,
  type,
  startTime,
  stayTime,
  location,
} = defineProps<{
  name: string;
  type: `${TravelType[keyof TravelType]}`
  startTime: string;
  endTime: string;
  stayTime: string;
  location: string;
}>();
const emit = defineEmits<{
  edit: [];
}>();

const iconMap = {
  transit: transitIcon,
  attraction: attractionIcon,
  stay: stayIcon,
  activity: activityIcon,
  backup: backupIcon,
  dining: diningIcon,
  shopping: shoppingIcon,
};

const iconSrc = computed(() => iconMap[type]);
</script>

<template>
  <div
    class="
      flex flex-col
      w-[250px]
      text-[14px]
    "
    :class="{
      'text-transit': type === 'transit',
      'text-attraction': type === 'attraction',
      'text-stay': type === 'stay',
      'text-activity': type === 'activity',
      'text-backup': type === 'backup',
      'text-dining': type === 'dining',
      'text-shopping': type === 'shopping',
    }"
  >
    <div>
      {{ `${startTime}，停留${stayTime}小時` }}
    </div>
    <div
      class="
        flex flex-row gap-[10px]
        w-full h-[110px]
      "
    >
      <div
        class="w-[2px] h-full"
        :class="{
          'bg-transit': type === 'transit',
          'bg-attraction': type === 'attraction',
          'bg-stay': type === 'stay',
          'bg-activity': type === 'activity',
          'bg-backup': type === 'backup',
          'bg-dining': type === 'dining',
          'bg-shopping': type === 'shopping',
        }"
      />
      <div
        class="
          flex flex-row items-center gap-[8px]
          w-full h-[100px]
          p-[8px]
          border-2
          rounded-[8px]
          shadow-xl
        "
        :class="{
          'border-transit': type === 'transit',
          'border-attraction': type === 'attraction',
          'border-stay': type === 'stay',
          'border-activity': type === 'activity',
          'border-backup': type === 'backup',
          'border-dining': type === 'dining',
          'border-shopping': type === 'shopping',
        }"
      >
        <img
          :src="iconSrc"
          alt=""
          class="w-[20px] h-[20px]"
        />
        <div
          class="
            relative
            flex flex-col gap-[8px]
            w-full
          "
        >
          <div class="flex flex-col gap-[4px]">
            <div>{{ travels.find((item) => item.type === type)!.label }}</div>
            <div class="text-[18px] text-black font-bold">{{ name }}</div>
          </div>
          <div>{{ `地點: ${location}` }}</div>
          <div
            class="
              absolute bottom-0 right-0
              w-[20px] h-[20px]
              cursor-pointer
            "
            @click="emit('edit')"
          >
            ✎
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
