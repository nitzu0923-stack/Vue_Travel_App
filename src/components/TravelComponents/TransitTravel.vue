<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { TransitTravel } from '@/types/travel';
import type { Schema } from '@/types/schema';
import Form from '@/components/Form.vue';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseTravel from '@/components/TravelComponents/BaseTravel.vue';
import BaseInputNumber from '@/components/common/BaseInputNumber.vue';
import BaseButton from '@/components/common/BaseButton.vue';

const {
  id,
  time,
  amount,
  departureLocation,
  destinationLocation,
  isBooked,
  isNested = false,
} = defineProps<TransitTravel>();

const schema: Schema<TransitTravel>[] = [
  {
    key: 'time',
    label: '停留時間',
    component: BaseInputNumber,
    props: {
      unit: 'hr',
      min: 0.5,
      step: 0.5,
    },
  },
  {
    key: 'departureLocation',
    label: '出發地',
    component: BaseButton,
    props: {
      text: '新增出發地',
    },
  },
  {
    key: 'destinationLocation',
    label: '目的地',
    component: BaseButton,
    props: {
      text: '新增目的地',
    },
  },
  {
    key: 'amount',
    label: '金額',
    component: BaseInputNumber,
    props: {
      unit: '元',
    },
  },
  {
    key: 'isBooked',
    label: '是否預約',
    component: BaseCheckbox,
  },
];

const formData = ref<TransitTravel>({
  id: 1,
  time: 1,
  amount: 0,
  departureLocation: '',
  destinationLocation: '',
  isBooked: false,
});

function init () {
  formData.value.id = id;
  formData.value.time = time ?? 1;
  formData.value.departureLocation = departureLocation ?? '';
  formData.value.destinationLocation = destinationLocation ?? '';
  formData.value.amount = amount ?? 0;
  formData.value.isBooked = isBooked ?? false;
}

onMounted(init);

function cancel () {
  console.log('cancel');
}
function remove () {
  console.log('remove');
}
function confirm () {
  console.log('confirm');
}

</script>

<template>
  <BaseTravel
    type="transit"
    :isNested="isNested"
    @cancel="cancel"
    @confirm="confirm"
    @remove="remove"
  >
    <Form
      :schema="schema"
      v-model="formData"
    />
  </BaseTravel>
</template>
