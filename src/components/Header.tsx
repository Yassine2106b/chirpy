import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <div className="header">
      <div className="header__brand">
        <Link to="/feed" className="header__brand-link">
          <span className="header__logo" aria-hidden="true">
            C
          </span>
          <div>
            <span className="header__title">Chirpy</span>
            <p className="header__tagline">Des idées courtes, du code clair.</p>
          </div>
        </Link>
      </div>
      <nav className="header__nav" aria-label="Compte">
        {user ? (
          <>
            <NavLink
              to="/feed"
              className={({ isActive }) =>
                `header__nav-link${isActive ? " header__nav-link--active" : ""}`
              }
              end
            >
              Fil
            </NavLink>
            <NavLink
              to={`/profile/${user.username}`}
              className={({ isActive }) =>
                `header__nav-link${isActive ? " header__nav-link--active" : ""}`
              }
            >
              @{user.username}
            </NavLink>
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn--primary btn--sm">
            Connexion
          </Link>
        )}
      </nav>
    </div>
  );
}