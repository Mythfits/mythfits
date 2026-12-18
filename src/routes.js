import AboutPage from "./pages/AboutPage.vue";
import CapabilitiesPage from "./pages/CapabilitiesPage.vue";
import ContactPage from "./pages/ContactPage.vue";
import HomePage from "./pages/HomePage.vue";
import NotFoundPage from "./pages/NotFoundPage.vue";
import WorkPage from "./pages/WorkPage.vue";

/**
 * Every route is prerendered to its own HTML file, and links between them are
 * ordinary page loads. `page` names the entry in `site.pages` that holds the
 * route's copy and metadata.
 */
export const routes = [
  { path: "/", page: "home", component: HomePage },
  { path: "/capabilities", page: "capabilities", component: CapabilitiesPage },
  { path: "/work", page: "work", component: WorkPage },
  { path: "/about", page: "about", component: AboutPage },
  { path: "/contact", page: "contact", component: ContactPage },
];

export const notFoundRoute = { path: "/404", page: "notFound", component: NotFoundPage };

export function matchRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return routes.find((route) => route.path === path) ?? notFoundRoute;
}
