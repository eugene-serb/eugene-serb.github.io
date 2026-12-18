import { LAYOUTS } from '@/app/layouts/configs';
import { ROUTES } from '@/shared/configs';

export const routes = [
  {
    path: ROUTES.homepage.path,
    name: ROUTES.homepage.name,
    component: () => import('@/pages/HomePage/HomePage.vue'),
    meta: {
      layout: LAYOUTS.DEFAULT,
    },
  },
  {
    path: ROUTES.notFound.path,
    name: ROUTES.notFound.name,
    component: () => import('@/pages/NotFound/NotFound.vue'),
    meta: {
      layout: LAYOUTS.DEFAULT,
    },
  },
  {
    path: '/:catchAll(.*)*',
    redirect: ROUTES.notFound.path,
  },
];
