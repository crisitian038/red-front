import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../../components/SharedHeader";
import SharedFooter from "../../../components/SharedFooter";
import InscripcionModal from "../../../components/InscripcionModal";
import "../../../assets/styles/global.css";
import ChatBot from "../../../components/ChatBot";
import imagenPruba from "../../../assets/images/prueba3.jpg";

export default function BachilleratoPage() {
  const [inscripcionOpen, setInscripcionOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* Hero (sin cambios) */}
      <section style={{
        background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
        color: "white",
        padding: isMobile ? "60px 20px" : "80px 20px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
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

        <div style={{ position: "absolute", width: isMobile ? "300px" : "500px", height: isMobile ? "300px" : "500px", background: "rgba(212,175,55,0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", width: isMobile ? "250px" : "400px", height: isMobile ? "250px" : "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ fontSize: isMobile ? "2.2rem" : "3rem", fontWeight: 800, marginBottom: "1rem", textShadow: "0 4px 12px rgba(0,0,0,0.3)", color: "#ffffff" }}>
            Bachillerato 
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.2rem", maxWidth: "700px", margin: "0 auto", opacity: 0.95, color: "#f0f0f0" }}>
            Formación académica sólida con enfoque en competencias digitales y tecnológicas.
          </p>
        </div>
      </section>

      <section style={{ padding: isMobile ? "40px 20px" : "60px 20px", background: "#fafafc" }}>
        <div style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "white",
          borderRadius: isMobile ? "24px" : "32px",
          padding: isMobile ? "30px 20px" : "50px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.05)"
        }}>
          <p style={{ fontSize: isMobile ? "1.1rem" : "1.2rem", lineHeight: 1.8, color: "#374151", marginBottom: "30px" }}>
            El Bachillerato IMPE ofrece una formación académica sólida, alineada al Marco Curricular Común, con un enfoque innovador en competencias digitales y tecnológicas, preparando a las y los estudiantes para los retos académicos y profesionales del siglo XXI.
          </p>

          {/* 🔹 IMAGEN AGREGADA AQUÍ 🔹 */}
{/* 🔹 IMAGEN AGREGADA AQUÍ 🔹 */}
<div style={{ textAlign: 'center', marginBottom: '40px' }}>
  <img
    src={imagenPruba} // Ruta corregida
    alt="Bachillerato IMPE"
    style={{
      maxWidth: '100%',
      borderRadius: '24px',
      boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
      border: '1px solid rgba(212,175,55,0.2)'
    }}
  />
</div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: isMobile ? "20px" : "30px",
            marginBottom: "40px"
          }}>
            {/* ... resto del contenido (sin cambios) ... */}
            <div style={{ background: "#fafafc", padding: isMobile ? "20px" : "25px", borderRadius: "20px" }}>
              <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.3rem" : "1.5rem", fontWeight: 700, marginBottom: "15px" }}>📘 Plan de Estudios</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "10px", display: "flex", gap: "10px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", flexShrink: 0 }}></i> Organización académica por cuatrimestres.</li>
                <li style={{ marginBottom: "10px", display: "flex", gap: "10px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", flexShrink: 0 }}></i> Formación integral en áreas básicas, científicas, humanísticas y tecnológicas.</li>
                <li style={{ marginBottom: "10px", display: "flex", gap: "10px", fontSize: isMobile ? "0.95rem" : "1rem" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", flexShrink: 0 }}></i> Desarrollo de habilidades cognitivas, digitales y socioemocionales.</li>
              </ul>
            </div>
            <div style={{ background: "#fafafc", padding: isMobile ? "20px" : "25px", borderRadius: "20px" }}>
              <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.3rem" : "1.5rem", fontWeight: 700, marginBottom: "15px" }}>⏰ Horario Escolar</h3>
              <p style={{ fontSize: isMobile ? "1rem" : "1.1rem", fontWeight: 600, color: "#374151" }}>Lunes a viernes · 9:00 a 14:00 horas</p>
            </div>
          </div>

          {/* ... el resto del contenido continúa igual ... */}
          <div style={{
            background: "#fafafc",
            padding: isMobile ? "20px" : "30px",
            borderRadius: "24px",
            marginBottom: "40px"
          }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.6rem" : "1.8rem", fontWeight: 700, marginBottom: "20px" }}>💻 Especializaciones Tecnológicas</h3>
            <p style={{ marginBottom: "20px", color: "#374151", fontSize: isMobile ? "0.95rem" : "1rem" }}>Durante su trayectoria académica, el estudiantado puede fortalecer su perfil mediante especialización en:</p>
            <div style={{ display: "flex", gap: isMobile ? "10px" : "15px", flexWrap: "wrap" }}>
              {["Programación", "Análisis y manejo de Datos", "Ciberseguridad", "Inteligencia Artificial (IA)"].map((esp, i) => (
                <span key={i} style={{ background: "#D4AF37", color: "#5A0C28", padding: isMobile ? "6px 14px" : "8px 20px", borderRadius: "40px", fontWeight: 600, fontSize: isMobile ? "0.9rem" : "1rem" }}>{esp}</span>
              ))}
            </div>
          </div>

          <div style={{
            background: "#fafafc",
            padding: isMobile ? "20px" : "30px",
            borderRadius: "24px",
            marginBottom: "40px"
          }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.6rem" : "1.8rem", fontWeight: 700, marginBottom: "20px" }}>🎯 Actividades Extracurriculares</h3>
            <p style={{ marginBottom: "20px", color: "#374151", fontSize: isMobile ? "0.95rem" : "1rem" }}>Complementamos la formación académica con actividades que impulsan el talento, la creatividad y el pensamiento estratégico:</p>
            <div style={{ display: "flex", gap: isMobile ? "10px" : "15px", flexWrap: "wrap" }}>
              {["Música", "Ajedrez", "Robótica", "Inglés"].map((act, i) => (
                <span key={i} style={{ background: "white", border: "1px solid #D4AF37", color: "#5A0C28", padding: isMobile ? "6px 14px" : "8px 20px", borderRadius: "40px", fontWeight: 600, fontSize: isMobile ? "0.9rem" : "1rem" }}>{act}</span>
              ))}
            </div>
          </div>

          <div style={{
            background: "#fafafc",
            padding: isMobile ? "30px 20px" : "40px",
            borderRadius: "28px",
            marginBottom: "40px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.05)",
            border: "1px solid rgba(212,175,55,0.15)"
          }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.8rem" : "2rem", fontWeight: 800, marginBottom: "15px", letterSpacing: "0.5px" }}>
              Documentación Necesaria
            </h3>
            <p style={{ marginBottom: "30px", color: "#4B5563", fontSize: isMobile ? "0.95rem" : "1rem", lineHeight: "1.6" }}>
              Una vez sea contactado para su registro, se le pedirá la siguiente documentación. Favor de tenerla lista.
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "15px"
            }}>
              {[
                "HOJA DE DATOS DE LOS PADRES O TUTORES LEGALES",
                "ACTA DE NACIMIENTO",
                "CURP",
                "CERTIFICADO DE SECUNDARIA"
              ].map((act, i) => (
                <div key={i} style={{
                  background: "white",
                  border: "1px solid #D4AF37",
                  padding: isMobile ? "14px 16px" : "18px 20px",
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

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: isMobile ? "1.6rem" : "1.8rem", fontWeight: 700, marginBottom: "15px" }}>Nuestro Compromiso</h3>
            <p style={{ fontSize: isMobile ? "1rem" : "1.2rem", color: "#374151", maxWidth: "700px", margin: "0 auto 30px" }}>
              Formar estudiantes competentes, críticos y preparados para continuar estudios superiores o integrarse con éxito a un entorno laboral cada vez más digitalizado.
            </p>
            <div style={{ textAlign: "center", marginTop: "30px"}}>
              <button
                onClick={() => setInscripcionOpen(true)}
                style={{
                  background: "#D4AF37",
                  color: "#5A0C28",
                  padding: isMobile ? "14px 28px" : "16px 40px",
                  borderRadius: "40px",
                  border: "none",
                  fontWeight: 700,
                  fontSize: isMobile ? "1.1rem" : "1.2rem",
                  cursor: "pointer",
                  boxShadow: "0 8px 16px rgba(212,175,55,0.3)",
                  width: isMobile ? "100%" : "auto",
                  maxWidth: "400px",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#C99B2E"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <i className="fas fa-pencil-alt"></i> Inscribirme ahora
              </button>
            </div>
          </div>
        </div>
      </section>

      {inscripcionOpen && (
        <InscripcionModal
          carrera={{ titulo: "Bachillerato General" }}
          programaTipo="bachillerato"
          minAge={18}
          onClose={() => setInscripcionOpen(false)}
        />
      )}
      <ChatBot />
      
      <SharedFooter />
    </div>
  );
}