import { createRouter, createWebHistory } from "vue-router";
import Facade from "./Facade.vue";
import Privacy from "./Privacy.vue";
import Terms from "./Terms.vue";
import Support from "./Support.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Facade },
    { path: "/privacy", component: Privacy },
    { path: "/terms", component: Terms },
    { path: "/support", component: Support },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
  scrollBehavior() { return { top: 0 }; },
});

export default router;
