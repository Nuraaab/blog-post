<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostsStore } from '../stores/posts';
import PostForm from '../components/PostForm.vue';

const route = useRoute();
const router = useRouter();
const postsStore = usePostsStore();

const postId = computed(() => route.params.id);

onMounted(() => {
  postsStore.getPost(postId.value);
});

async function handleSubmit(payload) {
  await postsStore.editPost(postId.value, payload);
  router.push({ name: 'posts.index' });
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Edit Post</h2>
      <button
        class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        @click="router.push({ name: 'posts.index' })"
      >
        Back
      </button>
    </div>

    <PostForm
      :model-value="postsStore.currentPost || { title: '', body: '' }"
      :loading="postsStore.loading"
      :errors="postsStore.errors"
      submit-label="Update"
      @submit="handleSubmit"
    />
  </div>
</template>
