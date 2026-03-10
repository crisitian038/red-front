import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../assets/styles/global.css";

export default function ErrorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Detectar si es error de conexión, offline o 404
  const isOffline = !navigator.onLine;
  const isConnectionError = !isOffline && window.__API_ERROR__ === "No hay conexión con el servidor";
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

      {/* Error Card */}
      <div
        style={{
          background: "white",
          borderRadius: "32px",
          padding: isMobile ? "40px 25px" : "60px 50px",
          width: "100%",
          maxWidth: "600px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.3)",
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          border: "1px solid rgba(212,175,55,0.2)",
        }}
      >
        {/* Icono decorativo con círculo */}
        <div
          style={{
            width: "100px",
            height: "100px",
            margin: "0 auto 25px",
            background: "rgba(212,175,55,0.1)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "3px solid #D4AF37",
            animation: "pulse 2s infinite",
          }}
        >
          <i
            className={`fas ${isConnectionError ? "fa-wifi" : "fa-exclamation-triangle"}`}
            style={{
              fontSize: "3rem",
              color: "#8c1d40",
            }}
          ></i>
        </div>

        {/* Título con doble línea */}
        <h1
          style={{
            fontSize: isConnectionError
              ? isMobile
                ? "1.8rem"
                : "2.2rem"
              : isMobile
              ? "2.5rem"
              : "3.5rem",
            color: "#5A0C28",
            margin: "0 0 10px",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            position: "relative",
            paddingBottom: "20px",
          }}
        >
          {isConnectionError ? "Error de conexión" : `Error ${errorCode}`}
          <span
            style={{
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "80px",
              height: "4px",
              background: "#D4AF37",
              borderRadius: "4px",
            }}
          ></span>
          <span
            style={{
              position: "absolute",
              bottom: "-4px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "40px",
              height: "8px",
              borderRadius: "4px",
            }}
          ></span>
        </h1>

        {/* Badge con código (si no es conexión) */}
        {!isConnectionError && (
          <div
            style={{
              display: "inline-block",
              background: "#D4AF37",
              color: "#5A0C28",
              padding: "6px 20px",
              borderRadius: "40px",
              fontSize: "0.9rem",
              fontWeight: 700,
              marginBottom: "15px",
              border: "1px solid rgba(90,12,40,0.2)",
            }}
          >
            Código {errorCode}
          </div>
        )}

        {/* Mensaje principal */}
        <p
          style={{
            fontSize: isMobile ? "1rem" : "1.2rem",
            color: "#374151",
            margin: "0 0 10px",
            fontWeight: 600,
          }}
        >
          {isOffline
            ? "No tienes conexión a internet"
            : isConnectionError
            ? "No se pudo conectar con el servidor"
            : errorMessage}
        </p>

        {/* Descripción */}
        <p
          style={{
            fontSize: isMobile ? "0.9rem" : "1rem",
            color: "#6b7280",
            margin: "0 0 35px",
            lineHeight: 1.6,
          }}
        >
          {isOffline
            ? "Revisa tu conexión de internet e intenta nuevamente."
            : isConnectionError
            ? "Por favor, verifica que el servidor esté funcionando en http://localhost:8081 e intenta de nuevo."
            : "La página que intentas acceder no existe o ya no está disponible."}        </p>

        {/* Botones de Acción */}
        <div
          style={{
            display: "flex",
            gap: isMobile ? "12px" : "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Botón Reintentar (dorado) */}
          <button
            onClick={() => window.location.reload()}
            style={{
              background: "#D4AF37",
              color: "#5A0C28",
              border: "none",
              padding: isMobile ? "14px 28px" : "16px 36px",
              fontSize: "1rem",
              fontWeight: 700,
              borderRadius: "40px",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              boxShadow: "0 8px 16px rgba(212,175,55,0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#C99B2E";
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#D4AF37";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)";
            }}
          >
            <i className="fas fa-redo-alt"></i>
            Reintentar
          </button>

          {/* Botón Ir al Inicio (outline vino) */}
          <button
            onClick={() => navigate("/")}
            style={{
              background: "transparent",
              color: "#5A0C28",
              border: "2px solid #5A0C28",
              padding: isMobile ? "14px 28px" : "16px 36px",
              fontSize: "1rem",
              fontWeight: 700,
              borderRadius: "40px",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#5A0C28";
              e.currentTarget.style.color = "white";
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 12px 20px rgba(90,12,40,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#5A0C28";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <i className="fas fa-home"></i>
            Ir al Inicio
          </button>
        </div>

        {/* Información Técnica (Solo en desarrollo) */}
        {import.meta.env.DEV && (
          <div
            style={{
              marginTop: "35px",
              padding: "20px",
              backgroundColor: "#f3f4f6",
              borderRadius: "16px",
              textAlign: "left",
              fontSize: "0.85rem",
              color: "#374151",
              maxHeight: "120px",
              overflow: "auto",
              border: "1px solid rgba(212,175,55,0.2)",
            }}
          >
            <strong style={{ color: "#5A0C28" }}>Ruta actual:</strong> {location.pathname}
            <br />
            <strong style={{ color: "#5A0C28" }}>Error:</strong>{" "}
            {isConnectionError
              ? "Servidor no disponible"
              : `${errorCode} - ${errorMessage}`}
          </div>
        )}
      </div>

      {/* Animación de pulso */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(212,175,55,0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(212,175,55,0);
          }
        }
      `}</style>
    </div>
  );
}