import { createRouter, createWebHistory } from "vue-router";
import Facade from "./Facade.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Facade },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
  scrollBehavior() { return { top: 0 }; },
});

export default router;
