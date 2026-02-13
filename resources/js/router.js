import { createRouter, createWebHistory } from "vue-router";
import PostIndex from './pages/Index.vue';
import PostCreate from './pages/Create.vue';
import PostEdit from './pages/Edit.vue';
import PostShow from './pages/Show.vue';
    const routes = [
        { path: '/', name: 'posts.index', component: PostIndex },
        { path: '/posts/create', name: 'posts.create', component: PostCreate },
        { path: '/posts/:id/edit', name: 'posts.edit', component: PostEdit, props: true },
        { path: '/posts/:id', name: 'posts.show', component: PostShow, props: true },
        ];

    const router = createRouter({
            history: createWebHistory(),
            routes,
        });

export default router;