import { createRouter, createWebHistory } from 'vue-router';
import useModal from '@/composable/useModal';
import testRoutes from './testRoutes';
import homeRoutes from './home';
import planRoutes from './plan';
import profileRoutes from './profile';
import loginPageRoutes from './loginPage';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...loginPageRoutes,
    ...homeRoutes,
    ...profileRoutes,
    ...planRoutes,
    ...testRoutes,
  ],
});

router.beforeEach((to, form, next) => {
  const { clearAll } = useModal();

  clearAll();

  next();
});

export default router;
