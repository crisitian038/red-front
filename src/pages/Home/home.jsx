import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import InscripcionModal from "../../components/InscripcionModal";
import { getNoticiasPublicadas } from "../../api/noticias.api";
import "../../assets/styles/global.css";
import ChatBot from "../../components/ChatBot"

const bannerImage = "/src/assets/images/banner.jpg";

const carouselPrograms = [
  {
    id: 1,
    titulo: "Bachillerato en 2 años",
    descripcionCorta: "Formación académica sólida con enfoque en competencias digitales.",
    link: "/bachillerato",
  },
  {
    id: 2,
    titulo: "Certificación de Inglés A1",
    descripcionCorta: "Competencia en Inglés Nivel A1",
    link: "/ingles",
  },
  {
    id: 3,
    titulo: "Educaton - Bachillerato 286",
    descripcionCorta: "Sesiones en vivo, acompañamiento constante.",
    link: "/bachillerato-286",
  },
  {
    id: 4,
    titulo: "Titulación por experiencia laboral",
    descripcionCorta: "Certifica tus conocimientos sin cursar estudios formales.",
    link: "/titulacion-experiencia",
  },
  {
    id: 5,
    titulo: "Carreras ejecutivas",
    descripcionCorta: "Actualización profesional con metodología flexible.",
    link: "/carreras-ejecutivas",
  },
];

const beneficios = [
  {
    icon: "fa-certificate",
    titulo: "Reconocimiento oficial",
    descripcion: "Títulos y certificados con validez SEP.",
    tooltip: "Todos nuestros programas cuentan con el reconocimiento de la Secretaría de Educación Pública, garantizando la validez oficial de tus estudios.",
  },
  {
    icon: "fa-laptop",
    titulo: "Modalidades flexibles",
    descripcion: "Presencial, en línea e híbrida.",
    tooltip: "Elige la modalidad que mejor se adapte a tu estilo de vida: clases presenciales, 100% en línea o híbridas con sesiones en vivo.",
  },
  {
    icon: "fa-users",
    titulo: "Acompañamiento personalizado",
    descripcion: "Tutores dedicados a tu éxito.",
    tooltip: "Contarás con asesores y tutores que te guiarán durante todo tu proceso educativo, resolviendo dudas y brindando apoyo continuo.",
  },
  {
    icon: "fa-clock",
    titulo: "Horarios adaptables",
    descripcion: "Clases en horarios que se ajustan a ti.",
    tooltip: "Ofrecemos horarios matutinos, vespertinos y sabatinos para que puedas combinar tus estudios con otras actividades.",
  },
];

