import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../assets/styles/global.css";

export default function OfflinePage() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
      {/* decorativos */}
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
            className="fas fa-wifi-slash"
            style={{
              fontSize: "3rem",
              color: "#8c1d40",
            }}
          ></i>
        </div>

        <h1
          style={{
            fontSize: isMobile ? "2.5rem" : "3.5rem",
            color: "#5A0C28",
            margin: "0 0 10px",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            position: "relative",
            paddingBottom: "20px",
          }}
        >
          Sin conexión a internet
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

        <p
          style={{
            fontSize: isMobile ? "1rem" : "1.2rem",
            color: "#374151",
            margin: "0 0 10px",
            fontWeight: 600,
          }}
        >
          Parece que has perdido conexión.
        </p>

        <p
          style={{
            fontSize: isMobile ? "0.9rem" : "1rem",
            color: "#6b7280",
            margin: "0 0 35px",
            lineHeight: 1.6,
          }}
        >
          Revisa tu red e intenta de nuevo.
        </p>

        <div
          style={{
            display: "flex",
            gap: isMobile ? "12px" : "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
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

      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(212,175,55,0.4);
          }
          50% {
            transform: scale(1.1);
            box-shadow: 0 0 0 20px rgba(212,175,55,0);
          }
        }
      `}</style>
    </div>
  );
}
