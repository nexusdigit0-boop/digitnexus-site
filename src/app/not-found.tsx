import Link from "next/link";

export default function NotFound() {
  return (
    <section className="notfound">
      <div>
        <h1 className="text-grad">404</h1>
        <p>Oups, cette page n&apos;existe pas ou a été déplacée.</p>
        <Link className="btn btn--primary" href="/">
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
