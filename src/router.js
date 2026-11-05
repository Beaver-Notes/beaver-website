import { createRouter, createWebHashHistory } from "vue-router";
import Home from "./Home.vue";
import Welcome from "./Welcome.vue";
import Download from "./Download.vue";
import Pricing from "./Pricing.vue";
import Roadmap from "./Roadmap.vue";
import Terms from "./Terms.vue";
import Privacy from "./Privacy.vue";
import NotFound from "./NotFound.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/Download", component: Download },
  { path: "/Packages", redirect: { path: "/Download", hash: "#packages" } },
  { path: "/Pricing", component: Pricing },
  { path: "/Roadmap", component: Roadmap },
  { path: "/Sync", redirect: "/Pricing" },
  { path: "/Terms", component: Terms },
  { path: "/Privacy", component: Privacy },
  { path: "/Welcome", component: Welcome },
  { path: "/:pathMatch(.*)*", name: "NotFound", component: NotFound },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash };
    }
    return { top: 0 };
  },
});

export default router;
