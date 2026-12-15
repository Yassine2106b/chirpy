import "./Header.css";

interface HeaderProps {
  followingCount: number;
  title?: string;
  tagline?: string;
}

export function Header({
  followingCount,
  title = "Chirpy",
  tagline = "Des idées courtes, du code clair.",
}: HeaderProps) {
  return (
    <div className="header">
      <div className="header__brand">
        <span className="header__logo" aria-hidden="true">
          C
        </span>
        <div>
          <h1 className="header__title">{title}</h1>
          <p className="header__tagline">{tagline}</p>
        </div>
      </div>
      <p className="header__following">
        Vous suivez {followingCount} {followingCount <= 1 ? "compte" : "comptes"}
      </p>
    </div>
  );
}
