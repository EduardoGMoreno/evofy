import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Header.css";

const navLinks = [
  { path: "/", display: "Inicio" },
  { path: "/dashboard", display: "Dashboard" },
  { path: "/recompensas", display: "Recompensas" },
  { path: "/ranking", display: "Ranking" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authed, setAuthed] = useState(!!localStorage.getItem("token"));
  const location = useLocation();
  const navigate = useNavigate();

  // Re-evalúa si hay sesión cuando cambia la ruta
  useEffect(() => {
    setAuthed(!!localStorage.getItem("token"));
  }, [location]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("me");
    setAuthed(false);
    navigate("/login", { replace: true });
  }

  return (
    <header className="header">
      <div className="header-container">
        <NavLink to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <div className="header-logo-icon"></div>
          <span className="header-logo-text">Evofy</span>
        </NavLink>

        {/* Menú principal */}
        <nav className={`header-nav ${menuOpen ? "nav-open" : ""}`}>
          <ul className="menu">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.display}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Acciones derecha: login/signup o cerrar sesión */}
        <div className="header-actions">
          {!authed ? (
            <>
              <NavLink to="/login">
                <button className="login-button">Iniciar Sesión</button>
              </NavLink>
              <NavLink to="/signup">
                <button className="signup-button">Registrarse</button>
              </NavLink>
            </>
          ) : (
            <>
              <button className="login-button" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          )}
        </div>

        {/* Toggle móvil */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}