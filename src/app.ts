import { Options, Vue } from 'vue-class-component';
import { Mutation } from 'vuex-class';
import { userPreferencesFileName } from '~/constants';
import storage from '~/plugins/storage';

interface IUserPreferences {
  downloadsTargetPath: string;
}

@Options({
  template: `
    <router-view></router-view>
  `,
})
export default class AppComponent extends Vue {
  @Mutation('setDownloadsTargetPath') setDownloadsTargetPath: (value: string) => void;
  @Mutation('setUserDataPath') setUserDataPath: (value: string) => void;

  async created() {
    const getUserPath = (): Promise<string> =>
      new Promise(resolve => {
        this.$electron.ipcRenderer.on('user-path-response', (e: Electron.IpcRendererEvent, value: string) => {
          resolve(value);
        });
        this.$electron.ipcRenderer.send('user-path-request');
      });
    const appPath = await getUserPath();
    await this.setPath(appPath);
  }

  mounted() {
    window.addEventListener('contextmenu', event => {
      event.preventDefault();
      let selection = null;
      let hasSelection = false;
      if (window.getSelection) {
        const s = window.getSelection();
        selection = s ? s.toString() : '';
        hasSelection = selection ? Boolean(selection.length) : false;
      }
      if (hasSelection) {
        this.$electron.ipcRenderer.send('context-menu-popup');
      }
    });
  }

  async setPath(appPath: string) {
    try {
      this.setUserDataPath(appPath);
      await storage.createFile(appPath, userPreferencesFileName);
      let downloadsTargetPath = appPath;
      const json: IUserPreferences = await storage.get(appPath, userPreferencesFileName);
      if (json.downloadsTargetPath !== undefined) {
        downloadsTargetPath = json.downloadsTargetPath;
        this.setDownloadsTargetPath(downloadsTargetPath);
      }
      this.$electron.ipcRenderer.send('set-download-path', downloadsTargetPath);
    } catch (e) {
      /* eslint-disable no-console */
      console.error(e);
      this.setDownloadsTargetPath(appPath);
    }
  }
}
