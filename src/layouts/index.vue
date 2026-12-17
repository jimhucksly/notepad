<template>
  <titlebar />
  <main>
    <sidebar v-if="showSidebar" id="sidebar" />
    <section>
      <b-loader :visible="loading" v-if="loading" />
      <index-page v-else></index-page>
    </section>
  </main>
  <b-dialog />
</template>
<script src="./index.ts"></script>
