import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";

const inter = localFont({
  src: "../fonts/inter.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

/** Page 404 commune aux deux langues (le visiteur n'a pas encore de langue choisie). */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={inter.variable} data-theme="light">
      <body>
        <section className="notfound">
          <div>
            <h1 className="text-grad">404</h1>
            <p>Oups, cette page n&apos;existe pas ou a été déplacée.</p>
            <p>Oops, this page does not exist or has moved.</p>
            <Link className="btn btn--primary" href="/">
              Retour à l&apos;accueil
            </Link>{" "}
            <Link className="btn btn--outline" href="/en/">
              Back to home
            </Link>
          </div>
        </section>
      </body>
    </html>
  );
}
