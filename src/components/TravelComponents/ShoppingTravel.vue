<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { ShoppingTravel } from '@/types/travel';
import type { Schema } from '@/types/schema';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import BaseInputNumber from '@/components/common/BaseInputNumber.vue';
import BaseDynamicList from '@/components/BaseDynamicList.vue';
import BaseUpload from '@/components/common/BaseUpload.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import Form from '@/components/Form.vue';
import BaseTravel from './BaseTravel.vue';

const {
  id,
  time,
  amount,
  name,
  shopList,
  isNested = false,
} = defineProps<ShoppingTravel>();

const schema: Schema<ShoppingTravel>[] = [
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
    key: 'shopList',
    label: '商店清單',
    component: BaseDynamicList,
    props: {
      defaultItem: {
        name: '',
        products: [],
      },
      subSchema: [
        {
          key: 'name',
          label: '店名',
          component: BaseButton,
          props: {
            text: '新增店名',
          },
        },
        {
          key: 'products',
          label: '商品清單',
          component: BaseDynamicList,
          props: {
            defaultItem: {
              name: '',
              img: '',
              amount: 0,
              isBought: false,
            },
            subSchema: [
              {
                key: 'name',
                label: '名稱',
                component: BaseInput,
              },
              {
                key: 'img',
                label: '圖片',
                component: BaseUpload,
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
                key: 'isBought',
                label: '是否購買',
                component: BaseCheckbox,
              },
            ],
          },
        },
      ],
    },
  },
];
const formData = ref<ShoppingTravel>({
  id: 1,
  name: '',
  time: 1,
  amount: 0,
  shopList: [],
});

function init () {
  formData.value.id = id;
  formData.value.time = time ?? 1;
  formData.value.name = name ?? '';
  formData.value.shopList = shopList ?? [];
  formData.value.amount = amount ?? 0;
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
    type="shopping"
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
