<template>
  <v-container class="form">
    <v-row class="h-100">
      <v-col class="d-flex flex-column align-center justify-center">
        <div class="mb-3">
          <span
            class="font-semibold text-body-l white--text py-5 d-inline-block"
            style="text-shadow: 2px 1px var(--text)"
          >
            Connect please to your Yandex.Disk
          </span>
        </div>
        <img src="assets/images/yd.png" width="170" height="110" alt="" class="mb-3" />
        <template v-if="createYandexDiskStepOne && !$app">
          <b-button size="l" class="my-5" @click.prevent="createYandexDiskPath">
            Go!
          </b-button>
        </template>
        <template v-if="createYandexDiskStepTwo || $app">
          <div class="mb-3">
            <span
              class="font-semibold text-body-l white--text py-5 d-inline-block"
              style="text-shadow: 2px 1px var(--text)"
            >
              Please enter the access code here:
            </span>
          </div>
          <code-input v-model="yandexDiskResponseCode" :count="7" :error="isError" />
          <b-button size="l" class="my-5" :loading="yandexCodeApplyProcessing" @click="yandexCodeApply">
            Apply
          </b-button>
          <span class="text-btn text-center" @click="$app.goto($app.states.Auth)">Go back</span>
        </template>
      </v-col>
    </v-row>
  </v-container>
</template>
<script src="./yandex.ts" lang="ts"></script>
<style lang="scss" scoped>
.form {
  background-image: url('../assets/images/yd-bg.jpg');
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;

  .text-btn {
    display: inline-block;
    padding: 4px 0;
    font-family: var(--semibold);
    font-size: var(--text-body-m);
    color: var(--white);
    text-shadow: 2px 1px var(--text);
    opacity: 0.8;
    transition: all 0.1s;
    cursor: pointer;

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
