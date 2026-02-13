import { defineStore } from 'pinia';
import { ref } from 'vue';
import { usePostsApi } from '../composables/usePostsApi';

export const usePostsStore = defineStore('posts', () => {
  const posts = ref([]);
  const currentPost = ref(null);
  const loading = ref(false);
  const errors = ref({});

  const api = usePostsApi();

  async function getPosts() {
    loading.value = true;
    errors.value = {};
    try {
      const { data } = await api.fetchPosts();
      posts.value = data;
    } catch (error) {
      errors.value = error.response?.data?.errors ?? { general: ['Failed to fetch posts'] };
    } finally {
      loading.value = false;
    }
  }

  async function getPost(id) {
    loading.value = true;
    errors.value = {};
    try {
      const { data } = await api.fetchPost(id);
      currentPost.value = data;
    } catch (error) {
      errors.value = error.response?.data?.errors ?? { general: ['Failed to fetch post'] };
    } finally {
      loading.value = false;
    }
  }

  async function addPost(payload) {
    loading.value = true;
    errors.value = {};
    try {
      const { data } = await api.createPost(payload);
      posts.value.unshift(data);
      return data;
    } catch (error) {
      errors.value = error.response?.data?.errors ?? { general: ['Failed to create post'] };
      throw error;
    } finally {
      loading.value = false;
    }
  }

  async function editPost(id, payload) {
    loading.value = true;
    errors.value = {};
    try {
      const { data } = await api.updatePost(id, payload);
      posts.value = posts.value.map((post) => (post.id === data.id ? data : post));
      currentPost.value = data;
      return data;
    } catch (error) {
      errors.value = error.response?.data?.errors ?? { general: ['Failed to update post'] };
      throw error;
    } finally {
      loading.value = false;
    }
  }

  async function removePost(id) {
    loading.value = true;
    errors.value = {};
    try {
      await api.deletePost(id);
      posts.value = posts.value.filter((post) => post.id !== id);
    } catch (error) {
      errors.value = error.response?.data?.errors ?? { general: ['Failed to delete post'] };
      throw error;
    } finally {
      loading.value = false;
    }
  }

  return {
    posts,
    currentPost,
    loading,
    errors,
    getPosts,
    getPost,
    addPost,
    editPost,
    removePost,
  };
});
