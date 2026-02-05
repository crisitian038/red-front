import { useState, useEffect } from "react";
import { useAuth } from "../../Auth/useAuth";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Contactos from "./Contactos/Contactos";
import Bachilleratos from "./bachillerato/Bachilleratos"; 
import Usuarios from "./Usuarios/Usuarios";
import Inscripciones from "./Inscripciones/Inscripciones";
import Carreras from "./Carreras/Carreras";
import Noticias from "./noticias/Noticias";
import "../../assets/styles/admin-design.css";

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("contactos");
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Verificar si el usuario es ADMIN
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
    // Cargar tema guardado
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
      {/* Elementos de fondo */}
      <div className="bg-element bg-element-1"></div>
      <div className="bg-element bg-element-2"></div>
      <div className="bg-element bg-element-3"></div>

      {/* Header */}
      <header className="admin-header">
        <div className="header-left">
          <img
            src="https://acuerdo286.org/wp-content/uploads/2025/01/cropped-cropped-RED_MEXICO_FINAL-logo-32x32.png"
            alt="Red Educativa México"
          />
          <div className="brand-container">
            <div className="brand">Red Educativa México</div>
            <small>Panel de Administración {isAdmin ? "👑" : ""}</small>
          </div>
        </div>

        <div className="header-right">
          <div className="user-indicator">
            <i className="fas fa-user-circle"></i>
            <span>{user?.email || "Usuario"}</span>
            <small className="user-role" style={{ marginLeft: "10px", fontSize: "0.8rem", color: "var(--muted)" }}>
              ({isAdmin ? "ADMIN" : "USER"})
            </small>
          </div>
          <button className="theme-toggle" onClick={handleThemeToggle} title="Cambiar tema">
            <i className={`fas fa-${isDarkTheme ? "sun" : "moon"}`}></i>
          </button>
          <button className="btn-logout" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Contenedor Principal */}
      <div className="admin-container">
        <div className="admin-grid">
          {/* Panel Principal */}
          <div className="admin-panel">
            {/* Tabs Principales */}
            <div className="main-tabs">
              {/* Tabs para todos */}
              <button
                className={`main-tab ${activeTab === "contactos" ? "active" : ""}`}
                onClick={() => setActiveTab("contactos")}
              >
                Contactos
              </button>
                <button
                className={`main-tab ${activeTab === "bachilleratos" ? "active" : ""}`}
                onClick={() => setActiveTab("bachilleratos")}
              >
                Bachilleratos
              </button>
              <button
                className={`main-tab ${activeTab === "inscripciones" ? "active" : ""}`}
                onClick={() => setActiveTab("inscripciones")}
              >
                Inscripciones
              </button>

              {/* Tabs solo para ADMIN */}
              {isAdmin && (
                <>
                  <button
                    className={`main-tab ${activeTab === "usuarios" ? "active" : ""}`}
                    onClick={() => setActiveTab("usuarios")}
                  >
                    Usuarios 👑
                  </button>
                   <button
                    className={`main-tab ${activeTab === "noticias" ? "active" : ""}`}
                    onClick={() => setActiveTab("noticias")}
                  >
                    Noticias 👑
                  </button>
                  <button
                    className={`main-tab ${activeTab === "carreras" ? "active" : ""}`}
                    onClick={() => setActiveTab("carreras")}
                  >
                    Carreras 👑
                  </button>
                </>
              )}
            </div>

            {/* Contenido por Tab */}
            {activeTab === "contactos" && <Contactos />}
            {activeTab === "inscripciones" && <Inscripciones />}
            {activeTab === "bachilleratos" && <Bachilleratos />}
            {isAdmin && activeTab === "usuarios" && <Usuarios />}
            {isAdmin && activeTab === "noticias" && <Noticias />}
            {isAdmin && activeTab === "carreras" && <Carreras />}
          </div>

          {/* Sidebar - Se renderizará desde los componentes */}
          <div className="sidebar-panel" id="sidebar-admin">
            <h3 className="sidebar-title">Detalles</h3>
            <div className="sidebar-subtitle">Selecciona un registro para ver los detalles</div>
            <div className="glossary-content">
              <div className="glossary-entry">
                <strong>Estado:</strong>
                <div className="content">-</div>
              </div>
              <div className="glossary-entry">
                <strong>Información:</strong>
                <div className="content">Seleccione un registro para ver más detalles</div>
              </div>
            </div>
            <div className="sidebar-actions" id="sidebar-actions">
              {/* Los botones se renderizarán desde los componentes */}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "20px", color: "var(--muted)", fontSize: "0.9rem", borderTop: "1px solid rgba(90, 10, 10, 0.1)", marginTop: "30px" }}>
        © 2026 Red Educativa México — Panel de administración
      </footer>
    </>
  );
}
