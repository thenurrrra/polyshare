import { createRouter, createWebHistory } from "vue-router";
import HomeViewVue from "@/views/HomeView.vue";
import PostsView from "@/views/PostsView.vue";
import LoginView from "@/views/LoginView.vue";
import RegisterView from "@/views/RegisterView.vue";
import ProfileView from "@/views/ProfileView.vue";
import { useAuthStore } from "@/store/auth.js";
import CrearePostView from "@/views/CrearePostView.vue";
import EditPostView from "@/views/EditPostView.vue";

const routes = [
  { path: "/", component: HomeViewVue },
  { path: "/posts", component: PostsView },
  { path: "/login", component: LoginView, meta: { auth: false } },
  { path: "/register", component: RegisterView, meta: { auth: false } },
  { path: "/profile", component: ProfileView, meta: { auth: true } },
  { path: "/create", component: CrearePostView, meta: { auth: true } },
  { path: "/edit-post/:id", component: EditPostView, meta: { auth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
