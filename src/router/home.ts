import type { RouteRecordRaw } from 'vue-router';

const homeRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    components: {
      default: () => import('@/views/Home.vue'),
      header: () => import('@/components/Layout/Header.vue'),
      footer: () => import('@/components/Layout/Footer.vue'),
    },
  },
];

export default homeRoutes;
