<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostsStore } from '../stores/posts';
import BasePanel from '../components/BasePanel.vue';

const route = useRoute();
const router = useRouter();
const postsStore = usePostsStore();

const postId = computed(() => route.params.id);

onMounted(() => {
  postsStore.getPost(postId.value);
});
</script>

<template>
  <BasePanel v-if="postsStore.currentPost">
    <template #header>
      <div class="flex justify-between items-center">
        <h2 class="text-2xl font-bold text-gray-800">{{ postsStore.currentPost.title }}</h2>
        <button
          class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded text-sm"
          @click="router.push({ name: 'posts.index' })"
        >
          Back
        </button>
      </div>
    </template>

    <div class="text-gray-700 text-lg leading-relaxed mb-6">
      {{ postsStore.currentPost.body }}
    </div>

    <div class="text-xs text-gray-500">
      Posted on {{ new Date(postsStore.currentPost.created_at).toLocaleDateString() }}
    </div>

    <template #footer>
      <button
        class="text-yellow-600 hover:text-yellow-900 font-bold"
        @click="router.push({ name: 'posts.edit', params: { id: postsStore.currentPost.id } })"
      >
        Edit Post
      </button>
    </template>
  </BasePanel>

  <p v-else>Loading...</p>
</template>
