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

  const { login, user } = useAuth();
  const navigate = useNavigate();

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
    <div className="login-container">
      {/* Botón Volver al Inicio */}
      <Link to="/" className="back-home">
        <i className="fas fa-arrow-left"></i>
        <span>Volver al Inicio</span>
      </Link>

      <div className="login-wrapper">
        {/* Lado Izquierdo - Visual */}
        <div className="login-visual">
          <div className="visual-content">
            <i className="fas fa-graduation-cap"></i>
            <h2>Bienvenido de nuevo</h2>
            <p>
              Accede al panel administrativo de Red Educativa México para gestionar contenidos y 
              procesos académicos de manera segura y eficiente.
            </p>
          </div>
        </div>

        {/* Lado Derecho - Formulario */}
        <div className="login-section">
          {/* Header del Login */}
          <div className="login-header">
            <img
              src="./src/assets/images/llgo_red.png"
              alt="Logo Red Educativa México"
            />
            <h3>Panel Administrativo</h3>
            <p>Ingresa tus credenciales para continuar</p>
          </div>

          {/* Mensaje de Error */}
          {error && (
            <div className="error-message show">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                type="email"
                id="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <div className="password-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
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

          {/* Información de Ayuda */}
          <div className="login-footer">
            <div className="demo-credentials">
              <p>
                <strong>Demo:</strong> admin@admin.com / 123456
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}