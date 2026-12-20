import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

// En prévisualisation, servir aussi les anciennes URL sans barre finale.
const preview = {
  name: "comic-urls",
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      req.url = req.url.replace(/^\/(\d+)(?=\?|$)/, "/$1/");
      next();
    });
  },
};

export default defineConfig(({ isPreview }) => ({
  plugins: isPreview ? [preview] : [reactRouter()],
  appType: "mpa",
}));
