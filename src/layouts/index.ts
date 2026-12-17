import { Options, Vue } from 'vue-class-component';
import { Watch } from 'vue-property-decorator';
import { Getter } from 'vuex-class';
import { FsmStates } from '~/application/app';
import Sidebar from '~/components/sidebar';
import { userDataFileName } from '~/constants';
import Index from '~/pages';
import storage from '~/plugins/storage';

@Options({
  components: {
    sidebar: Sidebar,
    'index-page': Index,
  },
})
export default class IndexLayout extends Vue {
  @Getter('getLoading') loading: boolean;
  @Getter('getFsmState') fsmState: symbol;
  @Getter('getSession') session: string;
  @Getter('getUserDataPath') userDataPath: string;

  @Watch('appIsReadyToLaunch', { immediate: true }) onReady() {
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
        this.$app.logout();
      }
    } catch (e) {
      if (e?.message === 'Forbidden') {
        this.$app.logout();
      }
    } finally {
      this.$app.loading(false);
    }
  }

  get appIsReadyToLaunch(): boolean {
    return Boolean(this.session) && Boolean(this.userDataPath);
  }

  get showSidebar() {
    return ![FsmStates.Yandex, FsmStates.Error].includes(this.fsmState);
  }
}
