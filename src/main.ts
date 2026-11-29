import "@fontsource-variable/archivo/wdth.css";
import "./style.css";

import { createApp, createSSRApp } from "vue";
import App from "./App.vue";

// Built pages arrive with the HTML already rendered (scripts/prerender.mjs), so Vue takes it over.
// In dev the container is empty and the app mounts from scratch.
const container = document.getElementById("app")!;
(container.hasChildNodes() ? createSSRApp(App) : createApp(App)).mount(container);
