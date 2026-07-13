<script setup lang="ts">
import { ref } from 'vue';
import type { SchemaItem } from '@/types/schema';
import Form from '@/components/Form.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import BaseTabs from '@/components/common/BaseTabs.vue';
import BaseTabPane from '@/components/common/BaseTabPane.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import background from '@/assets/loginBackground/background.png';

const activeTab = ref<'login' | 'register'>('login');

type LoginForm = {
  account: string;
  password: string;
};

const loginFormData = ref<LoginForm>({
  account: '',
  password: '',
});
const loginSchema: SchemaItem<LoginForm>[] = [
  {
    key: 'account',
    component: BaseInput,
    props: {
      placeholder: '請輸入帳號',
    },
  },
  {
    key: 'password',
    component: BaseInput,
    props: {
      type: 'password',
      placeholder: '請輸入密碼',
    },
  },
];

type RegisterForm = {
  account: string;
  password: string;
  confirmPassword: string;
  email: string;
  verificationCode: string;
};

const registerFormData = ref<RegisterForm>({
  account: '',
  password: '',
  confirmPassword: '',
  email: '',
  verificationCode: '',
});
const registerSchema: SchemaItem<RegisterForm>[] = [
  {
    key: 'account',
    component: BaseInput,
    props: {
      placeholder: '請輸入帳號',
    },
  },
  {
    key: 'password',
    component: BaseInput,
    props: {
      type: 'password',
      placeholder: '請輸入密碼',
    },
  },
  {
    key: 'confirmPassword',
    component: BaseInput,
    props: {
      type: 'password',
      placeholder: '請再次輸入密碼',
    },
  },
  {
    key: 'email',
    component: BaseInput,
    props: {
      placeholder: '請輸入電子郵件',
    },
  },
  {
    key: 'verificationCode',
    component: BaseInput,
    props: {
      placeholder: '請輸入驗證碼',
    },
  },
];

function sendVerificationCode () {

}

</script>

<template>
  <div
    class="
      flex flex-row justify-center
      w-full h-screen
    "
  >
    <img
      :src="background"
      alt=""
      class="
        absolute
        w-full h-full
        object-cover object-center
      "
    />
    <div
      class="
        relative
        flex flex-col gap-[16px]
        w-full max-w-[600px] h-[550px]
        p-[32px]
        mt-[100px]
        bg-white/70
        rounded-[16px]
      "
    >
      <h1
        class="text-[36px] text-center font-bold text-attraction"
      >
        TravelApp
      </h1>
      <div class="text-center">
        探索世界，分享你的精彩旅程。
      </div>
      <BaseTabs
        v-model="activeTab"
        :align="'center'"
      >
        <BaseTabPane
          label="登入"
          value="login"
        >
          <Form
            v-model="loginFormData"
            :schema="loginSchema"
          />
        </BaseTabPane>
        <BaseTabPane
          label="註冊"
          value="register"
        >
          <Form
            v-model="registerFormData"
            :schema="registerSchema"
          >
            <template #email="value">
              <div
                class="
                  flex flex-row justify-end
                  w-full
                  mt-[8px]
                "
              >
                <BaseButton
                  @click="sendVerificationCode"
                >
                  發送驗證碼
                </BaseButton>
              </div>
            </template>
          </Form>
        </BaseTabPane>
      </BaseTabs>
    </div>
  </div>
</template>
