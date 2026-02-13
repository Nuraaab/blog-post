<script setup>
import AppHeader from './components/layout/AppHeader.vue';
import AppFooter from './components/layout/AppFooter.vue';
// import { useFlash } from './composables/useFlash';

// const { flash } = useFlash();
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <AppHeader />

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <!-- <div
        v-if="flash.message"
        class="mb-6 rounded border px-4 py-3 text-sm"
        :class="flash.type === 'success'
          ? 'border-green-300 bg-green-100 text-green-700'
          : 'border-red-300 bg-red-100 text-red-700'"
      >
        {{ flash.message }}
      </div> -->

      <router-view />
    </main>

    <AppFooter />
  </div>
</template>
