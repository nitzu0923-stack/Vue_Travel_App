<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import type { DiningTravel } from '@/types/travel';
import type { Schema } from '@/types/schema';
import BaseTravel from '@/components/TravelComponents/BaseTravel.vue';
import BaseInputNumber from '@/components/common/BaseInputNumber.vue';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import Form from '@/components/Form.vue';

const {
  id,
  time,
  restaurantName,
  tel,
  amount,
  isBooked,
  isNested = false,
} = defineProps<DiningTravel>();

const schema: Schema<DiningTravel>[] = [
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
    key: 'restaurantName',
    label: '餐廳名稱',
    component: BaseButton,
    props: {
      text: '新增餐廳名稱',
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

const formData = ref<DiningTravel>({
  id: 1,
  time: 1,
  amount: 0,
  restaurantName: '',
  tel: '',
  isBooked: false,
});

function init () {
  formData.value.id = id;
  formData.value.time = time ?? 1;
  formData.value.restaurantName = restaurantName ?? '';
  formData.value.tel = tel ?? '';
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

watch(formData, (value) => {
  console.log(value);
}, { deep: true });

</script>

<template>
  <BaseTravel
    type="dining"
    :isNested="isNested"
    @cancel="cancel"
    @confirm="confirm"
    @remove="remove"
  >
    <Form
      v-model="formData"
      :schema="schema"
    />
  </BaseTravel>
</template>
