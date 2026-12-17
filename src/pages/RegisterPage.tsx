import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/auth";
import "./AuthPages.css";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setServerError(null);
    const parsed = RegisterSchema.safeParse({ username, password, displayName });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key]) next[key] = issue.message;
      }
      setFieldErrors(next);
      return;
    }
    setFieldErrors({});
    setPending(true);
    try {
      await register(parsed.data.username, parsed.data.password, parsed.data.displayName);
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-page">
        <h2 className="auth-page__title">Créer un compte</h2>
        <form className="auth-page__form" onSubmit={(e) => void handleSubmit(e)} noValidate>
          {serverError && (
            <p className="auth-page__server-error" role="alert">
              {serverError}
            </p>
          )}
          <Field label="Identifiant" htmlFor="register-username" error={fieldErrors.username}>
            <input
              id="register-username"
              className="field__input"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setFieldErrors(({ username: _removed, ...prev }) => prev);
              }}
              disabled={pending}
              required
            />
          </Field>
          <Field label="Nom affiché" htmlFor="register-displayName" error={fieldErrors.displayName}>
            <input
              id="register-displayName"
              className="field__input"
              type="text"
              autoComplete="name"
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                setFieldErrors(({ displayName: _removed, ...prev }) => prev);
              }}
              disabled={pending}
              required
            />
          </Field>
          <Field label="Mot de passe" htmlFor="register-password" error={fieldErrors.password}>
            <input
              id="register-password"
              className="field__input"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setFieldErrors(({ password: _removed, ...prev }) => prev);
              }}
              disabled={pending}
              required
            />
          </Field>
          <button className="btn btn--primary auth-page__submit" type="submit" disabled={pending}>
            {pending ? "Inscription…" : "S'inscrire"}
          </button>
        </form>
        <p className="auth-page__switch">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}