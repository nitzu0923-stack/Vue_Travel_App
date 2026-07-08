<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { StayTravel } from '@/types/travel';
import type { Schema } from '@/types/schema';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseInputNumber from '@/components/common/BaseInputNumber.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import Form from '@/components/Form.vue';
import BaseTravel from './BaseTravel.vue';

const {
  id,
  time,
  name,
  amount,
  isBooked,
  checkInTime,
  checkOutTime,
  isNested = false,
} = defineProps<StayTravel>();

const schema: Schema<StayTravel>[] = [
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
    key: 'name',
    label: '住宿名稱',
    component: BaseInput,
    props: {
      disabled: true,
    },
  },
  {
    key: 'checkInTime',
    label: '入住時間',
    component: BaseInput,
  },
  {
    key: 'checkOutTime',
    label: '退房時間',
    component: BaseInput,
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

const formData = ref<StayTravel>({
  id: 1,
  time: 1,
  name: '',
  amount: 0,
  isBooked: false,
  checkInTime: '',
  checkOutTime: '',
});

function init () {
  formData.value.id = id;
  formData.value.time = time ?? 1;
  formData.value.name = name ?? '';
  formData.value.amount = amount ?? 0;
  formData.value.isBooked = isBooked ?? false;
  formData.value.checkInTime = checkInTime ?? '';
  formData.value.checkOutTime = checkOutTime ?? '';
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
    type="stay"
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
