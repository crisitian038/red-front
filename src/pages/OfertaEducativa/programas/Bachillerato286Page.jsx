import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../../components/SharedHeader";
import SharedFooter from "../../../components/SharedFooter";
import InscripcionModal from "../../../components/InscripcionModal";
import "../../../assets/styles/global.css";
import ChatBot from "../../../components/ChatBot";
import imagenPrueba from "../../../assets/images/prueba3.jpg"; // Importamos la imagen

export default function Bachillerato286Page() {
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

      {/* Botón fijo de volver */}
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

      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
        color: "white",
        padding: isMobile ? "60px 20px" : "80px 20px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", width: isMobile ? "300px" : "500px", height: isMobile ? "300px" : "500px", background: "rgba(212,175,55,0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", width: isMobile ? "250px" : "400px", height: isMobile ? "250px" : "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ fontSize: isMobile ? "2rem" : "3rem", fontWeight: 800, marginBottom: "1rem", textShadow: "0 4px 12px rgba(0, 0, 0, 0.3)", color: "#ffffff" }}>
            Educaton
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.2rem", maxWidth: "700px", margin: "0 auto", opacity: 0.95, color: "#f0f0f0" }}>
            Tu prepa de un jalón. Modalidad 100% virtual o híbrida.
          </p>
        </div>
      </section>

      {/* Contenido del programa */}
      <section style={{ padding: isMobile ? "40px 20px" : "60px 20px", background: "#fafafc" }}>
        <div style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "white",
          borderRadius: isMobile ? "24px" : "32px",
          padding: isMobile ? "30px 20px" : "50px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.05)"
        }}>
          {/* Modalidades */}
          <div style={{ marginBottom: isMobile ? "30px" : "40px" }}>
            <h2 style={{ fontSize: isMobile ? "1.8rem" : "2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "20px" }}>Modalidades</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <div style={{ background: "#fafafc", padding: "20px", borderRadius: "20px" }}>
                <h3 style={{ color: "#5A0C28", fontSize: "1.4rem", fontWeight: 700, marginBottom: "10px" }}>100% Virtual</h3>
                <p style={{ fontSize: isMobile ? "0.95rem" : "1rem" }}>Sesiones en vivo lunes y martes. Acompañamiento constante. Duración: 8 semanas, 5 módulos (comunicación, humanidades, ciencias sociales, matemáticas, ciencias experimentales).</p>
              </div>
              <div style={{ background: "#fafafc", padding: "20px", borderRadius: "20px" }}>
                <h3 style={{ color: "#5A0C28", fontSize: "1.4rem", fontWeight: 700, marginBottom: "10px" }}>Híbrida</h3>
                <p style={{ fontSize: isMobile ? "0.95rem" : "1rem" }}>Modelo centrado en el estudiante, con flexibilidad académica y uso estratégico de TIC. Incluye sesiones docentes, fortalecimiento en Facebook Live, guías de estudio y cuestionarios "Hoy Aprendí".</p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <img
              src={imagenPrueba}
              alt="Bachillerato 286 - Educaton"
              style={{
                maxWidth: '100%',
                borderRadius: '24px',
                boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
                border: '1px solid rgba(212,175,55,0.2)'
              }}
            />
          </div>

          <div style={{ background: "#fafafc", padding: isMobile ? "20px" : "30px", borderRadius: "24px", marginBottom: isMobile ? "30px" : "40px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.4rem" : "1.5rem", fontWeight: 700, marginBottom: "20px" }}>🛠️ Herramientas de estudio</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", fontSize: "1.2rem", flexShrink: 0 }}></i> <strong>Fortalecimiento Académico:</strong> Sesiones virtuales por Facebook Live, lunes y martes, 9:30 a.m. y 7:00 p.m. (hora centro).</li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", fontSize: "1.2rem", flexShrink: 0 }}></i> <strong>Guías de estudio:</strong> 5 guías disponibles en plataforma u.impevirtual.mx.</li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", fontSize: "1.2rem", flexShrink: 0 }}></i> <strong>"Hoy Aprendí":</strong> Cuestionario de opción múltiple disponible hasta el sábado 11:59 p.m. de la semana correspondiente.</li>
            </ul>
          </div>

          {/* Plataformas institucionales */}
          <div style={{ background: "#fafafc", padding: isMobile ? "20px" : "30px", borderRadius: "24px", marginBottom: isMobile ? "30px" : "40px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.4rem" : "1.5rem", fontWeight: 700, marginBottom: "20px" }}>📱 Plataformas institucionales</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "12px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> <strong>u.impevirtual.mx:</strong> Perfil, programa, documentación, tickets, biblioteca, Speed 24/7.</li>
              <li style={{ marginBottom: "12px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> <strong>Facebook Live:</strong> Páginas oficiales IMPE y Educatón (Morelos).</li>
              <li style={{ marginBottom: "12px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> <strong>YouTube:</strong> Universidad Virtual IMPE (grabaciones).</li>
              <li style={{ marginBottom: "12px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> <strong>WhatsApp:</strong> Canal "Educatón: tu prepa de un jalón" para avisos.</li>
            </ul>
          </div>

          {/* Documentos requeridos */}
          <div style={{
            background: "#fafafc",
            padding: isMobile ? "30px 20px" : "40px",
            borderRadius: "28px",
            marginBottom: isMobile ? "30px" : "40px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.05)",
            border: "1px solid rgba(212,175,55,0.15)"
          }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.8rem" : "2rem", fontWeight: 800, marginBottom: "15px", letterSpacing: "0.5px" }}>
              Documentos para Bachillerato por Acuerdo 286
            </h3>
            <p style={{ marginBottom: "30px", color: "#4B5563", fontSize: isMobile ? "0.95rem" : "1rem", lineHeight: "1.6" }}>
              Para el proceso de certificación por Acuerdo 286, deberá contar con la siguiente documentación.
              Favor de tenerla preparada para agilizar su trámite.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "15px" }}>
              {[
                "Acta de nacimiento",
                "CURP",
                "Identificación oficial",
                "Certificado de Secundaria",
                "Fotografía"
              ].map((act, i) => (
                <div key={i} style={{
                  background: "white",
                  border: "1px solid #D4AF37",
                  padding: "16px 18px",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontWeight: 600,
                  color: "#5A0C28",
                  transition: "all 0.3s ease",
                  cursor: "default",
                  fontSize: isMobile ? "0.9rem" : "0.95rem"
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
                }}>
                  <div style={{ width: "10px", height: "10px", background: "#D4AF37", borderRadius: "50%" }} />
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Evaluación */}
          <div style={{ background: "#fafafc", padding: isMobile ? "20px" : "30px", borderRadius: "24px", marginBottom: "40px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.4rem" : "1.5rem", fontWeight: 700, marginBottom: "20px" }}>📝 Evaluación</h3>
            <p style={{ fontSize: isMobile ? "0.95rem" : "1rem" }}>La evaluación final consta de 50 preguntas por módulo, con un tiempo máximo de 5 horas. Se requiere asistencia mínima del 80%.</p>
          </div>

          {/* Botón de inscripción */}
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <button
              onClick={() => setInscripcionOpen(true)}
              style={{
                background: "#D4AF37",
                color: "#5A0C28",
                padding: isMobile ? "14px 30px" : "16px 40px",
                borderRadius: "40px",
                border: "none",
                fontWeight: 700,
                fontSize: isMobile ? "1.1rem" : "1.2rem",
                cursor: "pointer",
                boxShadow: "0 8px 16px rgba(212,175,55,0.3)",
                width: isMobile ? "100%" : "auto",
                maxWidth: "400px",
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
          carrera={{ titulo: "Bachillerato 286" }}
          programaTipo="bachillerato_286"
          minAge={18}
          onClose={() => setInscripcionOpen(false)}
        />
      )}

      <ChatBot />

      <SharedFooter />
    </div>
  );
}