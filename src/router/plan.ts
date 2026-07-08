import type { RouteRecordRaw } from 'vue-router';

const homeRoutes: RouteRecordRaw[] = [
  {
    path: '/plan',
    name: 'plan',
    components: {
      default: () => import('@/views/Plan.vue'),
    },
    children: [
      {
        path: '',
        name: 'planSummaryList',
        component: () => import('@/components/Plan/PlanSummaryList.vue'),
      },
      {
        path: ':id',
        name: 'planDetailList',
        component: () => import('@/components/Plan/PlanDetailList.vue'),
      },
    ],
  },
];

export default homeRoutes;
