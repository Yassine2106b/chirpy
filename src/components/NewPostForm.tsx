import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => Promise<void>;
  isPending?: boolean;
  error?: string | null;
}

export function NewPostForm({ onCreate, isPending = false, error: serverError = null }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterStateClass =
    remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : "";

  async function submitPost() {
    if (isPending) return;
    const result = PostSchema.safeParse({ content });
    if (!result.success) {
      setValidationError(result.error.issues[0]?.message ?? "Message invalide");
      return;
    }

    try {
      await onCreate(result.data.content);
      setContent("");
      setValidationError(null);
    } catch {
      // L'erreur serveur est affichée par le parent ; le brouillon est conservé.
    }
  }

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setContent(event.target.value);
    if (validationError !== null) setValidationError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitPost();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      void submitPost();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        label="Votre message"
        htmlFor="new-post-content"
        hint="280 caractères maximum (Ctrl+Entrée pour poster)"
        error={validationError ?? serverError}
        labelSrOnly
      >
        <textarea
          id="new-post-content"
          className="post-form__textarea"
          placeholder="Quoi de neuf sur Chirpy ?"
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={validationError !== null || serverError !== null}
          disabled={isPending}
        />
      </Field>
      <div className="post-form__footer">
        <span className={`post-form__counter ${counterStateClass}`.trim()}>
          {remaining} caractères restants
        </span>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={isPending || content.trim().length === 0}
        >
          {isPending ? "Publication…" : "Poster"}
        </button>
      </div>
    </form>
  );
}
