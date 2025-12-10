import { createApp } from "vue";
import { createPinia } from "pinia";
import { VueQueryPlugin } from "@tanstack/vue-query";
import PrimeVue from "primevue/config";
import ToastService from "primevue/toastservice";
import CustomAuraPreset from "@/shared/lib/primevue-theme";
import router from "./router";
import App from "./App.vue";
import "@/shared/styles/index.scss";
import "primeicons/primeicons.css";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(VueQueryPlugin);
app.use(PrimeVue, {
  theme: {
    preset: CustomAuraPreset,
    options: {
      darkModeSelector: ".dark-mode",
      prefix: "p",
    },
  },
});
app.use(ToastService);

app.mount("#app");
