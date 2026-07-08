<script setup lang="ts">
import {
  computed, markRaw, onMounted, ref,
  watch,
} from 'vue';
import QrcodeVue from 'qrcode.vue';
import Form from '@/components/Form.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import BaseDateRange from '@/components/common/BaseDateRange.vue';
import BaseTabs from '@/components/common/BaseTabs.vue';
import BaseTabPane from '@/components/common/BaseTabPane.vue';
import BaseAvatar from '@/components/common/BaseAvatar.vue';
import BaseSelect from '@/components/common/BaseSelect.vue';
import UploadBanner from '@/components/UploadBanner.vue';
import LocationSelect from '@/components/Plan/LocationSelect.vue';
import useModal from '@/composable/useModal';
import type { SchemaItem } from '@/types/schema';
import defaultLocationOptions from '@/helpers/defaultLocationOptions';
import defaultImage from '@/assets/Banner/plan_preview.png';

const {
  title,
  img,
  dateRange,
  locations,
  members,
  type = 'create',
  src,
  userId,
  userName,
  avatar,
  isExpired,
} = defineProps<{
  title?: string;
  img?: string;
  dateRange?: { startDate: string; endDate: string; };
  locations?: string[];
  members?: {
    userName: string;
    avatar: string;
    userId: string;
    role: 'editor' | 'viewer' | 'owner' | 'helper';
  }[];
  type?: 'create' | 'edit';
  isExpired?: boolean;
  src?: string;
  userId: string;
  userName: string;
  avatar: string;
  // TODO 之後看要改成email還是專屬ID，ex: @abc123(不可與userId相同)
  onInvited: (userName: string, role: 'editor' | 'viewer' | 'helper') => void,
}>();

interface PlanForm {
  cover: File | null;
  title: string;
  dateRange: { startDate: string; endDate: string; };
  locations: string[];
  members: {
    userName: string;
    avatar: string;
    userId: string;
    role: 'editor' | 'viewer' | 'owner' | 'helper';
  }[];
}

const formData = ref<PlanForm>({
  cover: null,
  title: '',
  dateRange: {
    startDate: '',
    endDate: '',
  },
  locations: [],
  members: [],
});
const modelValue = defineModel<PlanForm>();
const previewImg = computed(() => img ?? defaultImage);
const activeTab = ref<'info' | 'member'>('info');
const memberRoleOptions = [
  {
    value: 'owner',
    label: '擁有者',
    disabled: true,
  },
  {
    value: 'editor',
    label: '編輯者',
  },
  {
    value: 'viewer',
    label: '查看者',
  },
  {
    value: 'helper',
    label: '協助者',
  },
];
const qrcodeSrc = ref('');
const newMemberInput = ref('');
const newMemberRole = ref<'editor' | 'viewer' | 'helper'>('editor');

const disabled = computed(() => {
  const currentMember = formData.value.members.find((member) => member.userId === userId);

  return (
    isExpired || (
      type === 'edit'
      && (currentMember?.role === 'viewer' || currentMember?.role === 'helper')
    )
  );
});

const { open } = useModal();

const removeLocation = (index: number) => {
  if (disabled.value) { return; }

  formData.value.locations.splice(index, 1);
};

const schema: SchemaItem<PlanForm>[] = [
  {
    key: 'title',
    label: '行程名稱',
    component: BaseInput,
  },
  {
    key: 'dateRange',
    label: '行程日期',
    component: BaseDateRange,
  },
  {
    key: 'locations',
    label: '行程地點',
    component: BaseButton,
    props: {
      text: '行程地點',
    },
    events: {
      click: async () => {
        const result = await open(
          markRaw(LocationSelect),
          { locations: formData.value.locations },
          { title: '行程地點' },
        );

        if (result.type === 'close') { return; }

        formData.value.locations = result.data;
      },
    },
  },
];

const selectedLocationOptiond = computed(() => {
  if (locations === undefined) {
    return [];
  }

  return defaultLocationOptions.filter((option) => formData.value.locations.includes(option.value));
});

