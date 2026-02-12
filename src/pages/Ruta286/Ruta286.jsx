import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import "../../assets/styles/global.css";
import "../../assets/styles/ruta286.css";

export default function Ruta286() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="ruta286-container">
      <SharedHeader />

      {/* HERO SECTION */}
      <section
        style={{
          background: "linear-gradient(135deg, rgba(90, 12, 40, 0.95), rgba(157, 36, 73, 0.9))",
          color: "white",
          padding: isMobile ? "80px 20px" : "100px 20px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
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
            background: "rgba(255,255,255,0.05)",
            borderRadius: "50%",
            bottom: "-100px",
            left: "-100px",
            filter: "blur(50px)",
          }}
        ></div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "1150px",
            margin: "0 auto",
          }}
        >
          <h1
            style={{
              fontSize: isMobile ? "clamp(2rem, 8vw, 2.6rem)" : "2.8rem",
              lineHeight: 1.1,
              marginBottom: "18px",
              fontWeight: 800,
              color: "#e8fbfa",
              textShadow: "0 4px 12px rgba(0,0,0,0.2)",
              letterSpacing: "-0.02em",
            }}
          >
            Ruta 286 - Acuerdo 286
          </h1>
          <p
            style={{
              fontSize: isMobile ? "1rem" : "1.25rem",
              marginBottom: "30px",
              opacity: 0.95,
              color: "rgba(232, 251, 250, 0.95)",
              maxWidth: "900px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            La Ruta 286 es un acuerdo de homologación académica que permite a los estudiantes
            validar sus estudios realizados en otras instituciones educativas, facilitando la
            continuidad de su formación académica y el reconocimiento de sus créditos.
          </p>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section
        style={{
          padding: isMobile ? "60px 20px" : "80px 20px",
          background: "#fafafc",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/*QUÉ ES LA RUTA 286? */}
          <div
            style={{
              background: "white",
              borderRadius: "24px",
              padding: isMobile ? "30px 25px" : "40px 35px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
              borderLeft: "8px solid #8c1d40",
              marginBottom: "50px",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 25px 45px rgba(140,29,64,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)";
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "20px" }}>
              <i
                className="fas fa-graduation-cap"
                style={{
                  fontSize: "2.2rem",
                  color: "#D4AF37",
                  background: "rgba(212,175,55,0.1)",
                  padding: "15px",
                  borderRadius: "16px",
                }}
              ></i>
              <h2
                style={{
                  fontSize: isMobile ? "1.8rem" : "2rem",
                  fontWeight: 700,
                  color: "#5A0C28",
                  margin: 0,
                  position: "relative",
                  paddingBottom: "10px",
                }}
              >
                ¿Qué es la Ruta 286?
                <span
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "50px",
                    height: "4px",
                    background: "#D4AF37",
                    borderRadius: "4px",
                  }}
                ></span>
              </h2>
            </div>
            <p
              style={{
                fontSize: isMobile ? "1rem" : "1.1rem",
                lineHeight: 1.7,
                color: "#374151",
                marginBottom: 0,
              }}
            >
              La Ruta 286 es un mecanismo de reconocimiento académico que permite la homologación
              de estudios realizados en instituciones educativas. A través de este acuerdo, los
              estudiantes pueden validar sus créditos y competencias en programas nacionales,
              facilitando la continuidad de sus estudios y la inserción laboral.
            </p>
          </div>

          {/* BENEFICIOS PRINCIPALES */}
          <div style={{ marginBottom: "50px" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: isMobile ? "clamp(2rem, 6vw, 2.5rem)" : "2.5rem",
                fontWeight: 800,
                color: "#5A0C28",
                marginBottom: "50px",
                position: "relative",
                paddingBottom: "20px",
                letterSpacing: "-0.02em",
              }}
            >
              Beneficios Principales
              <span
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "100px",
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
                  width: "50px",
                  height: "8px",
                  borderRadius: "4px",
                }}
              ></span>
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "30px",
              }}
            >
              {[
                {
                  icon: "check-circle",
                  title: "Reconocimiento Académico",
                  desc: "Validez oficial de tus estudios previos con certificación reconocida por la SEP.",
                },
                {
                  icon: "fast-forward",
                  title: "Avance Acelerado",
                  desc: "Continúa tus estudios sin repetir cursos, optimizando tu tiempo y recursos.",
                },
                {
                  icon: "certificate",
                  title: "Certificación Oficial",
                  desc: "Documento oficial de homologación con validez nacional e internacional.",
                },
                {
                  icon: "briefcase",
                  title: "Oportunidades Laborales",
                  desc: "Acceso a mejores oportunidades laborales con estudios reconocidos.",
                },
                {
                  icon: "handshake",
                  title: "Red de Instituciones",
                  desc: "Colaboración con instituciones de calidad y prestigio académico.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "white",
                    borderRadius: "20px",
                    padding: "30px 25px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
                    transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    border: "1px solid rgba(212,175,55,0.1)",
                    textAlign: "center",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow = "0 25px 40px rgba(90,12,40,0.08)";
                    e.currentTarget.style.borderColor = "#D4AF37";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.03)";
                    e.currentTarget.style.borderColor = "rgba(212,175,55,0.1)";
                  }}
                >
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      margin: "0 auto 20px",
                      background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
                      borderRadius: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 10px 20px rgba(140,29,64,0.2)",
                    }}
                  >
                    <i
                      className={`fas fa-${item.icon}`}
                      style={{
                        fontSize: "2.5rem",
                        color: "#D4AF37",
                      }}
                    ></i>
                  </div>
                  <h3
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      color: "#5A0C28",
                      marginBottom: "12px",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.98rem",
                      lineHeight: 1.6,
                      color: "#4B5563",
                      marginBottom: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ===== PROCESO DE HOMOLOGACIÓN ===== */}
          <div style={{ marginBottom: "50px" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: isMobile ? "clamp(2rem, 6vw, 2.5rem)" : "2.5rem",
                fontWeight: 800,
                color: "#5A0C28",
                marginBottom: "50px",
                position: "relative",
                paddingBottom: "20px",
                letterSpacing: "-0.02em",
              }}
            >
              Proceso de Evaluacion
              <span
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "100px",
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
                  width: "50px",
                  height: "8px",
                  borderRadius: "4px",
                }}
              ></span>
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "30px",
              }}
            >
              {[
                {
                  step: "1",
                  title: "Entrega de Documentacion",
                  desc: "IFE/INE, CURP, Acta de Nacimiento, Certificado de grado de estudios, Comprobante de pago",
                },
                {
                  step: "2",
                  title: "Programa Academico",
                  desc: "Desarrollo de programa académico: bajo los ejes rectores: Asistencia, Puntualidad, Entrega de trabajos",
                },
                {
                  step: "3",
                  title: "Evaluación",
                  desc: "Evaluación escrita:Examen de conocimientos generales",
                },
                {
                  step: "4",
                  title: "Objetivo",
                  desc: "Certificado de preparatoria.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "white",
                    borderRadius: "20px",
                    padding: "30px 25px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
                    transition: "all 0.3s ease",
                    border: "1px solid rgba(212,175,55,0.1)",
                    textAlign: "center",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow = "0 20px 35px rgba(90,12,40,0.08)";
                    e.currentTarget.style.borderColor = "#D4AF37";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.03)";
                    e.currentTarget.style.borderColor = "rgba(212,175,55,0.1)";
                  }}
                >
                  <div
                    style={{
                      width: "70px",
                      height: "70px",
                      margin: "0 auto 20px",
                      background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 8px 16px rgba(140,29,64,0.2)",
                      border: "3px solid #D4AF37",
                      color: "white",
                      fontSize: "1.8rem",
                      fontWeight: 700,
                    }}
                  >
                    {item.step}
                  </div>
                  <h3
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: 700,
                      color: "#5A0C28",
                      marginBottom: "10px",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                      color: "#4B5563",
                      marginBottom: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ===== CALL TO ACTION ===== */}
          <div
            style={{
              background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
              borderRadius: "32px",
              padding: isMobile ? "40px 25px" : "60px 40px",
              textAlign: "center",
              color: "white",
              boxShadow: "0 25px 45px rgba(90,12,40,0.2)",
              marginTop: "20px",
            }}
          >
            <h2
              style={{
                fontSize: isMobile ? "1.8rem" : "2.2rem",
                fontWeight: 700,
                marginBottom: "16px",
                color: "white",
              }}
            >
              ¿Listo para validar tus estudios?
            </h2>
            <p
              style={{
                fontSize: isMobile ? "1rem" : "1.2rem",
                opacity: 0.95,
                maxWidth: "700px",
                margin: "0 auto 30px",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              Contáctanos para iniciar tu proceso de homologación académica con asesoría
              personalizada.
            </p>
            <Link
              to="/oferta-educativa"
              style={{
                background: "#D4AF37",
                color: "#5A0C28",
                padding: isMobile ? "14px 32px" : "16px 40px",
                borderRadius: "50px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: isMobile ? "1.1rem" : "1.2rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                transition: "all 0.3s",
                boxShadow: "0 12px 24px rgba(212,175,55,0.3)",
                border: "none",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C99B2E";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 20px 30px rgba(212,175,55,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#D4AF37";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(212,175,55,0.3)";
              }}
            >
              <i className="fas fa-envelope"></i>
              Inscríbete ahora
            </Link>
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}