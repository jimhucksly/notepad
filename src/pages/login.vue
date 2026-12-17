<template>
  <v-container class="form">
    <v-row>
      <v-col class="py-5">
        <div class="font-semibold text-body-l white--text">Sign In</div>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="py-0">
        <b-edit-text
          label="Login"
          v-model="model.login.text"
          required
          transparent
          :color="model.login.error ? 'error' : 'grey'"
          :error-text="model.login.error"
          @enter="submit"
          @focus="model.login.error = ''"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col class="py-0">
        <b-edit-text
          label="Password"
          v-model="model.password.text"
          required
          transparent
          :color="model.password.error ? 'error' : 'grey'"
          :error-text="model.password.error"
          @enter="submit"
          @focus="model.login.error = ''"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col class="d-flex justify-end">
        <div style="width: 150px;">
          <b-button size="s" block :loading="loading" @click.prevent="submit">Go!</b-button>
        </div>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="d-flex justify-end">
        <div style="width: 150px;" class="d-flex flex-column">
          <span class="text-btn text-center" @click="$app.goto($app.states.Reg)">Sign Up</span>
          <span class="text-btn text-center" @click="$app.goto($app.states.Reset)">Forgot password?</span>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
<script src="./login.ts" lang="ts"></script>
<style lang="scss" scoped>
.form {
  max-width: 480px;
  border-radius: 36px;
  padding: 20px 28px;
  background-color: hsla(202, 66%, 55%, 45%);

  .text-btn {
    display: inline-block;
    padding: 4px 0;
    font-family: var(--semibold);
    font-size: var(--text-body-s);
    color: var(--white);
    opacity: 0.8;
    transition: all 0.1s;
    cursor: pointer;

    &:hover {
      opacity: 0.9;
    }
  }

  :deep(.b-edit-text) {
    position: relative;
    input {
      color: var(--white);
    }
  }
}
</style>
