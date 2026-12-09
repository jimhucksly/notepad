import { ValidateMixin } from '@dn-web/ui';
import { mixins } from 'vue-class-component';
import { Getter } from 'vuex-class';
import { IResponse } from '~/domain/models';
import { AuthQuery } from '~/domain/queries';

export default class Auth extends mixins(ValidateMixin) {
  @Getter('getEndpoint') endpoint: string;
  @Getter('getYandexToken') yandexAccessToken: string;

  model: {
    login: {
      text: string;
      error: string;
    };
    password: {
      text: string;
      error: string;
    };
  } = {
    login: {
      text: '',
      error: '',
    },
    password: {
      text: '',
      error: '',
    },
  };

  timeout: NodeJS.Timeout | null = null;
  loading = false;

  async submit() {
    if (!this.validate()) {
      return;
    }
    try {
      this.loading = true;
      const data = await this.$app.$queryBus.exec<AuthQuery, IResponse<void>>(
        new AuthQuery(this.model.login.text, this.model.password.text)
      );
      this.$app.user(data.user);
      if (data.user.waitingVerify) {
        this.$app.goto(this.$app.states.Verify);
        return;
      }
      if (data.token) {
        this.$app.login(data.token);
      }
    } catch (e) {
      this.$app.loading(false);
      this.handleError(e);
    } finally {
      this.loading = false;
    }
  }

  error(key: 'login' | 'password', value: string) {
    this.model[key].error = value;
  }

  handleError(e: Error) {
    if (e?.message === 'Login is incorrect') {
      this.model.login.error = e.message;
    }
    if (e?.message === 'Password is incorrect') {
      this.model.password.error = e.message;
    }
  }
}
