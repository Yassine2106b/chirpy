import type { ReactNode } from "react";
import "./Field.css";

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
  hint?: string;
  error?: string | null;
  labelSrOnly?: boolean;
}

export function Field({
  label,
  htmlFor,
  children,
  hint,
  error,
  labelSrOnly = false,
}: FieldProps) {
  return (
    <div className="field">
      <label
        htmlFor={htmlFor}
        className={labelSrOnly ? "sr-only" : "field__label"}
      >
        {label}
      </label>
      {children}
      {hint && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
