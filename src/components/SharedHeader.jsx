import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../assets/styles/navbar.css";
import logo from "/src/assets/icons/red-fundacion.png";

export default function SharedHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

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

  return (
    <header style={{
      background: "white",
      boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
      borderBottom: "1px solid rgba(212,175,55,0.2)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    }}>
      {/* Barra superior con contacto */}
      <div style={{
        background: "#5A0C28",
        color: "white",
        padding: "0.3rem 0",
        fontSize: isMobile ? "0.7rem" : "0.8rem",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.25rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: isMobile ? "0.3rem" : "0",
        }}>
          <div style={{ display: "flex", gap: isMobile ? "0.8rem" : "1.5rem", flexWrap: "wrap" }}>
            <span><i className="fas fa-phone-alt" style={{ marginRight: "0.3rem", color: "#D4AF37" }}></i>{!isMobile && "800 0440 189"}</span>
            <span><i className="fas fa-envelope" style={{ marginRight: "0.3rem", color: "#D4AF37" }}></i>{!isMobile && "admin@rededucativamexico.org"}</span>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0.8rem 1.25rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link to="/" onClick={closeMobileMenu} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <img src={logo} alt="Red Educativa México" style={{ width: isMobile ? "120px" : "150px", height: "auto" }} />
        </Link>

        {/* Menú desktop (oculto en móvil) */}
        <nav style={{ display: isMobile ? "none" : "flex", gap: "2rem", alignItems: "center", flexWrap: "wrap" }}>
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              style={{
                color: isActive(item.path) ? "#9D2449" : "#5A0C28",
                fontWeight: 600,
                fontSize: "0.95rem",
                textDecoration: "none",
                transition: "color 0.2s",
                borderBottom: isActive(item.path) ? "2px solid #D4AF37" : "2px solid transparent",
                paddingBottom: "0.2rem",
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#9D2449"}
              onMouseLeave={(e) => e.currentTarget.style.color = isActive(item.path) ? "#9D2449" : "#5A0C28"}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Botón acceso y menú móvil */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link to="/login">
            <button style={{
              background: "#D4AF37",
              color: "#5A0C28",
              border: "none",
              borderRadius: "40px",
              padding: isMobile ? "0.4rem 1rem" : "0.5rem 1.5rem",
              fontWeight: 700,
              fontSize: isMobile ? "0.8rem" : "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              boxShadow: "0 4px 12px rgba(212,175,55,0.25)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#C99B2E"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <i className="fas fa-user"></i> {!isMobile && "Acceso"}
            </button>
          </Link>

          <button
            onClick={toggleMobileMenu}
            style={{
              display: isMobile ? "block" : "none",
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              color: "#5A0C28",
              cursor: "pointer",
            }}
          >
            <i className={`fas fa-${mobileMenuOpen ? "times" : "bars"}`}></i>
          </button>
        </div>
      </div>

      {/* Menú móvil con transición */}
      <div style={{
        maxHeight: mobileMenuOpen ? "500px" : "0",
        overflow: "hidden",
        transition: "max-height 0.3s ease-in-out",
        background: "white",
        borderTop: mobileMenuOpen ? "1px solid rgba(212,175,55,0.2)" : "none",
      }}>
        {mobileMenuOpen && (
          <div style={{ padding: "1rem 1.25rem" }}>
            <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={closeMobileMenu}
                  style={{
                    color: isActive(item.path) ? "#9D2449" : "#5A0C28",
                    fontWeight: 600,
                    padding: "0.5rem 0",
                    borderLeft: isActive(item.path) ? "4px solid #D4AF37" : "4px solid transparent",
                    paddingLeft: "0.5rem",
                    textDecoration: "none",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 480px) {
          .top-bar-left span {
            font-size: 0.65rem;
          }
        }
      `}</style>
    </header>
  );
}