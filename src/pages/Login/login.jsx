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
    if (user) navigate("/admin");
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
        setError("❌ Credenciales incorrectas.");
      } else if (err.message === "Network Error") {
        setError("❌ No hay conexión con el servidor.");
      } else {
        setError("❌ Error al iniciar sesión.");
      }

    } finally {
      setLoading(false);
    }
  };

  const icons = [
    "fa-graduation-cap",
    "fa-book",
    "fa-laptop",
    "fa-pen",
    "fa-chart-line",
    "fa-brain",
  ];

  const [floatingIcons] = useState(() =>
  Array.from({ length: 20 }).map(() => ({
    icon: icons[Math.floor(Math.random() * icons.length)],
    size: 20 + Math.random() * 40,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 15 + Math.random() * 10
  }))
);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "20px",
      }}
    >

      {/* ICONOS FLOTANTES */}
{floatingIcons.map((iconData, i) => {
          const icon = icons[Math.floor(Math.random() * icons.length)];

        return (
          <i
  key={i}
  className={`fas ${iconData.icon}`}
  style={{
    position: "absolute",
    fontSize: `${iconData.size}px`,
    color: "rgba(90,12,40,0.12)",
    left: `${iconData.left}%`,
    top: `${iconData.top}%`,
    animation: `floatIcon ${iconData.duration}s infinite ease-in-out`,
  }}
/>
        );
      })}

      {/* CONTENEDOR PRINCIPAL */}
      <div
        style={{
          width: "100%",
          maxWidth: "950px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          borderRadius: "26px",
          overflow: "hidden",
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(0,0,0,0.05)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.15)",
          zIndex: 2,
        }}
      >

        {/* LADO IZQUIERDO */}
        <div
          style={{
            padding: "60px 40px",
            background: "linear-gradient(135deg,#5A0C28,#8c1d40)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >

          <img
            src="./src/assets/images/llgo_red.png"
            alt="logo"
            style={{
              height: "70px",
              marginBottom: "25px",
              filter: "brightness(0) invert(1)",
            }}
          />

          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              marginBottom: "15px",
              color: "#fff",
            }}
          >
            Red Educativa México
          </h2>

          <p
            style={{
              opacity: 0.9,
              lineHeight: 1.6,
              maxWidth: "300px",
              color: "#f0f0f0",
            }}
          >
            Plataforma administrativa para la gestión de contenidos,
            programas académicos y procesos educativos.
          </p>

          <div
            style={{
              marginTop: "30px",
              fontSize: "3rem",
              color: "#D4AF37",
            }}
          >
            <i className="fas fa-graduation-cap"></i>
          </div>

        </div>

        {/* LADO DERECHO LOGIN */}
        <div
          style={{
            padding: "60px 50px",
            background: "white",
          }}
        >

          <h3
            style={{
              fontSize: "1.7rem",
              fontWeight: 700,
              color: "#5A0C28",
              marginBottom: "10px",
            }}
          >
            Iniciar sesión
          </h3>

          <p style={{ color: "#777", marginBottom: "30px" }}>
            Ingresa tus credenciales para acceder al panel
          </p>

          {error && (
            <div
              style={{
                background: "#ffeaea",
                borderLeft: "5px solid #c62828",
                padding: "12px",
                borderRadius: "10px",
                marginBottom: "20px",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div style={{ marginBottom: "20px", position: "relative" }}>

              <i
                className="fas fa-envelope"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "12px",
                  transform: "translateY(-50%)",
                  color: "#999",
                }}
              />

              <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "14px 14px 14px 38px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  outline: "none",
                }}
              />
            </div>

            {/* PASSWORD */}
            <div style={{ marginBottom: "25px", position: "relative" }}>

              <i
                className="fas fa-lock"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "12px",
                  transform: "translateY(-50%)",
                  color: "#999",
                }}
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "14px 40px 14px 38px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  outline: "none",
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  color: "#5A0C28",
                }}
              >
                <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
              </button>

            </div>

            {/* BOTON */}
{/* BOTON */}
<button
  type="submit"
  disabled={loading}
  className="btn-login"
>
  {loading ? "Iniciando..." : "Entrar al panel"}
</button>

          </form>

<div style={{ marginTop: "25px", textAlign: "center" }}>
  <Link
    to="/"
    className="btn-volver"
  >
    ← Volver al sitio
  </Link>
</div>

        </div>

      </div>

    </div>
  );
}