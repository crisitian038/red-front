import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../../components/SharedHeader";
import SharedFooter from "../../../components/SharedFooter";
import InscripcionModal from "../../../components/InscripcionModal";
import "../../../assets/styles/global.css";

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

      {/* Hero con botón volver */}
      <section style={{
        background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
        color: "white",
        padding: "80px 20px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <Link
          to="/oferta-educativa"
          style={{
            position: "absolute",
            top: isMobile ? "10px" : "20px",
            left: isMobile ? "10px" : "20px",
            zIndex: 10,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "rgba(90, 12, 40, 0.8)",
            color: "white",
            padding: isMobile ? "6px 12px" : "10px 20px",
            borderRadius: "40px",
            textDecoration: "none",
            fontSize: isMobile ? "0.85rem" : "1rem",
            fontWeight: 600,
            backdropFilter: "blur(4px)",
            border: "1px solid #D4AF37",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#5A0C28";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(90, 12, 40, 0.8)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
          }}
        >
          <i className="fas fa-arrow-left"></i> Volver a Oferta Educativa
        </Link>

        <div style={{ position: "absolute", width: "500px", height: "500px", background: "rgba(212,175,55,0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", width: "400px", height: "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ fontSize: isMobile ? "2.2rem" : "3rem", fontWeight: 800, marginBottom: "1rem", textShadow: "0 4px 12px rgba(0,0,0,0.3)", color: "#ffffff" }}>
            Bachillerato 
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.2rem", maxWidth: "700px", margin: "0 auto", opacity: 0.95, color: "#f0f0f0" }}>
            Formación académica sólida con enfoque en competencias digitales y tecnológicas.
          </p>
        </div>
      </section>

      {/* Contenido (igual al que ya tenías) */}
      <section style={{ padding: "60px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", background: "white", borderRadius: "32px", padding: "50px", boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}>
          <p style={{ fontSize: "1.2rem", lineHeight: 1.8, color: "#374151", marginBottom: "30px" }}>
            El Bachillerato IMPE ofrece una formación académica sólida, alineada al Marco Curricular Común, con un enfoque innovador en competencias digitales y tecnológicas, preparando a las y los estudiantes para los retos académicos y profesionales del siglo XXI.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px", marginBottom: "40px" }}>
            <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
              <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "15px" }}>📘 Plan de Estudios</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "10px", display: "flex", gap: "10px" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37" }}></i> Organización académica por cuatrimestres.</li>
                <li style={{ marginBottom: "10px", display: "flex", gap: "10px" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37" }}></i> Formación integral en áreas básicas, científicas, humanísticas y tecnológicas.</li>
                <li style={{ marginBottom: "10px", display: "flex", gap: "10px" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37" }}></i> Desarrollo de habilidades cognitivas, digitales y socioemocionales.</li>
              </ul>
            </div>
            <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
              <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "15px" }}>⏰ Horario Escolar</h3>
              <p style={{ fontSize: "1.1rem", fontWeight: 600, color: "#374151" }}>Lunes a viernes · 9:00 a 14:00 horas</p>
            </div>
          </div>

          <div style={{ background: "#fafafc", padding: "30px", borderRadius: "24px", marginBottom: "40px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: "1.8rem", fontWeight: 700, marginBottom: "20px" }}>💻 Especializaciones Tecnológicas</h3>
            <p style={{ marginBottom: "20px", color: "#374151" }}>Durante su trayectoria académica, el estudiantado puede fortalecer su perfil mediante especialización en:</p>
            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              {["Programación", "Análisis y manejo de Datos", "Ciberseguridad", "Inteligencia Artificial (IA)"].map((esp, i) => (
                <span key={i} style={{ background: "#D4AF37", color: "#5A0C28", padding: "8px 20px", borderRadius: "40px", fontWeight: 600 }}>{esp}</span>
              ))}
            </div>
          </div>

          <div style={{ background: "#fafafc", padding: "30px", borderRadius: "24px", marginBottom: "40px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: "1.8rem", fontWeight: 700, marginBottom: "20px" }}>🎯 Actividades Extracurriculares</h3>
            <p style={{ marginBottom: "20px", color: "#374151" }}>Complementamos la formación académica con actividades que impulsan el talento, la creatividad y el pensamiento estratégico:</p>
            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              {["Música", "Ajedrez", "Robótica", "Inglés"].map((act, i) => (
                <span key={i} style={{ background: "white", border: "1px solid #D4AF37", color: "#5A0C28", padding: "8px 20px", borderRadius: "40px", fontWeight: 600 }}>{act}</span>
              ))}
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: "1.8rem", fontWeight: 700, marginBottom: "15px" }}>Nuestro Compromiso</h3>
            <p style={{ fontSize: "1.2rem", color: "#374151", maxWidth: "700px", margin: "0 auto 30px" }}>
              Formar estudiantes competentes, críticos y preparados para continuar estudios superiores o integrarse con éxito a un entorno laboral cada vez más digitalizado.
            </p>
            <button
              onClick={() => setInscripcionOpen(true)}
              style={{ background: "#D4AF37", color: "#5A0C28", padding: "16px 40px", borderRadius: "40px", border: "none", fontWeight: 700, fontSize: "1.2rem", cursor: "pointer", boxShadow: "0 8px 16px rgba(212,175,55,0.3)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#C99B2E"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <i className="fas fa-pencil-alt"></i> Inscribirme ahora
            </button>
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
      <SharedFooter />
    </div>
  );
}