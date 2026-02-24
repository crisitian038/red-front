import { useState, useEffect } from "react";
import { useAuth } from "../../Auth/useAuth";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Dashboard from "./dashboard/dashboard";
import Contactos from "./Contactos/Contactos";
import Bachilleratos from "./bachillerato/Bachilleratos";
import Usuarios from "./Usuarios/Usuarios";
import Inscripciones from "./Inscripciones/Inscripciones";
import InglesInscripciones from "./InglesInscripciones/InglesInscripciones";
import Bachillerato286Inscripciones from "./Bachillerato286Inscripciones/Bachillerato286Inscripciones";
import CarrerasEjecutivasInscripciones from "./CarrerasEjecutivasInscripciones/CarrerasEjecutivasInscripciones";
import Carreras from "./Carreras/Carreras";
import CarrerasEjecutivasAdmin from "./CarrerasEjecutivasAdmin/CarrerasEjecutivasAdmin";
import Noticias from "./noticias/Noticias";
import "../../assets/styles/admin-design.css";

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setIsAdmin(decoded.rol === "ADMIN");
        console.log("👤 Rol del usuario:", decoded.rol);
      } catch (e) {
        console.error("Error al decodificar token:", e);
      }
    }
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("admin-theme");
    if (savedTheme === "dark") {
      setIsDarkTheme(true);
      document.body.classList.add("dark-theme");
    }
  }, []);

  const handleThemeToggle = () => {
    const newTheme = !isDarkTheme;
    setIsDarkTheme(newTheme);
    localStorage.setItem("admin-theme", newTheme ? "dark" : "light");
    document.body.classList.toggle("dark-theme");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Elementos de fondo (decorativos) */}
      <div className="bg-element bg-element-1"></div>
      <div className="bg-element bg-element-2"></div>
      <div className="bg-element bg-element-3"></div>

      {/* Header - Ahora con gradiente vino institucional */}
      <header
        style={{
          background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          padding: "0 30px",
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 100,
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src="./src/assets/icons/R_RED.png"
            alt="Red Educativa México"
            style={{ height: "50px", width: "auto"}}
          />
          <div>
            <div
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "white",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Red Educativa México
            </div>
            <small style={{ color: "#D4AF37", fontWeight: 600 }}>
              Panel de Administración {isAdmin ? "👑" : ""}
            </small>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 16px",
              background: "rgba(255,255,255,0.15)",
              borderRadius: "40px",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "white",
            }}
          >
            <i className="fas fa-user-circle" style={{ fontSize: "1.5rem", color: "#D4AF37" }}></i>
            <div>
              <span style={{ fontWeight: 600 }}>{user?.email || "Usuario"}</span>
              <span
                style={{
                  marginLeft: "10px",
                  fontSize: "0.8rem",
                  background: "rgba(212,175,55,0.3)",
                  padding: "4px 8px",
                  borderRadius: "40px",
                  fontWeight: 600,
                  color: "#D4AF37",
                }}
              >
                {isAdmin ? "ADMIN" : "USER"}
              </span>
            </div>
          </div>

          {/* Botón de tema (opcional) */}
          {/* <button
            onClick={handleThemeToggle}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "40px",
              width: "44px",
              height: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "white",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.25)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
          >
            <i className={`fas fa-${isDarkTheme ? "sun" : "moon"}`}></i>
          </button> */}

          <button
            onClick={handleLogout}
            style={{
              background: "transparent",
              border: "2px solid #D4AF37",
              color: "#D4AF37",
              padding: "10px 24px",
              borderRadius: "40px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#D4AF37";
              e.currentTarget.style.color = "#5A0C28";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#D4AF37";
            }}
          >
            <i className="fas fa-sign-out-alt"></i>
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Contenedor Principal con fondo suave */}
      <div style={{ padding: "30px", background: "#fafafc", minHeight: "calc(100vh - 80px)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "30px",
            maxWidth: "1600px",
            margin: "0 auto",
          }}
        >
          {/* Panel Principal */}
          <div>
            {/* Tabs Principales - Ahora con estilo de chips dorados */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                marginBottom: "30px",
                borderBottom: "1px solid rgba(212,175,55,0.2)",
                paddingBottom: "10px",
              }}
            >
              {[
                { key: "dashboard", label: "Dashboard", icon: "fas fa-chart-line", crown: true },
                { key: "contactos", label: "Contactos", icon: "fas fa-envelope" },
                { key: "bachilleratos", label: "Bachilleratos", icon: "fas fa-graduation-cap" },
                { key: "inscripciones", label: "Inscripciones por experiencia", icon: "fas fa-pencil-alt" },
                { key: "ingles", label: "Inscripciones Inglés", icon: "fas fa-language" },
                { key: "bach286", label: "Inscripciones Bachillerato 286", icon: "fas fa-book" },
                { key: "carreras-exec", label: "Inscripciones Carreras Ejecutivas", icon: "fas fa-briefcase" },
                ...(isAdmin
                  ? [
                      { key: "usuarios", label: "Usuarios", icon: "fas fa-users", crown: true },
                      { key: "noticias", label: "Noticias", icon: "fas fa-newspaper", crown: true },
                      { key: "carreras", label: "Carreras", icon: "fas fa-book-open", crown: true },
                      { key: "carreras-exec-admin", label: "Carreras Ejecutivas", icon: "fas fa-laptop", crown: true },
                    ]
                  : []),
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    background: activeTab === tab.key ? "#D4AF37" : "white",
                    color: activeTab === tab.key ? "#5A0C28" : "#5A0C28",
                    border: activeTab === tab.key ? "none" : "1px solid #e0e0e0",
                    padding: "10px 22px",
                    borderRadius: "40px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: activeTab === tab.key ? "0 4px 12px rgba(212,175,55,0.3)" : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.key) {
                      e.currentTarget.style.background = "#f5f5f5";
                      e.currentTarget.style.borderColor = "#D4AF37";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.key) {
                      e.currentTarget.style.background = "white";
                      e.currentTarget.style.borderColor = "#e0e0e0";
                    }
                  }}
                >
                  <i className={tab.icon} style={{ fontSize: "1rem" }}></i>
                  {tab.label} {tab.crown && "👑"}
                </button>
              ))}
            </div>

            {/* Contenido por Tab - Aquí se renderizan los componentes ya rediseñados */}
            {activeTab === "dashboard" && <Dashboard />}
            {activeTab === "contactos" && <Contactos />}
            {activeTab === "inscripciones" && <Inscripciones />}
            {activeTab === "ingles" && <InglesInscripciones />}
            {activeTab === "bach286" && <Bachillerato286Inscripciones />}
            {activeTab === "carreras-exec" && <CarrerasEjecutivasInscripciones />}
            {activeTab === "bachilleratos" && <Bachilleratos />}
            {isAdmin && activeTab === "usuarios" && <Usuarios />}
            {isAdmin && activeTab === "noticias" && <Noticias />}
            {isAdmin && activeTab === "carreras" && <Carreras />}
            {isAdmin && activeTab === "carreras-exec-admin" && <CarrerasEjecutivasAdmin />}
          </div>

          {/* Sidebar - Mantiene el estilo de tarjeta blanca con borde sutil */}
          <div
            id="sidebar-admin"
            style={{
              background: "white",
              borderRadius: "24px",
              padding: "25px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
              border: "1px solid rgba(212,175,55,0.1)",
              height: "fit-content",
              position: "sticky",
              top: "110px",
            }}
          >
            <h3
              style={{
                fontSize: "1.3rem",
                fontWeight: 700,
                color: "#5A0C28",
                margin: "0 0 5px",
                paddingBottom: "10px",
                borderBottom: "1px solid rgba(212,175,55,0.2)",
              }}
            >
              Detalles
            </h3>
            <div
              style={{
                color: "#6b7280",
                fontSize: "0.9rem",
                marginBottom: "20px",
              }}
              className="sidebar-subtitle"
            >
              Selecciona un registro para ver los detalles
            </div>
            <div
              className="glossary-content"
              style={{
                maxHeight: "400px",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  padding: "12px 0",
                  borderBottom: "1px solid rgba(0,0,0,0.05)",
                }}
              >
                <strong style={{ color: "#5A0C28" }}>Estado:</strong>
                <div style={{ marginTop: "4px", color: "#374151" }}>-</div>
              </div>
              <div
                style={{
                  padding: "12px 0",
                }}
              >
                <strong style={{ color: "#5A0C28" }}>Información:</strong>
                <div style={{ marginTop: "4px", color: "#374151" }}>
                  Seleccione un registro para ver más detalles
                </div>
              </div>
            </div>
            <div
              id="sidebar-actions"
              style={{
                marginTop: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          color: "#6b7280",
          fontSize: "0.9rem",
          borderTop: "1px solid rgba(212,175,55,0.1)",
          background: "white",
        }}
      >
        © 2026 Red Educativa México — Panel de administración
      </footer>
    </>
  );
}