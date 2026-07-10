import type { RouteRecordRaw } from 'vue-router';

const loginPageRoutes: RouteRecordRaw[] = [
  {
    path: '/loginPage',
    name: 'loginPage',
    components: {
      default: () => import('@/views/LoginPage.vue'),
      footer: () => import('@/components/Layout/Footer.vue'),
    },
  },
];

export default loginPageRoutes;
