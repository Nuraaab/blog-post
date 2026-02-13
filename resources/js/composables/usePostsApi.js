import axios from '../bootstrap';

export function usePostsApi() {
  const fetchPosts = () => axios.get('/posts');
  const fetchPost = (id) => axios.get(`/posts/${id}`);
  const createPost = (payload) => axios.post('/posts', payload);
  const updatePost = (id, payload) => axios.put(`/posts/${id}`, payload);
  const deletePost = (id) => axios.delete(`/posts/${id}`);

  return { fetchPosts, fetchPost, createPost, updatePost, deletePost };
}
