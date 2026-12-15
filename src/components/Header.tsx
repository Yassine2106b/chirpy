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
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <span className="site-header__logo" aria-hidden="true">
            🐦
          </span>
          <div>
            <h1 className="site-header__title">{title}</h1>
            <p className="site-header__tagline">{tagline}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
