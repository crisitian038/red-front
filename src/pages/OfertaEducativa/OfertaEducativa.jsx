import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import InscripcionModal from "../../components/InscripcionModal";
import { getCarreras } from "../../api/carreras.api";
import "../../assets/styles/global.css";
import "../../assets/styles/oferta-educativa.css";
import ChatBot from "../../components/ChatBot";

const bannerImage = "/src/assets/images/banner.jpg";

export default function OfertaEducativa() {
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [carreras, setCarreras] = useState([]);
  const [loadingCarreras, setLoadingCarreras] = useState(true);
  const [inscripcionModalOpen, setInscripcionModalOpen] = useState(false);
  const [inscripcionData, setInscripcionData] = useState(null);
  const [openTitulacionModal, setOpenTitulacionModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const loadCarreras = async () => {
      try {
        const data = await getCarreras();
        setCarreras(data);
      } catch (error) {
        console.error("Error cargando carreras:", error);
        setCarreras([]);
      } finally {
        setLoadingCarreras(false);
      }
    };
    loadCarreras();
  }, []);

  const programasFijos = [
    {
      id: "bachillerato",
      titulo: "Bachillerato en 2 años",
      descripcionCorta: "Formación académica sólida con enfoque en competencias digitales y tecnológicas.",
      icono: "fas fa-graduation-cap",
      imagen: bannerImage,
      link: "/bachillerato",
      modal: () => { setInscripcionData({ carrera: { titulo: "Bachillerato General" }, programaTipo: "bachillerato", minAge: 18 }); setInscripcionModalOpen(true); },
      badges: ["2 años", "Cuatrimestral"],
    },
    {
      id: "bachillerato286",
      titulo: "Bachillerato 286 (Educaton)",
      descripcionCorta: "Tu prepa de un jalón. Programa académico mediante sesiones en vivo.",
      icono: "fas fa-laptop",
      imagen: bannerImage,
      link: "/bachillerato-286",
      modal: () => { setInscripcionData({ carrera: { titulo: "Bachillerato 286" }, programaTipo: "bachillerato_286", minAge: 18 }); setInscripcionModalOpen(true); },
      badges: ["8 semanas", "En vivo"],
    },
    {
      id: "ingles",
      titulo: "English For Life School",
      descripcionCorta: "Certificación de Inglés A1. Avalado por la Universidad de Cambridge.",
      icono: "fas fa-language",
      imagen: bannerImage,
      link: "/ingles",
      modal: () => { setInscripcionData({ carrera: { titulo: "English For Life School" }, programaTipo: "ingles", minAge: 25 }); setInscripcionModalOpen(true); },
      badges: ["20 semanas", "A1"],
    },
    {
      id: "ejecutivas",
      titulo: "Carreras Ejecutivas",
      descripcionCorta: "Programas diseñados para profesionales que buscan actualizar sus conocimientos.",
      icono: "fas fa-briefcase",
      imagen: bannerImage,
      link: "/carreras-ejecutivas",
      modal: () => { setInscripcionData({ carrera: { titulo: "Carreras Ejecutivas" }, programaTipo: "carreras_ejecutivas", minAge: 25 }); setInscripcionModalOpen(true); },
      badges: ["2.5 años", "Sabatino"],
    },
    {
      id: "titulacion",
      titulo: "Titulación por Experiencia Laboral",
      descripcionCorta: "Obtén tu título profesional acreditando tus conocimientos adquiridos en el ámbito laboral.",
      icono: "fas fa-certificate",
      imagen: bannerImage,
      link: "/titulacion-experiencia",
      modal: () => setOpenTitulacionModal(true),
      badges: ["10 semanas", "Experiencia"],
    },
  ];

  return (
    <div className="oferta-container">
      <SharedHeader />

      <section style={{
        background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
        color: "white",
        padding: isMobile ? "80px 20px" : "100px 20px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", width: "500px", height: "500px", background: "rgba(212,175,55,0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", width: "400px", height: "400px", background: "rgba(255, 255, 255, 0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "1150px", margin: "0 auto" }}>
          <h1 style={{ fontSize: isMobile ? "clamp(2rem, 8vw, 2.6rem)" : "2.8rem", fontWeight: 800, marginBottom: "18px", textShadow: "0 4px 12px rgba(0, 0, 0, 0.2)", color: "#ffffff" }}>
            Oferta Educativa
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.25rem", maxWidth: "800px", margin: "0 auto", opacity: 0.95, color: "#f0f0f0" }}>
            Descubre nuestros programas académicos diseñados para impulsar tu desarrollo profesional y personal.
          </p>
        </div>
      </section>

      <section style={{ padding: isMobile ? "60px 20px" : "80px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: "2.5rem", fontWeight: 800, color: "#5A0C28", marginBottom: "50px", position: "relative", paddingBottom: "20px" }}>
            Nuestros Programas
            <span style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100px", height: "4px", background: "#D4AF37", borderRadius: "4px" }} />
          </h2>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
            {programasFijos.map((programa) => (
              <div
                key={programa.id}
                style={{
                  width: "300px",
                  flex: "0 0 auto",
                  background: "white",
                  borderRadius: "28px",
                  overflow: "hidden",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                  transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid rgba(212,175,55,0.15)",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 30px 50px rgba(90,12,40,0.15)";
                  e.currentTarget.style.borderColor = "#D4AF37";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)";
                  e.currentTarget.style.borderColor = "rgba(212,175,55,0.15)";
                }}
              >
                <div style={{
                  height: "140px",
                  background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: "radial-gradient(circle at 10px 10px, rgba(212,175,55,0.1) 2px, transparent 2px)",
                    backgroundSize: "20px 20px",
                    opacity: 0.5,
                  }} />
                  <i className={programa.icono} style={{ fontSize: "5rem", color: "rgba(255,255,255,0.12)", position: "absolute", bottom: "-10px", right: "-10px", transform: "rotate(5deg)" }} />
                  <div style={{
                    width: "90px",
                    height: "90px",
                    background: "white",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    border: "3px solid #D4AF37",
                    zIndex: 2,
                    transition: "transform 0.3s ease",
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                  >
                    <i className={programa.icono} style={{ fontSize: "2.5rem", color: "#5A0C28" }} />
                  </div>
                </div>

                <div style={{ padding: "25px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#5A0C28", marginBottom: "8px", textAlign: "center" }}>{programa.titulo}</h3>

                  <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "15px", flexWrap: "wrap" }}>
                    {programa.badges.map((badge, idx) => (
                      <span key={idx} style={{ background: "rgba(212,175,55,0.1)", color: "#5A0C28", padding: "4px 12px", borderRadius: "40px", fontSize: "0.75rem", fontWeight: 600 }}>{badge}</span>
                    ))}
                  </div>

                  <p style={{ color: "#4B5563", marginBottom: "20px", lineHeight: 1.6, fontSize: "0.95rem", textAlign: "center", flex: 1 }}>
                    {programa.descripcionCorta}
                  </p>

                  <div style={{ width: "60px", height: "2px", background: "#D4AF37", margin: "0 auto 20px", opacity: 0.5 }} />

                  <div style={{ display: "flex", gap: "10px", flexDirection: isMobile ? "column" : "row" }}>
                    <Link
                      to={programa.link}
                      style={{
                        background: "#5A0C28",
                        color: "white",
                        padding: "12px 20px",
                        borderRadius: "40px",
                        fontWeight: 600,
                        textDecoration: "none",
                        flex: 1,
                        textAlign: "center",
                        transition: "all 0.2s",
                        fontSize: "0.95rem",
                        border: "2px solid transparent",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "#8c1d40"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "#5A0C28"; e.currentTarget.style.transform = "translateY(0)"; }}
                    >
                      Ver detalles
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {inscripcionModalOpen && inscripcionData && (
        <InscripcionModal
          carrera={inscripcionData.carrera}
          onClose={() => { setInscripcionModalOpen(false); setInscripcionData(null); }}
          programaTipo={inscripcionData.programaTipo}
          minAge={inscripcionData.minAge}
        />
      )}
      {selectedCarrera && <InscripcionModal carrera={selectedCarrera} onClose={() => setSelectedCarrera(null)} />}
      <ChatBot />

      <SharedFooter />
    </div>
  );
}