import { mixins, Options } from 'vue-class-component';
import { Watch } from 'vue-property-decorator';
import { Getter } from 'vuex-class';
import { FsmStates } from '~/application/app';
import Error from '~/components/error';
import Loading from '~/components/loading';
import { userDataFileName } from '~/constants';
import { IUser } from '~/domain/models';
import { ToastedMixin } from '~/mixins/toasted';
import Account from '~/pages/account';
import Preferences from '~/pages/preferences';
import Yandex from '~/pages/yandex';
import storage from '~/plugins/storage';

@Options({
  components: {
    Loading,
    Yandex,
    Error,
    Account,
    Preferences,
  },
})
export default class Index extends mixins(ToastedMixin) {
  @Getter('getIsDevelopment') isDev: boolean;
  @Getter('getError') isError: boolean;
  @Getter('getFsmState') fsmState: symbol;
  @Getter('getComponent') component: string;
  @Getter('getCurrentUser') currentUser: IUser;
  @Getter('getYandexToken') yandexAccessToken: string;
  @Getter('getSession') session: string;
  @Getter('getUserDataPath') userDataPath: string;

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

  @Watch('appIsReadyToLaunch') onReady() {
    this.checkToken();
  }

  async checkToken() {
    try {
      this.$app.loading(true);
      await storage.createFile(this.userDataPath, userDataFileName);
      const token: string = await storage.get(this.userDataPath, userDataFileName, 'token');
      if (token) {
        await this.$app.login(token);
      } else {
        this.$app.loading(false);
        this.$app.logout();
      }
    } catch (e) {
      if (e?.message === 'Forbidden') {
        this.$app.logout();
      }
      this.$app.loading(false);
    }
  }

  get isYandexWindow(): boolean {
    return this.fsmState === FsmStates.Yandex;
  }

  get yandexDiskAccessToken() {
    return this.currentUser?.yandexDiskAccessToken;
  }

  get isComponent() {
    return Boolean(this.component);
  }

  get isSessionReceived(): boolean {
    return Boolean(this.session);
  }

  get isUserDataPathDefined(): boolean {
    return Boolean(this.userDataPath);
  }

  get appIsReadyToLaunch(): boolean {
    return this.isSessionReceived && this.isUserDataPathDefined;
  }

  get _component(): string {
    switch (true) {
      case this.isYandexWindow:
        return 'yandex';
      case this.isError:
        return 'error';
      default:
        return this.component;
    }
  }
}
