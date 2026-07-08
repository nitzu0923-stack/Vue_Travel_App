import type { RouteRecordRaw } from 'vue-router';

const modules = import.meta.glob('../testComponents/*.vue');

const testRoutes: RouteRecordRaw[] = Object.entries(modules)
  .filter(([path]) => !path.endsWith('Test.vue'))
  .map(([path, component]) => {
    const name = path.split('/').pop()!;

    return {
      path: `${name?.toLowerCase()}`,
      name,
      component,
    };
  });

export default [
  {
    path: '/test',
    name: 'test',
    component: () => import('../testComponents/Test.vue'),
    children: testRoutes,
  },
] as RouteRecordRaw[];
