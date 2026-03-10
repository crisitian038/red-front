import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../../components/SharedHeader";
import SharedFooter from "../../../components/SharedFooter";
import InscripcionModal from "../../../components/InscripcionModal";
import ChatBot from "../../../components/ChatBot";
import "../../../assets/styles/global.css";
import imagenPrueba from "../../../assets/images/prueba3.jpg";

export default function InglesPage() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [inscripcionOpen, setInscripcionOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* Botón fijo de volver (ahora con top ajustado para móvil) */}
      <Link
        to="/oferta-educativa"
        style={{
          position: "fixed",
          top: isMobile ? "120px" : "140px",
          left: isMobile ? "10px" : "20px",
          zIndex: 999,
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(90, 12, 40, 0.9)",
          color: "white",
          padding: isMobile ? "8px 16px" : "10px 22px",
          borderRadius: "40px",
          textDecoration: "none",
          fontSize: isMobile ? "0.9rem" : "1rem",
          fontWeight: 600,
          backdropFilter: "blur(8px)",
          border: "1px solid #D4AF37",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#5A0C28";
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(90, 12, 40, 0.9)";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
        }}
      >
        <i className="fas fa-arrow-left"></i> Volver a Oferta Educativa
      </Link>

      {/* HERO */}
      <section
        style={{
          background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
          color: "white",
          padding: isMobile ? "60px 20px" : "80px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: isMobile ? "300px" : "500px",
            height: isMobile ? "300px" : "500px",
            background: "rgba(212,175,55,0.1)",
            borderRadius: "50%",
            top: "-150px",
            right: "-150px",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: isMobile ? "250px" : "400px",
            height: isMobile ? "250px" : "400px",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "50%",
            bottom: "-100px",
            left: "-100px",
            filter: "blur(50px)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: isMobile ? "2rem" : "3rem",
              fontWeight: 800,
              marginBottom: "1rem",
              textShadow: "0 4px 12px rgba(0,0,0,0.3)",
              color: "#ffffff",
            }}
          >
            English For Life School
          </h1>
          <p
            style={{
              fontSize: isMobile ? "1rem" : "1.2rem",
              maxWidth: "700px",
              margin: "0 auto",
              opacity: 0.95,
              color: "#f0f0f0",
            }}
          >
            Certificación de Inglés A1 a C1. Avalado por la Universidad de Cambridge.
          </p>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section style={{ padding: isMobile ? "40px 20px" : "60px 20px", background: "#fafafc" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            background: "white",
            borderRadius: "32px",
            padding: isMobile ? "30px 20px" : "50px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
          }}
        >
          <h2
            style={{
              fontSize: isMobile ? "1.8rem" : "2rem",
              fontWeight: 700,
              color: "#5A0C28",
              marginBottom: "30px",
              textAlign: "center",
            }}
          >
            Modelo de Enseñanza
          </h2>
          <p
            style={{
              fontSize: isMobile ? "1rem" : "1.2rem",
              textAlign: "center",
              color: "#374151",
              marginBottom: "30px",
            }}
          >
            Duración del programa: <strong>20 semanas</strong>, divididos en 5 módulos (4 semanas cada uno).
          </p>

          {/* Estrategias de aprendizaje */}
          <div
            style={{
              background: "#fafafc",
              padding: isMobile ? "20px" : "30px",
              borderRadius: "24px",
              marginBottom: "40px",
            }}
          >
            <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" }}>
              📘 Estrategias de aprendizaje
            </h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
     <li
  style={{
    marginBottom: "15px",
    display: "flex",
    alignItems: "flex-start",
    gap: "10px"
  }}
>
  <i
    className="fas fa-check-circle"
    style={{
      color: "#D4AF37",
      fontSize: "1.2rem",
      flexShrink: 0,
      marginTop: "3px"
    }}
  ></i>

  <span style={{ lineHeight: "1.5" }}>
    <strong>Sesiones en vivo:</strong> 1 hora diaria, 5 días a la semana (lunes a viernes).
  </span>
</li>
              <li
  style={{
    marginBottom: "15px",
    display: "flex",
    alignItems: "flex-start",
    gap: "10px"
  }}
>
  <i
    className="fas fa-check-circle"
    style={{
      color: "#D4AF37",
      fontSize: "1.2rem",
      flexShrink: 0,
      marginTop: "3px"
    }}
  ></i>

  <span style={{ lineHeight: "1.5" }}>
    <strong>Plataforma LSM:</strong> Acceso a material del curso, conexión a sesiones, actividades complementarias,
    resolución de dudas, videos y actividades resumen.
  </span>
