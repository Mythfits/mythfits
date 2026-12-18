import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import App from "./App.vue";

export { headingText, site } from "./content/site.js";
export { notFoundRoute, routes } from "./routes.js";

export function render(path) {
  return renderToString(createSSRApp(App, { path }));
}
