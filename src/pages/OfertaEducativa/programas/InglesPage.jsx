import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../../components/SharedHeader";
import SharedFooter from "../../../components/SharedFooter";
import InscripcionModal from "../../../components/InscripcionModal";
import "../../../assets/styles/global.css";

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
            English For Life School
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.2rem", maxWidth: "700px", margin: "0 auto", opacity: 0.95, color: "#f0f0f0" }}>
            Certificación de Inglés A1 a C1. Avalado por la Universidad de Cambridge.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", background: "white", borderRadius: "32px", padding: "50px", boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "30px", textAlign: "center" }}>Modelo de Enseñanza</h2>
          <p style={{ fontSize: "1.2rem", textAlign: "center", color: "#374151", marginBottom: "30px" }}>
            Duración del programa: <strong>20 semanas</strong>, divididos en 5 módulos (4 semanas cada uno).
          </p>
          <div style={{ background: "#fafafc", padding: "30px", borderRadius: "24px", marginBottom: "40px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" }}>📅 Estrategias de aprendizaje</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "15px", display: "flex", gap: "10px" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", fontSize: "1.2rem" }}></i> <strong>Sesiones en vivo:</strong> 1 hora diaria, 5 días a la semana (lunes a viernes).</li>
              <li style={{ marginBottom: "15px", display: "flex", gap: "10px" }}><i className="fas fa-check-circle" style={{ color: "#D4AF37", fontSize: "1.2rem" }}></i> <strong>Plataforma LSM:</strong> Acceso a material del curso, conexión a sesiones, actividades complementarias, resolución de dudas, videos y actividades resumen.</li>
            </ul>
          </div>
          <div style={{ background: "#fafafc", padding: "30px", borderRadius: "24px", marginBottom: "40px" }}>
            <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" }}>📚 Funciones de la plataforma</h3>
            <ol style={{ paddingLeft: "20px" }}>
              <li style={{ marginBottom: "10px" }}>Acceso al material del curso: Presentaciones, ejercicios, guías prácticas y recursos audiovisuales.</li>
              <li style={{ marginBottom: "10px" }}>Medio de Conexión a las sesiones en vivo.</li>
              <li style={{ marginBottom: "10px" }}>Actividades complementarias: Ejercicios interactivos y prácticos para reforzar lo visto en clase.</li>
              <li style={{ marginBottom: "10px" }}>Resolución de dudas: Medio de comunicación formal entre los estudiantes y el docente.</li>
              <li style={{ marginBottom: "10px" }}>Videos y actividades resumen: Material audiovisual acompañado de breves actividades prácticas relacionadas.</li>
            </ol>
          </div>           <div style={{ textAlign: "center", marginTop: "30px" }}>
             <button
               onClick={() => setInscripcionOpen(true)}
               style={{ background: "#D4AF37", color: "#5A0C28", padding: "12px 28px", borderRadius: "40px", border: "none", fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 16px rgba(212,175,55,0.3)" }}
               onMouseEnter={(e) => { e.currentTarget.style.background = "#C99B2E"; e.currentTarget.style.transform = "translateY(-2px)"; }}
               onMouseLeave={(e) => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.transform = "translateY(0)"; }}
             >
               <i className="fas fa-pencil-alt"></i> Inscribirme
             </button>
           </div>        </div>
      </section>

      {inscripcionOpen && (
        <InscripcionModal
          carrera={{ titulo: "English For Life School" }}
          programaTipo="ingles"
          minAge={25}
          onClose={() => setInscripcionOpen(false)}
        />
      )}

      <SharedFooter />
    </div>
  );
}