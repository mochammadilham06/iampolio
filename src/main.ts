import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { router } from "./configs/route-instance";
import { vReveal } from "./directives/reveal";
import { vSpotlight } from "./directives/spotlight";

const app = createApp(App);

app.directive("reveal", vReveal);
app.directive("spotlight", vSpotlight);
app.use(router);
app.mount("#app");
