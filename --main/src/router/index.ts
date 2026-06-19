import { createRouter, createWebHistory } from 'vue-router';
import { routes } from './routes';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

/**前置路由守卫 */
router.beforeEach(async (to, from) => {
  console.log(to, from);
});

/**路由后置守卫 */
router.afterEach((to) => {
  // 更新页面标题
  if (to.meta.title) document.title = `${to.meta.title}`;
});

export default router;
