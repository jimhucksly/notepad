import { createRouter, createWebHashHistory } from 'vue-router';
import { Store } from 'vuex';
import { IRootState } from '~/domain/models';
import Auth from '~/layouts/auth.vue';
import Index from '~/layouts/index.vue';

const routerInit = (store: Store<IRootState>) => {
  const router = createRouter({
    history: createWebHashHistory(),
    routes: [
      {
        path: '/',
        name: 'index',
        component: Index,
      },
      {
        path: '/auth',
        name: 'auth',
        component: Auth,
      },
    ],
  });

  router.beforeEach((routeTo, routeFrom) => {
    //
  });

  return router;
};

export { routerInit };
