import { useState, useEffect } from "react";
import { useAuth } from "../../Auth/useAuth";
import { useNavigate, Link } from "react-router-dom";
import "../../assets/styles/global.css";
import "../../assets/styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (user) {
      navigate("/admin");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("❌ Credenciales incorrectas. Verifica tu correo y contraseña.");
      } else if (err.message === "Network Error") {
        setError("❌ No hay conexión con el servidor. Verifica que esté activo en http://localhost:8080");
      } else {
        setError(err.response?.data?.message || "❌ Error al iniciar sesión. Intenta de nuevo.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #5A0C28 0%, #9D2449 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: isMobile ? "20px" : "30px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Elementos decorativos de fondo */}
      <div
        style={{
          position: "absolute",
          width: isMobile ? "300px" : "500px",
          height: isMobile ? "300px" : "500px",
          background: "rgba(212, 175, 55, 0.1)",
          borderRadius: "50%",
          top: "-150px",
          right: "-150px",
          filter: "blur(60px)",
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          width: isMobile ? "250px" : "400px",
          height: isMobile ? "250px" : "400px",
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "50%",
          bottom: "-100px",
          left: "-100px",
          filter: "blur(50px)",
        }}
      ></div>

      {/* Botón Volver al Inicio */}
      <Link
        to="/"
        style={{
          position: "absolute",
          top: isMobile ? "20px" : "30px",
          left: isMobile ? "20px" : "30px",
          background: "rgba(255,255,255,0.15)",
          color: "white",
          textDecoration: "none",
          padding: isMobile ? "8px 16px" : "10px 20px",
          borderRadius: "40px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontWeight: 600,
          fontSize: isMobile ? "0.85rem" : "0.95rem",
          backdropFilter: "blur(4px)",
          border: "1px solid rgba(255,255,255,0.2)",
          transition: "all 0.2s",
          zIndex: 2,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(212,175,55,0.3)";
          e.currentTarget.style.borderColor = "#D4AF37";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.15)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
        }}
      >
        <i className="fas fa-arrow-left"></i>
        <span>Volver al Inicio</span>
      </Link>

      {/* Contenedor principal de login */}
      <div
        style={{
          background: "white",
          borderRadius: "32px",
          maxWidth: "1100px",
          width: "100%",
          boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
          overflow: "hidden",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Lado izquierdo - Visual (se oculta en móvil si se desea, o se muestra arriba) */}
        {!isMobile && (
          <div
            style={{
              background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
              padding: "60px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              color: "white",
            }}
          >
            <div
              style={{
                width: "120px",
                height: "120px",
                background: "rgba(212,175,55,0.2)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "30px",
                border: "3px solid #D4AF37",
              }}
            >
              <i className="fas fa-graduation-cap" style={{ fontSize: "3rem", color: "#D4AF37" }}></i>
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "15px", color: "white" }}>
              Bienvenido de nuevo
            </h2>
            <p style={{ color: "white", fontSize: "1rem", lineHeight: 1.6, opacity: 0.9, maxWidth: "350px" }}>
              Accede al panel administrativo de Red Educativa México para gestionar contenidos y
              procesos académicos de manera segura y eficiente.
            </p>
          </div>
        )}

        {/* Lado derecho - Formulario (siempre visible) */}
        <div
          style={{
            padding: isMobile ? "40px 25px" : "60px 50px",
            background: "white",
          }}
        >
          {/* Logo y título */}
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <img
              src="./src/assets/images/llgo_red.png"
              alt="Logo Red Educativa México"
              style={{ height: isMobile ? "50px" : "60px", marginBottom: "15px" }}
            />
            <h3
              style={{
                fontSize: isMobile ? "1.5rem" : "1.8rem",
                fontWeight: 700,
                color: "#5A0C28",
                marginBottom: "5px",
              }}
            >
              Panel Administrativo
            </h3>
            <p style={{ color: "#6b7280", fontSize: isMobile ? "0.9rem" : "0.95rem" }}>
              Ingresa tus credenciales para continuar
            </p>
          </div>

          {/* Mensaje de Error */}
          {error && (
            <div
              style={{
                backgroundColor: "#ffe9e9",
                borderLeft: "6px solid #c62828",
                borderRadius: "16px",
                padding: "16px 20px",
                marginBottom: "25px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#8b1e1e",
                fontWeight: 500,
                fontSize: isMobile ? "0.9rem" : "1rem",
              }}
            >
              <i className="fas fa-exclamation-circle" style={{ fontSize: "1.5rem", color: "#c62828" }}></i>
              <span>{error}</span>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                  color: "#5A0C28",
                  fontSize: isMobile ? "0.9rem" : "1rem",
                }}
              >
                Correo Electrónico
              </label>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                style={{
                  width: "100%",
                  padding: isMobile ? "12px 14px" : "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s",
                  backgroundColor: loading ? "#f5f5f5" : "white",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#D4AF37";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                  color: "#5A0C28",
                  fontSize: isMobile ? "0.9rem" : "1rem",
                }}
              >
                Contraseña
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  style={{
                    width: "100%",
                    padding: isMobile ? "12px 14px" : "14px 16px",
                    fontSize: "1rem",
                    border: "1px solid #e0e0e0",
                    borderRadius: "16px",
                    outline: "none",
                    transition: "border 0.2s, box-shadow 0.2s",
                    paddingRight: "50px",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#D4AF37";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e0e0e0";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    color: "#9D2449",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "5px",
                  }}
                >
                  <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#ccc" : "#D4AF37",
                border: "none",
                color: "#5A0C28",
                padding: isMobile ? "14px 18px" : "16px 20px",
                fontSize: "1rem",
                fontWeight: 700,
                borderRadius: "40px",
                cursor: loading ? "default" : "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                width: "100%",
                boxShadow: loading ? "none" : "0 8px 16px rgba(212,175,55,0.25)",
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.background = "#C99B2E";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)";
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.background = "#D4AF37";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)";
                }
              }}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt"></i>
                  Entrar al Panel
                </>
              )}
            </button>
          </form>

          {/* Bloque de demo eliminado según solicitud */}
        </div>
      </div>
    </div>
  );
}