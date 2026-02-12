import { useNavigate, useLocation } from "react-router-dom";
import "../../assets/styles/global.css";

export default function ErrorPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Detectar si es error de conexión o 404
  const isConnectionError = window.__API_ERROR__ === "No hay conexión con el servidor";
  const errorCode = location.state?.status || 404;
  const errorMessage = location.state?.message || "Página no encontrada";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #5A0C28 0%, #9D2449 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Elementos decorativos de fondo */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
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
          width: "400px",
          height: "400px",
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "50%",
          bottom: "-100px",
          left: "-100px",
          filter: "blur(50px)",
        }}
      ></div>

      {/* Error Card */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          borderRadius: "16px",
          padding: "50px 40px",
          width: "100%",
          maxWidth: "500px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          position: "relative",
          zIndex: 1,
          textAlign: "center",
        }}
      >
        {/* Icono de Error */}
        <div
          style={{
            fontSize: "64px",
            marginBottom: "20px",
            animation: "pulse 2s infinite",
          }}
        >
          {isConnectionError ? "🌐" : "⚠️"}
        </div>

        {/* Código de Error */}
        <h1
          style={{
            fontSize: isConnectionError ? "2.5rem" : "4rem",
            color: "#9D2449",
            margin: "0 0 10px",
            fontWeight: "800",
          }}
        >
          {isConnectionError ? "ERROR DE CONEXIÓN" : `Error ${errorCode}`}
        </h1>

        {/* Mensaje de Error */}
        <p
          style={{
            fontSize: "1.2rem",
            color: "#5A0C28",
            margin: "0 0 10px",
            fontWeight: "600",
          }}
        >
          {isConnectionError
            ? "No se pudo conectar con el servidor"
            : errorMessage}
        </p>

        {/* Descripción */}
        <p
          style={{
            fontSize: "0.95rem",
            color: "#6b7280",
            margin: "0 0 30px",
            lineHeight: "1.6",
          }}
        >
          {isConnectionError
            ? "Por favor, verifica que el servidor esté funcionando en http://localhost:8080 e intenta de nuevo."
            : "La página que intentas acceder no existe o ya no está disponible."}
        </p>

        {/* Botones de Acción */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => window.location.reload()}
            style={{
              backgroundColor: "#9D2449",
              color: "white",
              border: "none",
              padding: "12px 30px",
              fontSize: "1rem",
              fontWeight: "600",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#5A0C28";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 15px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#9D2449";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            <i className="fas fa-refresh"></i>
              Reintentar
          </button>

          <button
            onClick={() => navigate("/")}
            style={{
              backgroundColor: "transparent",
              color: "#9D2449",
              border: "2px solid #9D2449",
              padding: "10px 28px",
              fontSize: "1rem",
              fontWeight: "600",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#9D2449";
              e.target.style.color = "white";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 15px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#9D2449";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          ><i className="fas fa-home"></i>
             Ir al Inicio
          </button>
        </div>

        {/* Información Técnica (Solo en desarrollo) */}
        {import.meta.env.DEV && (
          <div
            style={{
              marginTop: "30px",
              padding: "15px",
              backgroundColor: "#f3f4f6",
              borderRadius: "8px",
              textAlign: "left",
              fontSize: "0.85rem",
              color: "#374151",
              maxHeight: "100px",
              overflow: "auto",
            }}
          >
            <strong>Ruta actual:</strong> {location.pathname}
            <br />
            <strong>Error:</strong>{" "}
            {isConnectionError
              ? "Servidor no disponible"
              : `${errorCode} ${errorMessage}`}
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  );
}