</li>
            </ul>
          </div>

          <div style={{ textAlign:'center', marginBottom: '40px' }}>
            <img src={imagenPrueba} alt="ingles"
            style={{ 
              maxWidth: '100%',
              borderRadius: '24px',
              boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
              border: '1px solid rgba(212,175,55,0.2)',

            }}
             />

          </div>

          {/* Documentación necesaria */}
          <div
            style={{
              background: "#fafafc",
              padding: isMobile ? "25px" : "40px",
              borderRadius: "28px",
              marginBottom: "40px",
              boxShadow: "0 15px 40px rgba(0,0,0,0.05)",
              border: "1px solid rgba(212,175,55,0.15)",
            }}
          >
            <h3
              style={{
                color: "#5A0C28",
                fontSize: isMobile ? "1.3rem" : "1.5rem",
                fontWeight: 800,
                marginBottom: "15px",
                letterSpacing: "0.5px",
                textAlign: isMobile ? "center" : "left",
              }}
            >
              Documentos para certificado de inglés
            </h3>
            <p
              style={{
                marginBottom: "30px",
                color: "#4B5563",
                fontSize: "1rem",
                lineHeight: "1.6",
                textAlign: isMobile ? "center" : "left",
              }}
            >
              Para el proceso de certificación de inglés, deberá contar con la siguiente documentación.
              Favor de tenerla preparada para agilizar su trámite.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
                gap: "20px",
                maxWidth: isMobile ? "100%" : "80%",
                margin: "0 auto",
              }}
            >
              {["INE", "CURP"].map((act, i) => (
                <div
                  key={i}
                  style={{
                    background: "white",
                    border: "1px solid #D4AF37",
                    padding: "18px 20px",
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: isMobile ? "flex-start" : "center",
                    gap: "12px",
                    fontWeight: 600,
                    color: "#5A0C28",
                    transition: "all 0.3s ease",
                    cursor: "default",
                    width: "100%",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(90,12,40,0.15)";
                    e.currentTarget.style.background = "#fffdf6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.background = "white";
                  }}
                >
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      background: "#D4AF37",
                      borderRadius: "50%",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: "0.95rem", lineHeight: "1.4" }}>{act}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Funciones de la plataforma */}
          <div
            style={{
              background: "#fafafc",
              padding: isMobile ? "20px" : "30px",
              borderRadius: "24px",
              marginBottom: "40px",
            }}
          >
            <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" }}>
              🖥️ Funciones de la plataforma
            </h3>
            <ol style={{ paddingLeft: isMobile ? "20px" : "30px", textAlign: "left" }}>
              <li style={{ marginBottom: "10px" }}>
                Acceso al material del curso: Presentaciones, ejercicios, guías prácticas y recursos audiovisuales.
              </li>
              <li style={{ marginBottom: "10px" }}>Medio de Conexión a las sesiones en vivo.</li>
              <li style={{ marginBottom: "10px" }}>
                Actividades complementarias: Ejercicios interactivos y prácticos para reforzar lo visto en clase.
              </li>
              <li style={{ marginBottom: "10px" }}>
                Resolución de dudas: Medio de comunicación formal entre los estudiantes y el docente.
              </li>
              <li style={{ marginBottom: "10px" }}>
                Videos y actividades resumen: Material audiovisual acompañado de breves actividades prácticas relacionadas.
              </li>
            </ol>
          </div>

          {/* Botón de inscripción */}
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <button
              onClick={() => setInscripcionOpen(true)}
              style={{
                background: "#D4AF37",
                color: "#5A0C28",
                padding: isMobile ? "10px 24px" : "12px 28px",
                borderRadius: "40px",
                border: "none",
                fontWeight: 700,
                fontSize: isMobile ? "1rem" : "1.2rem",
                cursor: "pointer",
                boxShadow: "0 8px 16px rgba(212,175,55,0.3)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C99B2E";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#D4AF37";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <i className="fas fa-pencil-alt"></i> Inscribirme
            </button>
          </div>
        </div>
      </section>

      {inscripcionOpen && (
        <InscripcionModal
          carrera={{ titulo: "English For Life School" }}
          programaTipo="ingles"
          minAge={25}
          onClose={() => setInscripcionOpen(false)}
        />
      )}

      <ChatBot />
      <SharedFooter />
    </div>
  );
}