<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>

<template>
  <a-config-provider update-at-scroll size="medium">
    <RouterView />
  </a-config-provider>
</template>

<style>
#app {
  overflow-y: auto;
}
</style>
