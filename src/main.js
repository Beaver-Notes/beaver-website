import "./assets/main.css";
import "./assets/lights.css";
import compsUi from "./lib/compos-ui";
import { createApp } from "vue";
import router from "./router";
import App from "./App.vue";

// Old links looked like /#/Pricing. Send them to the clean URL before the router starts.
if (window.location.hash.startsWith("#/")) {
    const target = window.location.hash.slice(1); // "/Pricing" or "/Download#packages"
    window.history.replaceState(null, "", target);
}

router.afterEach((to) => {
    if (window.umami) {
        window.umami.track((props) => ({
            ...props,
            url: to.fullPath,
            title: document.title,
        }));
    }
});

createApp(App).use(compsUi).use(router).mount("#app");
