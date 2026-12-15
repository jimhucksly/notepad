<template>
  <titlebar />
  <main>
    <section>
      <v-container class="h-100 pa-0" id="layout">
        <v-row class="h-100 d-flex align-center" no-gutters>
          <v-col class="d-flex justify-center">
            <component :is="component" />
          </v-col>
        </v-row>
      </v-container>
    </section>
  </main>
</template>
<script src="./auth.ts"></script>
<style lang="scss" scoped>
#layout {
  background-image: url('../assets/images/bg-2100-1200.png');
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;
}
</style>
