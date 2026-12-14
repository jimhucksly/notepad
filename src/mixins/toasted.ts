import { eventBus } from '@dn-web/core';
import { Vue } from 'vue-class-component';

export class ToastedMixin extends Vue {
  toastedSuccessHandler: (subject: string) => void;
  toastedErrorHandler: (subject: string) => void;

  created() {
    this.toastedSuccessHandler = this.toastedSuccess.bind(this);
    eventBus.$on('on-toasted-success', this.toastedSuccessHandler);
    this.toastedErrorHandler = this.toastedError.bind(this);
    eventBus.$on('on-toasted-error', this.toastedErrorHandler);
  }

  beforeUnmount() {
    eventBus.$off('on-toasted-success', this.toastedSuccessHandler);
    eventBus.$off('on-toasted-error', this.toastedErrorHandler);
  }

  toastedSuccess(subject: string) {
    this.$toasted.success(subject);
  }

  toastedError(subject: string) {
    this.$toasted.error(subject);
  }
}
