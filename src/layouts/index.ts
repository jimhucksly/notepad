import { Options, Vue } from 'vue-class-component';
import { Getter } from 'vuex-class';
import Sidebar from '~/components/sidebar';
import Index from '~/pages';

@Options({
  components: {
    sidebar: Sidebar,
    'index-page': Index,
  },
})
export default class IndexLayout extends Vue {
  @Getter('getLoading') loading: boolean;
}
