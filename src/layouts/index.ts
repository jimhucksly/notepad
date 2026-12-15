import { Options, Vue } from 'vue-class-component';
import { Getter } from 'vuex-class';
import Index from '~/pages';

@Options({
  components: {
    'index-page': Index,
  },
})
export default class IndexLayout extends Vue {
  @Getter('getLoading') loading: boolean;
}
