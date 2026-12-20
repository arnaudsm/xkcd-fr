import { rename, rm, writeFile } from "node:fs/promises";
import comics from "./src/comics.json";
import { origin } from "./src/site.js";

const paths = Object.keys(comics).map((number) => `/${number}`);

export default {
  appDirectory: "src",
  buildDirectory: ".react-router/build",
  ssr: false,
  prerender: ["/", ...paths],
  async buildEnd({ reactRouterConfig }) {
    // Cloudflare Pages publie directement le contenu de dist/.
    const client = `${reactRouterConfig.buildDirectory}/client`;
    const urls = paths.map(
      (path) => `  <url><loc>${origin}${path}/</loc></url>`,
    );
    await writeFile(
      `${client}/sitemap.xml`,
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    );
    await rm("dist", { recursive: true, force: true });
    await rename(client, "dist");
  },
};
