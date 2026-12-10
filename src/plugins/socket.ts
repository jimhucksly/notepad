import { Socket } from 'socket.io-client';
import { App } from 'vue';
import { Store } from 'vuex';
import { IRootState } from '~/domain/models';
import { ClientToServerEvents, ServerToClientEvents } from '~/domain/models/socket.io';

type TSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

export default {
  install: (vue: App, { socket, store }: { socket: TSocket; store: Store<IRootState> }) => {
    const tryReconnect = () => {
      setTimeout(() => {
        socket.io.open(err => {
          if (err) {
            store.commit('setError', true);
            tryReconnect();
          } else {
            store.commit('setError', false);
          }
        });
      }, 2000);
    };

    socket.io.on('close', tryReconnect);
    socket.io.on('error', tryReconnect);

    socket.on('connected', id => {
      store.commit('setSession', id);
    });

    socket.on('yandexdisk', payload => {
      /* eslint-disable no-console */
      console.log('response from socket!!', payload);
    });

    vue.config.globalProperties.$socket = socket;
  },
};
