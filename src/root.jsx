import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  useLoaderData,
  useNavigate,
} from "react-router";
import "./index.css";

export default function Root() {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <Meta />
        <Links />
      </head>
      <body>
        <div id="root">
          <header className="box header">
            <a href="/">
              <img src="/logo.png" alt="xkcd en français" />
            </a>
            <div>
              <div className="slogan">
                Webcomic sarcastique qui parle de romance, de maths et de
                langage, par Randall Munroe.
              </div>
              <div>
                Traduit de <a href="https://xkcd.com">xkcd.com</a>
              </div>
            </div>
          </header>
          <Outlet />
          <footer className="box">
            <div className="footer">
              <div>
                {"Premières traductions par Sophie, Phiip et Antoine de "}
                <a href="https://www.lapin.org/">Lapin.org</a>,<br />
                puis repris et hébergé par{" "}
                <a href="https://arnaud.at">Arnaudsm</a>.
              </div>
              <div>
                {"Contribuez à sa traduction sur "}
                <a href="https://github.com/arnaudsm/xkcd-fr">github</a> !
              </div>
              <div className="footnote">
                {`xkcd.com est optimisé pour Netscape 4.0 ou inférieur sur un Pentium 3±1 émulé en Javascript sur un Apple IIGS à une résolution d'écran de 1024x1. Veuillez activer vos bloqueurs de publicités, désactiver le séchage à haute température, et retirer votre appareil du Mode Avion pour le mettre en Mode Bateau. Pour des raisons de sécurité, veuillez laisser le verrouillage majuscule activé pendant la navigation.`}
              </div>
              <br />
              <div>
                {"Ce travail est proposé sous une licence "}
                <a href="https://creativecommons.org/licenses/by-nc/2.5/">
                  {"Créative Commons Attribution-NonCommercial 2.5"}
                </a>
              </div>
            </div>
          </footer>
        </div>
        <Scripts />
      </body>
    </html>
  );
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

export function Comic() {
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
