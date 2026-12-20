import comics from "./comics.json";
import { origin } from "./site.js";

export function loader({ params }) {
  const numbers = Object.keys(comics);
  const number = params.number ?? numbers.at(-1);
  if (!Object.hasOwn(comics, number)) {
    throw new Response("Planche introuvable", { status: 404 });
  }
  const [title, description] = comics[number];
  return { number, title, description, numbers };
}

export function meta({ data }) {
  if (!data) return [{ title: "Planche introuvable" }];
  const { number, title, description } = data;
  const url = `${origin}/${number}/`;
  const name = `${title} | xkcd nº ${number} en français`;
  return [
    { title: name },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: name },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: `${origin}/comics/${number}.jpg` },
    { property: "og:type", content: "article" },
  ];
}

export { Comic as default } from "./root.jsx";
