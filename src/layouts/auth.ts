import { Options, Vue } from 'vue-class-component';
import { Getter } from 'vuex-class';
import { FsmStates } from '~/application/app';
import Login from '~/pages/login.vue';
import Reg from '~/pages/reg.vue';
import Reset from '~/pages/reset.vue';
import Verify from '~/pages/verify.vue';

@Options({
  components: {
    login: Login,
    reg: Reg,
    reset: Reset,
    verify: Verify,
  },
})
export default class AuthLayout extends Vue {
  @Getter('getFsmState') fsmState: symbol;

  get isAuthWindow(): boolean {
    return this.fsmState === FsmStates.Auth;
  }

  get isRegWindow(): boolean {
    return this.fsmState === FsmStates.Reg;
  }

  get isResetWindow(): boolean {
    return this.fsmState === FsmStates.Reset;
  }

  get isVerifyWindow(): boolean {
    return this.fsmState === FsmStates.Verify;
  }

  get component(): string {
    switch (true) {
      case this.isAuthWindow:
        return 'login';
      case this.isRegWindow:
        return 'reg';
      case this.isResetWindow:
        return 'reset';
      case this.isVerifyWindow:
        return 'verify';
      default:
        return null;
    }
  }
}
