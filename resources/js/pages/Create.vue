<script setup>
import { useRouter } from 'vue-router';
import { usePostsStore } from '../stores/posts';
import PostForm from '../components/PostForm.vue';

const router = useRouter();
const postsStore = usePostsStore();

async function handleSubmit(payload) {
  await postsStore.addPost(payload);
  router.push({ name: 'posts.index' });
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Create Post</h2>
      <button
        class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        @click="router.push({ name: 'posts.index' })"
      >
        Back
      </button>
    </div>

    <PostForm
      :loading="postsStore.loading"
      :errors="postsStore.errors"
      submit-label="Submit"
      @submit="handleSubmit"
    />
  </div>
</template>