onMounted(() => {
  formData.value.dateRange = dateRange ?? { startDate: '', endDate: '' };
  formData.value.locations = (locations === undefined
    ? []
    : [...defaultLocationOptions.reduce((acc, option) => {
      if (locations.includes(option.value)) {
        acc.push(option.value);
      }

      return acc;
    }, [] as string[])]
  );
  formData.value.title = title ?? '';
  formData.value.members = members ?? [];
  qrcodeSrc.value = src ?? '';
});

// 因無法觸發defineModel使用的customRef的setter，導致上面computed等無法變更，故改用宣告別的變數後監聽並整個付值的方式
watch(() => formData.value, (v) => {
  modelValue.value = v;
}, { deep: true });

</script>

<template>
  <BaseTabs
    v-if="activeTab"
    v-model="activeTab"
  >
    <BaseTabPane
      label="基本資訊"
      value="info"
    >
      <div class="p-[8px]">
        <div
          class="
            flex flex-col gap-[8px]
            mb-[24px]
          "
        >
          <div>封面照片</div>
          <UploadBanner
            v-model="formData.cover"
            :disabled="disabled"
            :previewImg="previewImg"
          />
        </div>
        <Form
          v-model="formData"
          :schema="schema"
          :disabled="disabled"
        />
        <div
          class="
            flex flex-row gap-[8px]
            mt-[24px]
            select-none
            overflow-x-auto whitespace-nowrap
          "
        >
          <div
            v-for="({ label, value }, index) in selectedLocationOptiond"
            :key="value"
            class="
              flex flex-row items-center gap-[8px]
              px-[8px] py-[4px]
              text-attraction
              border-[1px] border-attraction
              rounded-full
            "
          >
            {{ label }}
            <span
              :class="disabled ? 'cursor-not-allowed' : 'cursor-pointer'"
              @click="removeLocation(index)"
            >
              ✕
            </span>
          </div>
        </div>
      </div>
    </BaseTabPane>
    <BaseTabPane
      label="成員"
      value="member"
    >
      <div class="p-[8px]">
        <div class="flex flex-row justify-center"
        >
          <QrcodeVue
            v-if="!disabled && type === 'edit'"
            :value="qrcodeSrc"
            :size="200"
            renderAs="svg"
            class="mb-[8px]"
          />
        </div>
        <div
          class="
            flex flex-row items-center gap-[16px]
            mb-[8px]
          "
        >
          <BaseInput
            v-model="newMemberInput"
            :disabled="disabled"
            placeholder="輸入成員名稱"
          />
          <BaseSelect
            v-model="newMemberRole"
            :disabled="disabled"
            :options="memberRoleOptions"
            class="
              w-[150px]!
              p-[8px]
              border-1 border-transit/50
              rounded-[16px]
            "
          />
        </div>
        <div
          class="
            flex flex-row justify-end
            mb-[8px]
          "
        >
          <BaseButton
            :disabled="disabled"
            @click="onInvited(newMemberInput, newMemberRole)"
          >
            邀請成員
          </BaseButton>
        </div>
        <div
          v-for="member in members"
          :key="member.userId"
          class="
            flex flex-row items-center gap-[8px]
            space-y-[16px]
            mb-[8px]
          "
        >
          <div
            class="
              flex flex-row items-center gap-[8px]
            "
          >
            <BaseAvatar
              :image="member.avatar"
              class="w-[40px] h-[40px]"
            />
            <div
              class="
                w-[100px]
                text-[18px] font-bold
              "
            >
              {{ member.userName }}
            </div>
          </div>
          <BaseSelect
            v-model="member.role"
            :options="memberRoleOptions"
            :disabled="member.role === 'owner' || disabled"
            class="
              flex-1
              p-[8px]
              border-1 border-transit/50
              rounded-[16px]
            "
          />
        </div>
      </div>
    </BaseTabPane>
  </BaseTabs>
</template>
