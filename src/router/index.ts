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
    if (routeTo.name === 'index') {
      const isAuth = store.getters.getIsAuth;
      if (!isAuth) {
        return {
          name: 'auth',
        };
      }
    }
  });

  return router;
};

export { routerInit };
