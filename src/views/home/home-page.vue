<script setup lang="ts">
const title = import.meta.env.VITE_APP_TITLE;
</script>

<template>
  <section class="full bg-white pt-100px">
    <h1 class="flex-center pointer transition hover:(py-10px bg-gray-400 color-yellow)">
      {{ title }}
    </h1>
    <h1 class="flex-center color-blue animate-bounce-alt">home-page.vue</h1>

    <div class="flex-center">
      <a-button type="primary">默认字体：思源黑体</a-button>
    </div>
  </section>
</template>

<style scoped></style>
