import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <main className="app-state">
        <h1>Page introuvable</h1>
        <p>Cette URL n'existe pas sur Chirpy.</p>
        <p>
          <Link className="btn btn--primary" to="/feed">
            Retour au fil
          </Link>
        </p>
      </main>
    </Layout>
  );
}