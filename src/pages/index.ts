import { mixins, Options } from 'vue-class-component';
import { Getter } from 'vuex-class';
import Error from '~/components/error';
import { IUser } from '~/domain/models';
import { ToastedMixin } from '~/mixins/toasted';
import Account from '~/pages/account';
import Preferences from '~/pages/preferences';
import Yandex from '~/pages/yandex';

@Options({
  components: {
    Yandex,
    Error,
    Account,
    Preferences,
  },
})
export default class Index extends mixins(ToastedMixin) {
  @Getter('getError') isError: boolean;
  @Getter('getComponent') component: string;
  @Getter('getCurrentUser') currentUser: IUser;
  @Getter('getYandexToken') yandexAccessToken: string;

  mounted() {
    this.$electron.ipcRenderer.on('download-start', (e: Electron.IpcRendererEvent) => {
      this.$store.commit('setProcess', { name: 'dowloading file...' });
    });
    this.$electron.ipcRenderer.on('download-end', (e: Electron.IpcRendererEvent) => {
      setTimeout(() => {
        this.$store.commit('setProcess', null);
      }, 2000);
    });
  }

  get isComponent() {
    return Boolean(this.component);
  }
}
