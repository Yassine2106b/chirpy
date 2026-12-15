import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterStateClass =
    remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : "";

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (error !== null) {
      setError(null);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Message invalide");
      return;
    }

    onCreate(res.data.content);
    setContent("");
    setError(null);
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-post-content" className="sr-only">
        Votre message
      </label>
      <textarea
        id="new-post-content"
        className="post-form__textarea"
        placeholder="Quoi de neuf sur Chirpy ?"
        value={content}
        onChange={handleChange}
        aria-invalid={error !== null}
      />
      {error !== null && (
        <p className="post-form__error" role="alert">
          {error}
        </p>
      )}
      <div className="post-form__footer">
        <span className={`post-form__counter ${counterStateClass}`.trim()}>
          {remaining} caractères restants
        </span>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={content.trim().length === 0}
        >
          Poster
        </button>
      </div>
    </form>
  );
}