export default function Home() {
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [noticias, setNoticias] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [contador, setContador] = useState(0);
  const [animacionIniciada, setAnimacionIniciada] = useState(false);
  const rutaRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const loadNoticias = async () => {
      try {
        const data = await getNoticiasPublicadas();
        const ordenadas = [...data].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        setNoticias(ordenadas.slice(0, 3));
      } catch (e) {
        console.error("Error cargando noticias", e);
      }
    };
    loadNoticias();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselPrograms.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animacionIniciada) {
            setAnimacionIniciada(true);
            let start = 0;
            const end = 68000;
            const duration = 2000; 
            const increment = end / (duration / 10); 
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                setContador(end);
                clearInterval(timer);
              } else {
                setContador(Math.floor(start));
              }
            }, 10);
          }
        });
      },
      { threshold: 0.5 } 
    );

    if (rutaRef.current) {
      observer.observe(rutaRef.current);
    }

    return () => {
      if (rutaRef.current) {
        observer.unobserve(rutaRef.current);
      }
    };
  }, [animacionIniciada]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      <section
        style={{
          background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
          color: "white",
          padding: 0,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", width: "100%" }}>
          {carouselPrograms.map((program, idx) => (
            <div
              key={program.id}
              style={{
                display: currentSlide === idx ? "block" : "none",
                width: "100%",
                backgroundImage: `url(${bannerImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(to right, rgba(90,12,40,0.9), rgba(157,36,73,0.8))",
                }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  maxWidth: "1200px",
                  margin: "0 auto",
                  padding: isMobile ? "80px 20px" : "120px 20px",
                  textAlign: "center",
                }}
              >
                <h1
                  style={{
                    fontSize: isMobile ? "2.2rem" : "3.5rem",
                    fontWeight: 800,
                    color: "white",
                    marginBottom: "1rem",
                    textShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {program.titulo}
                </h1>
                <p
                  style={{
                    fontSize: isMobile ? "1.1rem" : "1.3rem",
                    maxWidth: "700px",
                    margin: "0 auto 2rem",
                    opacity: 0.95,
                    color: "rgba(255,255,255,0.95)",
                  }}
                >
                  {program.descripcionCorta}
                </p>
                <Link
                  to={program.link}
                  style={{
                    background: "#D4AF37",
                    color: "#5A0C28",
                    padding: isMobile ? "12px 28px" : "14px 36px",
                    borderRadius: "40px",
                    fontWeight: 700,
                    fontSize: isMobile ? "1rem" : "1.1rem",
                    display: "inline-block",
                    textDecoration: "none",
                    transition: "all 0.2s",
                    boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#C99B2E";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#D4AF37";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Ver detalles <i className="fas fa-arrow-right" style={{ marginLeft: "8px" }}></i>
                </Link>
              </div>
            </div>
          ))}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              zIndex: 3,
            }}
          >
            {carouselPrograms.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: currentSlide === idx ? "#D4AF37" : "white",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.2s",
                  transform: currentSlide === idx ? "scale(1.2)" : "scale(1)",
                }}
                aria-label={`Ir al slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: "2.5rem",
              fontWeight: 800,
              color: "#5A0C28",
              marginBottom: "20px",
              position: "relative",
              paddingBottom: "20px",
            }}
          >
            Nuestras Áreas de Formación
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
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#6b7280",
              maxWidth: "700px",
              margin: "0 auto 40px",
              fontSize: "1.1rem",
            }}
          >
            Descubre las diferentes áreas en las que podemos ayudarte a crecer profesionalmente.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "30px",
            }}
          >
            {carouselPrograms.map((program) => {
              const iconoMap = {
                "Bachillerato en 2 años": "fa-graduation-cap",
                "Certificación de Inglés A1": "fa-language",
                "Educaton - Bachillerato 286": "fa-laptop",
                "Titulación por experiencia laboral": "fa-certificate",
                "Carreras ejecutivas": "fa-briefcase",
              };
              const icono = iconoMap[program.titulo] || "fa-graduation-cap";
              return (
                <Link key={program.id} to={program.link} style={{ textDecoration: "none" }}>
                  <div
                    style={{
                      background: "white",
                      borderRadius: "20px",
                      padding: "30px 20px",
                      textAlign: "center",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                      transition: "all 0.3s",
                      border: "1px solid rgba(212,175,55,0.1)",
                      height: "100%",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-10px)";
                      e.currentTarget.style.boxShadow = "0 25px 40px rgba(90,12,40,0.15)";
                      e.currentTarget.style.borderColor = "#D4AF37";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.05)";
                      e.currentTarget.style.borderColor = "rgba(212,175,55,0.1)";
                    }}
                  >
                    <div
                      style={{
                        width: "80px",
                        height: "80px",
                        margin: "0 auto 20px",
                        background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 10px 20px rgba(140,29,64,0.2)",
                      }}
                    >
                      <i className={`fas ${icono}`} style={{ fontSize: "2rem", color: "#D4AF37" }}></i>
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#5A0C28", marginBottom: "10px" }}>
                      {program.titulo}
                    </h3>
                    <p style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.5 }}>
                      {program.descripcionCorta}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link
              to="/oferta-educativa"
              style={{
                background: "#5A0C28",
                color: "white",
                padding: "14px 36px",
                borderRadius: "40px",
                textDecoration: "none",
                fontWeight: "700",
                display: "inline-block",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#9D2449";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#5A0C28";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Ver toda la oferta educativa <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: "2.5rem",
              fontWeight: 800,
              color: "#5A0C28",
              marginBottom: "20px",
              position: "relative",
              paddingBottom: "20px",
            }}
          >
            ¿Por qué elegirnos?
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
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "30px",
              marginTop: "40px",
            }}
          >
            {beneficios.map((beneficio, idx) => (
              <div
                key={idx}
                style={{
                  background: "#fafafc",
                  borderRadius: "20px",
                  padding: "30px 20px",
                  textAlign: "center",
                  transition: "all 0.3s",
                  border: "1px solid rgba(212,175,55,0.1)",
                  position: "relative",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 15px 30px rgba(90,12,40,0.1)";
                  e.currentTarget.style.borderColor = "#D4AF37";

                  const tooltip = document.createElement("div");
                  tooltip.className = "custom-tooltip";
                  tooltip.textContent = beneficio.tooltip;
                  tooltip.style.cssText = `
                    position: absolute;
                    bottom: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: #5A0C28;
                    color: white;
                    padding: 10px 15px;
                    border-radius: 10px;
                    font-size: 0.85rem;
                    width: max-content;
                    max-width: 250px;
                    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
                    z-index: 1000;
                    pointer-events: none;
                    margin-bottom: 10px;
                    border: 1px solid #D4AF37;
                    white-space: normal;
                    text-align: center;
                    line-height: 1.5;
                  `;

                  const arrow = document.createElement("div");
                  arrow.style.cssText = `
                    position: absolute;
                    top: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    border-width: 8px;
                    border-style: solid;
                    border-color: #5A0C28 transparent transparent transparent;
                  `;
                  tooltip.appendChild(arrow);

                  e.currentTarget.style.position = "relative";
                  e.currentTarget.appendChild(tooltip);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "rgba(212,175,55,0.1)";

                  const tooltip = e.currentTarget.querySelector(".custom-tooltip");
                  if (tooltip) tooltip.remove();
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
                  }}
                >
                  <i className={`fas ${beneficio.icon}`} style={{ fontSize: "1.8rem", color: "#D4AF37" }}></i>
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "10px" }}>
                  {beneficio.titulo}
                </h3>
                <p style={{ color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.5, margin: 0 }}>
                  {beneficio.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: "2.5rem",
              fontWeight: 800,
              color: "#5A0C28",
              marginBottom: "20px",
              position: "relative",
              paddingBottom: "20px",
            }}
          >
            Últimas Noticias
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
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "30px",
              marginTop: "40px",
            }}
          >
            {noticias.map((noticia) => (
              <div
                key={noticia.id}
                style={{
                  background: "white",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 25px 40px rgba(90,12,40,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.05)";
                }}
              >
                {noticia.imagen && (
                  <div style={{ height: "200px", overflow: "hidden" }}>
                    <img
                      src={noticia.imagen}
                      alt={noticia.titulo}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                  </div>
                )}
                <div style={{ padding: "25px" }}>
                  <h3 style={{ color: "#5A0C28", fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>
                    {noticia.titulo}
                  </h3>
                  <p
                    style={{
                      color: "#6b7280",
                      fontSize: "0.9rem",
                      marginBottom: "15px",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <i className="far fa-calendar-alt"></i>{" "}
                    {new Date(noticia.fecha).toLocaleDateString("es-MX")}
                  </p>
                  <p style={{ color: "#4B5563", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "20px" }}>
                    {noticia.descripcionCorta}
                  </p>
                  <Link
                    to={`/noticias/${noticia.id}`}
                    style={{
                      background: "#D4AF37",
                      color: "#5A0C28",
                      padding: "10px 20px",
                      borderRadius: "40px",
                      fontWeight: 700,
                      display: "inline-block",
                      textDecoration: "none",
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
                    Leer más <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link
              to="/noticias"
              style={{
                background: "#5A0C28",
                color: "white",
                padding: "14px 36px",
                borderRadius: "40px",
                textDecoration: "none",
                fontWeight: "700",
                display: "inline-block",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#9D2449";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#5A0C28";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Ver todas las noticias <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>


<section
  ref={rutaRef}
  style={{
    padding: isMobile ? "60px 20px" : "90px 20px",
    background: "linear-gradient(180deg, #ffffff 0%, #fafafc 100%)",
  }}
>
  <div
    style={{
      maxWidth: "1200px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      gap: "60px",
      alignItems: "center",
    }}
  >

    <div>
      <h2
        style={{
          fontSize: isMobile ? "2rem" : "2.4rem",
          fontWeight: 800,
          color: "#5A0C28",
          marginBottom: "20px",
          position: "relative",
          paddingBottom: "15px",
        }}
      >
        Ruta 286
        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "80px",
            height: "4px",
            background: "#D4AF37",
            borderRadius: "4px",
          }}
        />
      </h2>

      <h3
        style={{
          fontSize: "1.6rem",
          fontWeight: 700,
          color: "#9D2449",
          marginBottom: "20px",
        }}
      >
        Acuerdo 286 SEP
      </h3>

      <p
        style={{
          fontSize: "1.1rem",
          lineHeight: 1.7,
          color: "#374151",
          marginBottom: "20px",
        }}
      >
        Es un ordenamiento de la Secretaría de Educación Pública (SEP) que
        permite acreditar conocimientos adquiridos de forma autodidacta o
        mediante la experiencia laboral.
      </p>

      <p
        style={{
          fontSize: "1rem",
          lineHeight: 1.7,
          color: "#4B5563",
          marginBottom: "30px",
          borderLeft: "4px solid #D4AF37",
          paddingLeft: "18px",
          fontStyle: "italic",
        }}
      >
        Obtén tu certificado oficial demostrando tus conocimientos sin necesidad
        de cursar estudios formales.
      </p>

      <Link
        to="/ruta286"
        style={{
          background: "#D4AF37",
          color: "#5A0C28",
          padding: "14px 34px",
          borderRadius: "40px",
          textDecoration: "none",
          fontWeight: 700,
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          transition: "all 0.3s",
          boxShadow: "0 10px 20px rgba(212,175,55,0.25)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#C99B2E";
          e.currentTarget.style.transform = "translateY(-3px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#D4AF37";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Conoce todos los detalles <i className="fas fa-arrow-right"></i>
      </Link>
    </div>

    <div
      style={{
        background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
        borderRadius: "30px",
        padding: "40px 30px",
        color: "white",
        textAlign: "center",
        boxShadow: "0 25px 40px rgba(90,12,40,0.25)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = "0 35px 55px rgba(90,12,40,0.35)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 25px 40px rgba(90,12,40,0.25)";
      }}
    >

      <div
        style={{
          position: "absolute",
          top: "-40px",
          right: "-40px",
          width: "220px",
          height: "220px",
          background: "rgba(212,175,55,0.12)",
          borderRadius: "50%",
          filter: "blur(70px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "-50px",
          left: "-50px",
          width: "200px",
          height: "200px",
          background: "rgba(255,255,255,0.06)",
          borderRadius: "50%",
          filter: "blur(60px)",
        }}
      />

      {/* CONTENIDO */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <i
          className="fas fa-chart-line"
          style={{
            fontSize: "4rem",
            color: "#D4AF37",
            marginBottom: "20px",
          }}
        />

        <h4
          style={{
            fontSize: "1.7rem",
            fontWeight: 700,
            marginBottom: "15px",
            color: "#f0f0f0"
          }}
        >
          ¿Sabías que...?
        </h4>

        <div
          style={{
            fontSize: "3.5rem",
            fontWeight: 800,
            color: "#D4AF37",
            marginBottom: "10px",
          }}
        >
          +{contador.toLocaleString()}
        </div>

        <p
          style={{
            fontSize: "1.1rem",
            opacity: 0.9,
            marginBottom: "25px",
              color: "#f0f0f0"
          }}
        >
          personas se han certificado mediante esta vía.
        </p>

        {/* BADGES */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "18px",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              background: "rgba(212,175,55,0.2)",
              border: "1px solid #D4AF37",
              borderRadius: "40px",
              padding: "8px 18px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.95rem",
              fontWeight: 600,
            }}
          >
            <i className="fas fa-university" style={{ color: "#D4AF37" }}></i>
            SEP
          </span>

          <span
            style={{
              background: "rgba(212,175,55,0.2)",
              border: "1px solid #D4AF37",
              borderRadius: "40px",
              padding: "8px 18px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.95rem",
              fontWeight: 600,
            }}
          >
            <i className="fas fa-check-circle" style={{ color: "#D4AF37" }}></i>
            Validez oficial
          </span>
        </div>
      </div>
    </div>
  </div>
</section>

      {selectedCarrera && (
        <InscripcionModal carrera={selectedCarrera} onClose={() => setSelectedCarrera(null)} />
      )}
<ChatBot />
      <SharedFooter />
    </div>
  );
}