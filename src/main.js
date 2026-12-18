import { createApp, createSSRApp } from "vue";
import App from "./App.vue";
import { site } from "./content/site.js";
import { matchRoute } from "./routes.js";
import "./styles/main.css";

const root = document.getElementById("app");
const route = matchRoute(window.location.pathname);

// Hydrate only markup that was prerendered for this route. The development
// server and a local preview of an unknown address serve other markup.
const prerendered = root.dataset.route === route.path;
if (!prerendered) {
  root.replaceChildren();
  document.title = site.pages[route.page].meta.title;
}

const app = (prerendered ? createSSRApp : createApp)(App, { path: route.path });
app.mount(root);
