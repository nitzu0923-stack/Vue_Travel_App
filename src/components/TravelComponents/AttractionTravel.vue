<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { AttractionTravel } from '@/types/travel';
import type { Schema } from '@/types/schema';
import Form from '@/components/Form.vue';
import BaseInputNumber from '@/components/common/BaseInputNumber.vue';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import BaseDynamicList from '@/components/BaseDynamicList.vue';
import BaseTravel from './BaseTravel.vue';

const {
  id,
  time,
  name,
  amount,
  isBooked,
  detailList,
  isNested = false,
} = defineProps<AttractionTravel>();

const schema: Schema<AttractionTravel>[] = [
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
    label: '名稱',
    component: BaseButton,
    props: {
      text: '新增名稱',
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
  {
    key: 'detailList',
    label: '景點備註',
    component: BaseDynamicList,
    props: {
      defaultItem: {
        name: '',
        content: '',
      },
      subSchema: [
        {
          key: 'name',
          label: '名稱',
          component: BaseInput,
        },
        {
          key: 'content',
          label: '內容',
          component: BaseInput,
        },
      ],
    },
  },
];
const formData = ref<AttractionTravel>({
  id: 1,
  time: 1,
  name: '',
  amount: 0,
  isBooked: false,
  detailList: [],
});

function init () {
  formData.value.id = id;
  formData.value.time = time ?? 1;
  formData.value.name = name ?? '';
  formData.value.amount = amount ?? 0;
  formData.value.isBooked = isBooked ?? false;
  formData.value.detailList = detailList ?? [];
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
    type="attraction"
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
