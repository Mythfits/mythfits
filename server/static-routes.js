import { existsSync, readFileSync } from "node:fs";
import { extname, resolve } from "node:path";

/**
 * Makes `vite preview` answer like the production host: a route without a
 * trailing slash gets its prerendered page, and an unknown address gets the
 * prerendered 404 page instead of the homepage.
 */
export function staticRoutes() {
  return {
    name: "mythfits-static-routes",
    configurePreviewServer(server) {
      const dist = resolve(server.config.root, server.config.build.outDir);

      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent(req.url.split("?")[0]);
        if (path === "/" || path.startsWith("/api/") || extname(path)) return next();

        const route = path.replace(/\/+$/, "");
        if (!route.includes("..") && existsSync(resolve(dist, `.${route}`, "index.html"))) {
          req.url = `${route}/index.html`;
          return next();
        }

        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(readFileSync(resolve(dist, "404.html")));
      });
    },
  };
}
