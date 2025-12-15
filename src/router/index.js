import { createRouter, createWebHistory } from "vue-router";
import { useUserStore } from "../store/user";

const routes = [
  { path: "/", redirect: "/home" },
  {
    path: "/login",
    name: "login",
    component: () => import("../components/pages/Auth/LoginPage.vue"),
    meta: { layout: "auth" },
  },
  {
    path: "/register",
    name: "register",
    component: () => import("../components/pages/Auth/RegisterPage.vue"),
    meta: { layout: "auth" },
  },
  {
    path: "/reset-password",
    name: "reset-password",
    component: () => import("../components/pages/Auth/ResetPasswordPage.vue"),
    meta: { layout: "auth" },
  },
  {
    path: "/home",
    name: "home",
    component: () => import("../components/pages/Home.vue"),
    meta: { layout: "app" },
  },
  {
    path: "/top",
    name: "top",
    component: () => import("../components/pages/Top.vue"),
    meta: { layout: "app" },
  },
  {
    path: "/search",
    name: "search",
    component: () => import("../components/pages/Search.vue"),
    meta: { layout: "app" },
  },
  {
    path: "/start-stream",
    name: "start-stream",
    component: () => import("../components/pages/StartStream.vue"),
    meta: { layout: "app", requiresAuth: true },
  },
  {
    path: "/settings",
    name: "settings",
    component: () => import("../components/pages/ProfilePage.vue"),
    meta: { layout: "app", requiresAuth: true },
  },
  {
    path: "/u/:nickname",
    name: "streamer",
    component: () => import("../components/pages/StreamerPage.vue"),
    meta: { layout: "app" },
  },
  {
    path: "/watch/:streamId",
    name: "watch",
    component: () => import("../components/pages/StreamPage.vue"),
    meta: { layout: "app" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach((to, _from, next) => {
  if (!to.meta.requiresAuth) {
    next();
    return;
  }
  const userStore = useUserStore();
  if (userStore.isAuthenticated) {
    next();
  } else {
    next({ name: "login", query: { redirect: to.fullPath } });
  }
});

export default router;

