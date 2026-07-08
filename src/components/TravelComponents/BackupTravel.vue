<script setup lang="ts">
import { onMounted, ref } from 'vue';
import travels from '@/helpers/travel';
import type { BackupTravel, BaseTravel as BaseTravelType, TravelType } from '@/types/travel';
import FormItem from '@/components/FormItem.vue';
import BaseTravel from './BaseTravel.vue';
import ActivityTravel from './ActivityTravel.vue';
import AttractionTravel from './AttractionTravel.vue';
import DiningTravel from './DiningTravel.vue';
import ShoppingTravel from './ShoppingTravel.vue';
import StayTravel from './StayTravel.vue';
import TransitTravel from './TransitTravel.vue';

const props = withDefaults(defineProps<BackupTravel>(), {
  travelType: 'transit',
  draft: undefined,
});

const travelOptions = travels.filter((travel) => travel.type !== 'backup').map(({ label, type }) => ({
  label,
  value: type as Exclude<TravelType[keyof TravelType], 'backup'>,
}));

const formData = ref<BackupTravel>({
  id: 1,
  draft: undefined,
  travelType: travelOptions[0]!.value,
});

async function cancel () {
  console.log('cancel');
}

function setDraftData () {
  const base = {
    id: formData.value.id,
    time: 1,
    isNested: true,
  } as BaseTravelType;

  switch (formData.value.travelType) {
    case 'activity':
      formData.value.draft = {
        ...base,
        name: '',
        location: '',
        amount: 0,
        isBooked: false,
      };
      break;
    case 'attraction':
      formData.value.draft = {
        ...base,
        name: '123',
        amount: 200,
        isBooked: false,
        detailList: [],
      };
      break;
    case 'dining':
      formData.value.draft = {
        ...base,
        restaurantName: '',
        tel: '',
        amount: 0,
        isBooked: false,
      };
      break;
    case 'shopping':
      formData.value.draft = {
        ...base,
        name: '',
        amount: 0,
        shopList: [],
      };
      break;
    case 'stay':
      formData.value.draft = {
        ...base,
        name: '',
        amount: 0,
        isBooked: false,
        checkInTime: '',
        checkOutTime: '',
      };
      break;
    default:
      formData.value.draft = {
        ...base,
        departureLocation: '',
        destinationLocation: '',
        amount: 0,
        isBooked: false,
      };
      break;
  }
}

function init () {
  formData.value.id = props.id;

  formData.value.travelType = props.travelType;
  setDraftData();
}

onMounted(init);

</script>

<template>
  <BaseTravel
    type="backup"
    @cancel="cancel"
  >
    <!-- <FormItem
      v-model1="formData.travelType"
      type="select"
      label="綁定主行程"
      :options="travelOptions"
    /> -->
    <FormItem
      v-model="formData.travelType"
      type="select"
      label="行程類別"
      :options="travelOptions"
      @update:modelValue="setDraftData"
    />
    <template
      v-if="formData.draft"
    >
      <ActivityTravel
        v-if="formData.travelType === 'activity'"
        v-bind="formData.draft"
      />
      <AttractionTravel
        v-else-if="formData.travelType === 'attraction'"
        v-bind="formData.draft"
      />
      <DiningTravel
        v-else-if="formData.travelType === 'dining'"
        v-bind="formData.draft"
      />
      <ShoppingTravel
        v-else-if="formData.travelType === 'shopping'"
        v-bind="formData.draft"
      />
      <StayTravel
        v-else-if="formData.travelType === 'stay'"
        v-bind="formData.draft"
      />
      <TransitTravel
        v-else-if="formData.travelType === 'transit'"
        v-bind="formData.draft"
      />
    </template>
  </BaseTravel>

</template>
