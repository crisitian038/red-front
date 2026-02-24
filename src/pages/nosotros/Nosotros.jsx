import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import "../../assets/styles/global.css";
import "../../assets/styles/nosotros.css";

export default function Nosotros() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="nosotros-container">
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
            Acerca de Red Educativa México
          </h1>
          <p
            style={{
              fontSize: isMobile ? "1rem" : "1.25rem",
              marginBottom: "30px",
              opacity: 0.95,
              color: "rgba(232, 251, 250, 0.95)",
              maxWidth: "800px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Red Educativa México es una plataforma integral dedicada a la gestión,
            evaluación y homologación de programas educativos a nivel superior.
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
          {/*<h2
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
              Nuestra Misión y Valores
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
            </h2>*/}
          {/* ===== MISIÓN Y VALORES ===== */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: isMobile ? "30px" : "40px",
              marginBottom: "70px",
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "24px",
                padding: isMobile ? "30px 25px" : "40px 35px",
                boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                borderLeft: "8px solid #8c1d40",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                position: "relative",
                overflow: "hidden",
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  marginBottom: "20px",
                }}
              >
                <i
                  className="fas fa-bullseye"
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
                  Nuestra Misión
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
                Red Educativa México es una plataforma integral dedicada a la gestión,
                evaluación y homologación de programas educativos a nivel superior.
                Trabajamos en conjunto con instituciones educativas para garantizar la
                calidad y acreditación de programas académicos bajo estándares
                internacionales.
              </p>
            </div>

            <div
              style={{
                background: "white",
                borderRadius: "24px",
                padding: isMobile ? "30px 25px" : "40px 35px",
                boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                borderLeft: "8px solid #D4AF37",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 25px 45px rgba(212,175,55,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)";
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  marginBottom: "20px",
                }}
              >
                <i
                  className="fas fa-heart"
                  style={{
                    fontSize: "2.2rem",
                    color: "#8c1d40",
                    background: "rgba(140,29,64,0.1)",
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
                  Nuestros Valores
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
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {[
                  { label: "Excelencia", desc: "Buscamos la mejora continua en la calidad educativa" },
                  { label: "Integridad", desc: "Actuamos con transparencia y responsabilidad" },
                  { label: "Innovación", desc: "Adoptamos tecnologías y metodologías modernas" },
                  { label: "Inclusión", desc: "Promovemos acceso equitativo a la educación de calidad" },
                  { label: "Colaboración", desc: "Trabajamos en conjunto con instituciones y programas" },
                ].map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <i
                      className="fas fa-check-circle"
                      style={{
                        color: "#8c1d40",
                        fontSize: "1.3rem",
                        marginTop: "2px",
                        flexShrink: 0,
                      }}
                    ></i>
                    <div>
                      <strong style={{ color: "#5A0C28", fontSize: "1.05rem" }}>
                        {item.label}:
                      </strong>{" "}
                      <span style={{ color: "#4B5563" }}>{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ===== ¿POR QUÉ ELEGIRNOS? ===== */}
          <div style={{ marginBottom: "70px" }}>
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
              ¿Por qué Elegirnos?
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
                  : "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "30px",
              }}
            >
              {[
                {
                  icon: "fa-star",
                  title: "Experiencia",
                  desc: "Años de trayectoria en evaluación educativa con un equipo altamente capacitado y especializado en el sector.",
                },
                {
                  icon: "fa-certificate",
                  title: "Acreditación",
                  desc: "Cumplimos con estándares internacionales y certificaciones reconocidas a nivel nacional e internacional.",
                },
                {
                  icon: "fa-laptop",
                  title: "Plataforma Moderna",
                  desc: "Tecnología avanzada para gestión eficiente, con sistemas innovadores que optimizan todos los procesos educativos.",
                },
                {
                  icon: "fa-headset",
                  title: "Apoyo Continuo",
                  desc: "Equipo dedicado a tu éxito educativo, brindando acompañamiento personalizado en cada etapa del proceso.",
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
                      className={`fas ${item.icon}`}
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


          {/* NUESTRO DIRECTOR */}
<div style={{ marginTop: "70px" }}>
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
    Acerca de Nuestro Director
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
      background: "white",
      borderRadius: "32px",
      padding: isMobile ? "35px 25px" : "50px 45px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "280px 1fr",
      gap: isMobile ? "30px" : "50px",
      alignItems: "center",
      border: "1px solid rgba(212,175,55,0.15)",
      transition: "box-shadow 0.3s ease, transform 0.3s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = "0 30px 60px rgba(90,12,40,0.1)";
      e.currentTarget.style.transform = "translateY(-6px)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.05)";
      e.currentTarget.style.transform = "translateY(0)";
    }}
  >
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          width: isMobile ? "200px" : "240px",
          height: isMobile ? "200px" : "240px",
          margin: "0 auto",
          borderRadius: "50%",
          overflow: "hidden",
          border: "6px solid #D4AF37",
          boxShadow: "0 15px 30px rgba(140,29,64,0.2)",
        }}
      >
        <img
          src="https://rededucativamexico.org/wp-content/uploads/2023/02/perfil-lic-ovalo.jpg"
          alt="Manuel Porcayo, Director General"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
    </div>

    <div>
      <h3
        style={{
          fontSize: isMobile ? "1.8rem" : "2rem",
          fontWeight: 700,
          color: "#5A0C28",
          marginBottom: "8px",
          lineHeight: 1.2,
        }}
      >
        Manuel Porcayo
      </h3>
      <p
        style={{
          fontSize: isMobile ? "1.1rem" : "1.25rem",
          fontWeight: 600,
          color: "#D4AF37",
          marginBottom: "20px",
          borderBottom: "2px solid rgba(212,175,55,0.3)",
          paddingBottom: "15px",
          display: "inline-block",
        }}
      >
        Maestro en Educación
      </p>
      <p
        style={{
          fontSize: isMobile ? "1rem" : "1.05rem",
          lineHeight: 1.7,
          color: "#374151",
          marginBottom: "16px",
        }}
      >
        Es el Director General de Red Educativa México. Cimentó su liderazgo colaborando
        mano a mano con Instituciones Públicas, Privadas; así como líderes sociales en
        diferentes entidades del país, hoy presente en 23 estados.
      </p>
      <p
        style={{
          fontSize: isMobile ? "1rem" : "1.05rem",
          lineHeight: 1.7,
          color: "#374151",
          marginBottom: "16px",
        }}
      >
        El Maestro Porcayo desarrolló un programa eficiente y universal que permite
        materializar el conocimiento, mismo que ha sido reconocido como un elemento clave
        en bienestar laboral así como elevar los niveles productivos dentro de las
        organizaciones.
      </p>
      <p
        style={{
          fontSize: isMobile ? "1rem" : "1.05rem",
          lineHeight: 1.7,
          color: "#374151",
          marginBottom: "16px",
        }}
      >
        Su gestión a través de la cultura del esfuerzo ha permitido beneficiar a miles de
        mexicanos así como extranjeros, de ser reconocidos por el Sistema Educativo
        Nacional. Su legado fue y sigue siendo elevar la calidad de vida de las y los
        colaboradores que, por causas del destino, no lograron concluir su formación
        académica en Nivel Medio Superior y Superior.
      </p>
      <p
        style={{
          fontSize: isMobile ? "1rem" : "1.05rem",
          lineHeight: 1.7,
          color: "#374151",
          fontStyle: "italic",
          borderLeft: "4px solid #D4AF37",
          paddingLeft: "20px",
          marginTop: "20px",
          marginBottom: 0,
        }}
      >
        Red Educativa México apuesta por la transformación total del país, individuo por
        individuo, persona por persona. El objetivo central es convertir a México en
        potencia mundial productiva, tecnológica con base en la profesionalización de su
        gente.
      </p>
    </div>
  </div>
</div>
          {/* 
          <div>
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
              Nuestro Equipo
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
                  background: "#8c1d40",
                  borderRadius: "4px",
                }}
              ></span>
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : "repeat(3, 1fr)",
                gap: "30px",
              }}
            >
              {[
                {
                  nombre: "Dr. Juan Pérez",
                  rol: "Director General",
                  desc: "Especialista en educación con 20 años de experiencia en evaluación y acreditación institucional.",
                },
                {
                  nombre: "Dra. María García",
                  rol: "Directora Académica",
                  desc: "PhD en Educación y Evaluación Curricular, ha liderado más de 50 procesos de homologación internacional.",
                },
                {
                  nombre: "Lic. Carlos Rodríguez",
                  rol: "Coordinador de Acreditaciones",
                  desc: "Experto en procesos de homologación internacional y gestión de calidad educativa.",
                },
              ].map((miembro, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "white",
                    borderRadius: "24px",
                    overflow: "hidden",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                    transition: "all 0.3s ease",
                    textAlign: "center",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow = "0 25px 45px rgba(90,12,40,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)";
                  }}
                >
                  <div
                    style={{
                      height: "200px",
                      background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        background: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                        border: "4px solid #D4AF37",
                      }}
                    >
                      <i
                        className="fas fa-user-tie"
                        style={{
                          fontSize: "3.5rem",
                          color: "#5A0C28",
                        }}
                      ></i>
                    </div>
                  </div>
                  <div style={{ padding: "25px 20px 30px" }}>
                    <h3
                      style={{
                        fontSize: "1.4rem",
                        fontWeight: 700,
                        color: "#5A0C28",
                        marginBottom: "6px",
                      }}
                    >
                      {miembro.nombre}
                    </h3>
                    <p
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "#D4AF37",
                        marginBottom: "12px",
                      }}
                    >
                      {miembro.rol}
                    </p>
                    <p
                      style={{
                        fontSize: "0.95rem",
                        lineHeight: 1.6,
                        color: "#4B5563",
                        marginBottom: "20px",
                      }}
                    >
                      {miembro.desc}
                    </p>
                    <Link
                      to="#"
                      style={{
                        color: "#8c1d40",
                        fontWeight: 600,
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        borderBottom: "2px solid transparent",
                        transition: "border-color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.borderBottomColor = "#D4AF37")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.borderBottomColor = "transparent")
                      }
                    >
                      Contactar
                      <i className="fas fa-arrow-right" style={{ fontSize: "0.8rem" }}></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>*/}
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}