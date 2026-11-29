import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import App from "./App.vue";

/** Renders the page body to HTML at build time. The language comes from globalThis.__PRERENDER_LANG__. */
export function render(): Promise<string> {
  return renderToString(createSSRApp(App));
}
