import HomePages from '@/pages/HomePages.vue';
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    component: HomePages,
    meta: {
      title: 'Software Engineer & Platform Architect',
      description:
        'Portfolio of Mochammad Ilham Maulana — Software Engineer architecting high-concurrency fintech platforms, modular micro-frontends, and distributed enterprise web systems.',
    },
  },
  {
    path: '/works',
    component: () => import('@/pages/works/WorksPage.vue'),
    meta: {
      title: 'Selected Works & Production Platforms',
      description:
        'Curated software engineering portfolio featuring Bank BRI Qlola Cash Management, Telkomsel MLOps, IFG Life, and scalable web architectures.',
    },
  },
  {
    path: '/experience',
    component: () => import('@/pages/experience/ExperiencePage.vue'),
    meta: {
      title: 'Work Experience & Track Record',
      description:
        'Software engineering track record across Bank BRI, Accenture, and enterprise consultancies—building mission-critical platforms with strict SLAs.',
    },
  },
  {
    path: '/services',
    component: () => import('@/pages/services/ServicePage.vue'),
    meta: {
      title: 'Engineering Services & Architecture',
      description:
        'Full-cycle software engineering, micro-frontend architecture, and high-concurrency distributed backend services designed for reliability and scale.',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'Not Found',
    component: () => import('@/pages/NotFound.vue'),
    meta: {
      title: 'Page Not Found',
      description: 'The page you are looking for could not be found.',
    },
  },
  {
    path: '/server-error',
    name: 'ServerError',
    component: () => import('@/pages/ServerError.vue'),
    meta: {
      title: 'Server Error',
      description: 'Something went wrong on the server.',
    },
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
