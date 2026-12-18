import 'reflect-metadata';
import '@dn-web/ui/dist/scss/index.scss';
import '~/scss/main.scss';
import '~/assets/css/md-editor.css';
import ui from '@dn-web/ui';
import { io, Socket } from 'socket.io-client';
import { createApp, defineComponent } from 'vue';
import { Router } from 'vue-router';
import { ModuleTree, Store } from 'vuex';
import PopupAbout from '~/components/popup/about.vue';
import Titlebar from '~/components/titlebar';
import { ClientToServerEvents, ServerToClientEvents } from '~/domain/models/socket.io';
// import CodeInput from '~/components/codeInput';
import AnimePlugin from '~/plugins/anime';
import AppPlugin from '~/plugins/app';
import ElectronPlugin from '~/plugins/electron';
import SocketPlugin from '~/plugins/socket';
import root from './app';
import Application from './application/app';
import { buildContainer } from './domain/container';
import { IManifest, IModuleMaifest } from './domain/interfaces';
import { IRootState } from './domain/models';
import { bindings } from './domain/types';
import { createInterceptors } from './http';
import { registerModule } from './registerModule';
import { routerInit } from './router';
import { buildStore } from './store';
import vuetify from './vuetify.setup';

async function init() {
  try {
    const manifestURL = $DEV ? '/manifest.json' : 'manifest.json';
    const response: { json: () => Promise<IManifest>; status: number } = await fetch(manifestURL);
    if (response.status === 404) {
      throw new Error('Manifest is not found');
    }
    const manifest: IManifest = await response.json();

    const isDev = process.env.NODE_ENV === 'development';

    const app = createApp(root);

    const storeModules: ModuleTree<IRootState> = {};

    for (const _module of manifest.main) {
      const path = _module.path + '/';

      /* eslint-disable-next-line @typescript-eslint/no-require-imports */
      const _manifest: IModuleMaifest = require('~/__modules__/' + path + 'manifest.json');
      if (_manifest) {
        const data = registerModule(_module, _manifest, app);
        if (data && data.storeModule && data.namespace) {
          storeModules[data.namespace] = { ...data.storeModule };
        }
      }
    }

    const container = buildContainer();

    const store = buildStore(storeModules);
    app.use(store);
    store.commit('setManifest', manifest);
    container.bind<Store<IRootState>>(bindings.Store).toConstantValue(store);

    const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io($ENDPOINT, {
      reconnection: false,
    });
    container.bind<Socket<ServerToClientEvents, ClientToServerEvents>>(bindings.Socket).toConstantValue(socket);

    const router = routerInit(store);
    app.use(router);
    container.bind<Router>(bindings.Router).toConstantValue(router);

    const $app: Application = container.get(bindings.Application);

    app.use(vuetify);
    app.use(ui, {
      BIcon: {
        path: 'assets/images/icons',
      },
    });
    app.use(AppPlugin, { app: $app });
    app.use(ElectronPlugin);
    app.use(AnimePlugin);
    app.use(SocketPlugin, { socket, store, $app });

    app.component('Titlebar', Titlebar);
    app.component('PopupAbout', PopupAbout);
    // app.component('CodeInput', CodeInput);

    createInterceptors(store);

    app.config.globalProperties.$dateFormat = (date: string | Date) => {
      if (typeof date === 'string') {
        date = new Date(date);
      }
      if (isNaN(date.getTime())) {
        return 'Invalid date';
      }
      return date.toLocaleString('ru');
    };

    if (isDev && window && window.location) {
      (window as unknown as { reload: () => void }).reload = window.location.reload.bind(window.location);
    }

    app.mount('#app');
  } catch (e) {
    /* eslint-disable no-console */
    console.error(e);
    const error = defineComponent({
      components: {
        Titlebar,
      },
      data() {
        return {
          error: e.message || 'Unrecognized error',
        };
      },
      template: `
        <titlebar />
        <div class="flex-center items-center basis-100">Error: {{ error }}</div>
      `,
    });
    const app = createApp(error);
    // app.component('SvgIcon', SvgIcon);
    // app.component('Loader', Loader);
    app.mount('#app');
  }
}

init();
