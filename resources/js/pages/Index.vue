<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { usePostsStore } from '../stores/posts';
import PostCard from '../components/PostCard.vue';

const router = useRouter();
const postsStore = usePostsStore();

onMounted(() => {
  postsStore.getPosts();
});

function onView(post) {
  router.push({ name: 'posts.show', params: { id: post.id } });
}

function onEdit(post) {
  router.push({ name: 'posts.edit', params: { id: post.id } });
}

async function onDelete(post) {
  if (!confirm('Are you sure?')) return;
  await postsStore.removePost(post.id);
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">All Posts</h2>
      <!-- <button
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        @click="router.push({ name: 'posts.create' })"
      >
        + New Post
      </button> -->
    </div>

    <p v-if="postsStore.loading">Loading...</p>

    <div v-else-if="postsStore.posts.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <PostCard
        v-for="post in postsStore.posts"
        :key="post.id"
        :post="post"
        @view="onView"
        @edit="onEdit"
        @delete="onDelete"
      />
    </div>

    <div v-else class="text-center py-12">
      <p class="text-gray-500 text-lg">No posts found. Start by creating one!</p>
    </div>
  </div>
</template>
