import { RouteDefinition } from '@open-cells/core/types';

export const routes: RouteDefinition[] = [
  {
    path: '/',
    name: 'home',
    component: 'home-page',
    action: async () => {
      await import('../pages/home/home-page.ts');
    },
  },
  {
    path: '/about',
    name: 'about',
    component: 'about-page',
    action: async () => {
      await import('../pages/about/about-page.ts');
    },
  }
];
