<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { ActivityTravel } from '@/types/travel';
import Form from '@/components/Form.vue';
import type { Schema } from '@/types/schema';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import BaseInputNumber from '@/components/common/BaseInputNumber.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import BaseTravel from './BaseTravel.vue';

const {
  id,
  time,
  name,
  location,
  amount,
  isBooked,
  isNested = false,
} = defineProps<ActivityTravel>();

const schema: Schema<ActivityTravel>[] = [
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
    label: '活動名稱',
    component: BaseButton,
    props: {
      text: '新增活動名稱',
    },
  },
  {
    key: 'location',
    label: '地點',
    component: BaseInput,
    props: {
      placeholder: '請輸入地點',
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
const formData = ref<ActivityTravel>({
  id: 0,
  time: 1,
  name: '',
  location: '',
  amount: 0,
  isBooked: false,
});

function init () {
  formData.value.id = id;
  formData.value.time = time ?? 1;
  formData.value.name = name ?? '';
  formData.value.location = location ?? '';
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
    type="activity"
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
