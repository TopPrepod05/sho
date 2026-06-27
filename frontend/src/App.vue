<script setup>
import { RouterView } from 'vue-router';
import Header from './components/Header.vue';
</script>

<template>
  
  <Header />
  <main>
    <div class="container">
      <RouterView />
    </div>
  </main>

</template>

<style scoped>
.container {
  width: 90%;
  margin: 1rem auto;
  padding: 2rem;
}
</style>
