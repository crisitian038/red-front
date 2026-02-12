import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../assets/styles/navbar.css"; // Ajusta la ruta según tu estructura

export default function SharedHeader() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const adminTheme = localStorage.getItem("admin-theme");
    const remTheme = localStorage.getItem("rem-dark");

    if (adminTheme === "dark" || remTheme === "1") {
      setIsDarkTheme(true);
      document.body.classList.add("dark-theme");
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    if (!isDarkTheme) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("admin-theme", "dark");
      localStorage.setItem("rem-dark", "1");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("admin-theme", "light");
      localStorage.setItem("rem-dark", "0");
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Inicio", path: "/" },
    { label: "Nosotros", path: "/nosotros" },
    { label: "Oferta Educativa", path: "/oferta-educativa" },
    { label: "Ruta 286", path: "/ruta286" },
    { label: "Sucursales", path: "/sucursales" },
    { label: "Noticias", path: "/noticias" },
    { label: "Contacto", path: "/contacto" },
  ];

  const isActive = (path) => location.pathname === path;

   const actionButtonStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "7px 16px",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.85rem",
    transition: "all 0.25s ease",
    backdropFilter: "blur(4px)",
  };

  return (
    <header className="shared-header">
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="top-bar-container">
          <div className="top-bar-left">
            <i className="fas fa-phone-alt"></i> 800 0440 189 |{" "}
            <i className="fas fa-envelope"></i> admin@rededucativamexico.org
          </div>

          <div className="top-bar-right">
            {/* BOTÓN TEMA */}
            {/*<button
              onClick={toggleTheme}
              title="Cambiar tema"
              className="action-button"
            >
              <i className={`fas fa-${isDarkTheme ? "sun" : "moon"}`}></i>
            </button>
*/}
            {/* BOTÓN ACCESO */}
            <Link to="/login" style={{ textDecoration: "none" }}>
              <button
                style={{
                  ...actionButtonStyle,
                  background:
                    "linear-gradient(135deg, #ff9f1c, #ffb347)",
                  border: "1px solid rgba(255,165,0,0.6)",
                  color: "#fff",
                  boxShadow: "0 4px 12px rgba(255,165,0,0.35)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-1px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 16px rgba(255,165,0,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(255,165,0,0.35)";
                }}
              >
                <i className="fas fa-user"></i> Acceso
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="main-header">
        <div className="main-header-container">
          {/* LOGO */}
          <Link to="/" className="logo-link" onClick={closeMobileMenu}>
            <img
              src="./src/assets/icons/R_RED.png"
              alt="Logo"
              className="logo-img"
            />
            <div className="logo-text">
              <h1>Red Educativa México</h1>
              <span>Calidad y Evaluación Educativa</span>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="nav-menu">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`nav-link ${isActive(item.path) ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* MOBILE MENU TOGGLE */}
          <button className="menu-toggle" onClick={toggleMobileMenu}>
            <i className={`fas fa-${mobileMenuOpen ? "times" : "bars"}`}></i>
          </button>
        </div>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
          <nav className="mobile-nav">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`mobile-nav-link ${isActive(item.path) ? "active" : ""}`}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}