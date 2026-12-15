import "./Header.css";

interface HeaderProps {
  title?: string;
  tagline?: string;
}

export function Header({
  title = "Chirpy",
  tagline = "Des idées courtes, du code clair.",
}: HeaderProps) {
  return (
    <div className="header">
      <span className="header__logo" aria-hidden="true">
        C
      </span>
      <div>
        <h1 className="header__title">{title}</h1>
        <p className="header__tagline">{tagline}</p>
      </div>
    </div>
  );
}
