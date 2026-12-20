import { Link, useLoaderData, useNavigate } from "react-router";
import comics from "./comics.json";
import { origin } from "./site.js";

export function loader({ params }) {
  const number = params.number ?? "470";
  if (!Object.hasOwn(comics, number)) {
    throw new Response("Planche introuvable", { status: 404 });
  }
  const [title, description] = comics[number];
  return { number, title, description, numbers: Object.keys(comics) };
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

function Navbar() {
  const { number, numbers } = useLoaderData();
  const navigate = useNavigate();
  const index = numbers.indexOf(number);
  const previous = numbers.at(index - 1);
  const next = numbers[index + 1] ?? numbers.at(-1);

  function randomComic() {
    const random = numbers[Math.floor(Math.random() * numbers.length)];
    navigate(`/${random}/`);
  }

  return (
    <nav className="nav">
      <Link to={`/${numbers[0]}/`} aria-label="Première planche">
        {"|<"}
      </Link>
      <Link to={`/${previous}/`}>{"< Avant"}</Link>
      <button type="button" onClick={randomComic}>
        Aléatoire
      </button>
      <Link to={`/${next}/`}>{"Après >"}</Link>
      <Link to={`/${numbers.at(-1)}/`} aria-label="Dernière planche">
        {">|"}
      </Link>
    </nav>
  );
}

export default function Comic() {
  const { number, title, description } = useLoaderData();
  return (
    <main className="box comic">
      <h1>{title}</h1>
      <Navbar />
      <img src={`/comics/${number}.jpg`} title={description} alt={title} />
      <Navbar />
      <div>
        {"Le strip original : "}
        <a href={`https://xkcd.com/${number}/`}>https://xkcd.com/{number}/</a>
      </div>
    </main>
  );
}
