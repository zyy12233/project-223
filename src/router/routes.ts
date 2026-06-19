import type { RouteRecordRaw } from 'vue-router';

/** 路由表（后续动态插入） */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/home/home-page.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/error/not-found-page.vue'),
  },
];
