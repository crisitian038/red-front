import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import InscripcionModal from "../../components/InscripcionModal";
import { getCarrerasTop } from "../../api/carreras.api";
import { getNoticiasPublicadas } from "../../api/noticias.api";
import "../../assets/styles/global.css";

export default function Home() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [carrerasData, setCarrerasData] = useState([]);
  const [loadingCarreras, setLoadingCarreras] = useState(true);

  const [noticias, setNoticias] = useState([]);
  const [noticiaIndex, setNoticiaIndex] = useState(0);
const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const NOTICIAS_POR_PAGINA = 2;

  useEffect(() => {
  const handleResize = () => setIsMobile(window.innerWidth <= 768);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);
  /* =========================
     CARGAR NOTICIAS (TOP 5)
  ========================= */
  useEffect(() => {
    const loadNoticias = async () => {
      try {
        const data = await getNoticiasPublicadas();

        const ordenadas = [...data].sort(
          (a, b) => new Date(b.fecha) - new Date(a.fecha)
        );

        setNoticias(ordenadas.slice(0, 6));
      } catch (e) {
        console.error("Error cargando noticias", e);
      }
    };
    loadNoticias();
  }, []);

  /* =========================
     AUTO SLIDE
  ========================= */
  useEffect(() => {
    if (noticias.length <= NOTICIAS_POR_PAGINA) return;

    const interval = setInterval(() => {
      setNoticiaIndex((prev) =>
        prev + NOTICIAS_POR_PAGINA >= noticias.length
          ? 0
          : prev + NOTICIAS_POR_PAGINA
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [noticias]);

  /* =========================
     CONTROLES MANUALES
  ========================= */
  const siguienteNoticias = () => {
    setNoticiaIndex((prev) =>
      prev + NOTICIAS_POR_PAGINA >= noticias.length
        ? 0
        : prev + NOTICIAS_POR_PAGINA
    );
  };

  const anteriorNoticias = () => {
    setNoticiaIndex((prev) =>
      prev - NOTICIAS_POR_PAGINA < 0
        ? Math.max(noticias.length - NOTICIAS_POR_PAGINA, 0)
        : prev - NOTICIAS_POR_PAGINA
    );
  };

  const noticiasVisibles = noticias.slice(
    noticiaIndex,
    noticiaIndex + NOTICIAS_POR_PAGINA
  );

  /* =========================
     CARGAR CARRERAS
  ========================= */
  useEffect(() => {
    const loadCarreras = async () => {
      try {
        const carreras = await getCarrerasTop();
        setCarrerasData(carreras || []);
      } catch (error) {
        console.error("Error cargando carreras:", error);
      } finally {
        setLoadingCarreras(false);
      }
    };
    loadCarreras();
  }, []);


  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* HERO SECTION */}
      <section
        style={{
          background: "linear-gradient(135deg, rgba(90, 12, 40, 0.9), rgba(157, 36, 73, 0.85))",
          color: "white",
          padding: "100px 20px",
          textAlign: "center",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative", 
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", width: "500px", height: "500px", background: "rgba(212, 175, 55, 0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }}></div>
        <div style={{ position: "absolute", width: "400px", height: "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }}></div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: "1150px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2.6rem", lineHeight: 1.05, marginBottom: "18px", fontWeight: 800, color: "#e8fbfa" }}>
            Titulación por Experiencia Laboral en México
          </h1>
          <p style={{ fontSize: "1.125rem", marginBottom: "30px", opacity: 0.9, color: "rgba(232, 251, 250, 0.9)" }}>
            Promovemos la calidad educativa a través de procesos de
evaluación confiables, válidos y pertinentes para el desarrollo del
país.
          </p>
          {/*
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              to="/login"
              style={{
                background: "#D4AF37",
                color: "#5A0C28",
                padding: "12px 30px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "1rem",
                display: "inline-block",
                transition: "all 0.3s",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 15px rgba(212, 175, 55, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(212, 175, 55, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(212, 175, 55, 0.3)";
              }}
            >
              Ir al Panel de Administración
            </Link>
          </div>*/}
        </div>
      </section>

      {/* NOTICIAS SECTION */}
<section style={{ padding: "70px 20px", background: "#f6f8fb" }}>
  <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
<h2 style={{
  textAlign: "center",
  fontSize: "2.5rem",        // más grande
  fontWeight: 800,
  color: "#5A0C28",
  marginBottom: "20px",
  position: "relative",
  paddingBottom: "20px",
  letterSpacing: "-0.02em"
}}>
  Nuestras Noticias
  <span style={{
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "100px",
    height: "4px",
    background: "#D4AF37",
    borderRadius: "4px"
  }}></span>
</h2>

    {/* CONTENEDOR DE CARDS */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "30px",
        marginTop: "40px"
      }}
    >
      {noticiasVisibles.map((noticia, idx) => (
        <div
          key={noticia.id}
          style={{
            background: "white",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            display: "flex",
            flexDirection: "column"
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
          <div style={{
            position: "relative",
            height: "220px",
            overflow: "hidden"
          }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${noticia.imagen})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transition: "transform 0.5s ease",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            />
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "linear-gradient(to top, rgba(90,12,40,0.2), transparent 60%)"
            }} />
            
            {noticia.fecha && (
              <span style={{
                position: "absolute",
                bottom: "15px",
                left: "15px",
                background: "rgba(212,175,55,0.9)",
                color: "#5A0C28",
                padding: "6px 14px",
                borderRadius: "30px",
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.5px",
                backdropFilter: "blur(4px)"
              }}>
                <i className="far fa-calendar-alt" style={{ marginRight: "6px" }}></i>
                {new Date(noticia.fecha).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}
              </span>
            )}
          </div>

          <div style={{ padding: "25px", display: "flex", flexDirection: "column", flex: 1 }}>
            <h3 style={{
              color: "#5A0C28",
              fontSize: "1.4rem",
              fontWeight: 700,
              lineHeight: 1.3,
              marginBottom: "12px"
            }}>
              {noticia.titulo}
            </h3>

            <p style={{
              color: "#4B5563",
              fontSize: "0.98rem",
              lineHeight: 1.6,
              marginBottom: "20px",
              flex: 1,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden"
            }}>
              {noticia.descripcionCorta}
            </p>

            <Link
              to={`/noticias/${noticia.id}`}
              style={{
                background: "#D4AF37",
                color: "#5A0C28",
                padding: "12px 20px",
                borderRadius: "40px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                border: "none",
                cursor: "pointer",
                marginTop: "auto",
                boxShadow: "0 8px 16px rgba(212,175,55,0.2)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C99B2E";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 12px 20px rgba(212,175,55,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#D4AF37";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.2)";
              }}
            >
              <span>Leer más</span>
              <i className="fas fa-arrow-right" style={{ fontSize: "0.85rem" }}></i>
            </Link>
          </div>
        </div>
      ))}
    </div>

    {/* CONTROLES DE NAVEGACIÓN + INDICADORES */}
    {noticias.length > NOTICIAS_POR_PAGINA && (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        marginTop: "40px"
      }}>
        {/* Botones */}
        <div style={{ display: "flex", gap: "15px" }}>
          <button
            onClick={anteriorNoticias}
            style={{
              background: "white",
              color: "#5A0C28",
              border: "1px solid #e2e8f0",
              padding: "14px 20px",
              borderRadius: "50px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f8fafc";
              e.currentTarget.style.borderColor = "#D4AF37";
              e.currentTarget.style.color = "#9D2449";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "white";
              e.currentTarget.style.borderColor = "#e2e8f0";
              e.currentTarget.style.color = "#5A0C28";
            }}
          >
            <i className="fas fa-chevron-left"></i>
            Anterior
          </button>

          <button
            onClick={siguienteNoticias}
            style={{
              background: "#5A0C28",
              color: "white",
              border: "none",
              padding: "14px 20px",
              borderRadius: "50px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 8px 16px rgba(90,12,40,0.15)",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#9D2449";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 12px 20px rgba(90,12,40,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#5A0C28";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(90,12,40,0.15)";
            }}
          >
            Siguiente
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {Array.from({ length: Math.ceil(noticias.length / NOTICIAS_POR_PAGINA) }).map((_, i) => {
            const pageIndex = i * NOTICIAS_POR_PAGINA;
            const isActive = pageIndex === noticiaIndex;
            return (
              <button
                key={i}
                onClick={() => setNoticiaIndex(pageIndex)}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  border: "none",
                  background: isActive ? "#D4AF37" : "#e2e8f0",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  padding: 0,
                  transform: isActive ? "scale(1.2)" : "scale(1)",
                  boxShadow: isActive ? "0 0 0 3px rgba(212,175,55,0.2)" : "none"
                }}
                aria-label={`Ir a página ${i + 1}`}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.background = "#cbd5e1";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.background = "#e2e8f0";
                }}
              />
            );
          })}
        </div>
      </div>
    )}
  </div>
</section>


      {/* CARRERAS PREVIEW */}
<section style={{ padding: "60px 20px", background: "white" }}>
  <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
    <h2 style={{
  textAlign: "center",
  fontSize: "2.5rem",        // más grande
  fontWeight: 800,
  color: "#5A0C28",
  marginBottom: "20px",
  position: "relative",
  paddingBottom: "20px",
  letterSpacing: "-0.02em"
}}>
  Oferta Educativa Destacada
  <span style={{
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "100px",
    height: "4px",
    background: "#D4AF37",
    borderRadius: "4px"
  }}></span>
</h2>

    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
      gap: "30px",
      marginBottom: "40px"
    }}>
      {loadingCarreras ? (
        <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#666" }}>
          <i className="fas fa-spinner fa-spin"></i> Cargando carreras...
        </div>
      ) : (
        carrerasData.map((carrera) => (
          <div
            key={carrera.id}
            style={{
              background: "white",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
              transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              border: "none",
              display: "flex",
              flexDirection: "column"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 25px 40px rgba(90, 12, 40, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.05)";
            }}
          >
            <div style={{
              height: "220px",
              background: "linear-gradient(145deg, #5A0C28, #9D2449)",
              position: "relative",
              overflow: "hidden"
            }}>
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: "radial-gradient(circle at 20% 40%, rgba(212,175,55,0.1) 2px, transparent 2px)",
                backgroundSize: "20px 20px"
              }}></div>

              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                right: "20px",
                zIndex: 2
              }}>
                <h3 style={{
                  margin: 0,
                  color: "white",
                  fontSize: "1.9rem",
                  fontWeight: 700,
                  lineHeight: 1.2,
                  textShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  letterSpacing: "-0.02em"
                }}>
                  {carrera.nombre}
                </h3>
                <span style={{
                  display: "inline-block",
                  marginTop: "8px",
                  background: "#D4AF37",
                  color: "#5A0C28",
                  padding: "6px 16px",
                  borderRadius: "40px",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
                }}>
                  <i className="fas fa-graduation-cap" style={{ marginRight: "6px" }}></i>
                  {carrera.modalidad}
                </span>
              </div>

              <i className="fas fa-university" style={{
                position: "absolute",
                bottom: "-10px",
                right: "-10px",
                fontSize: "8rem",
                color: "rgba(255,255,255,0.08)",
                transform: "rotate(5deg)"
              }}></i>
            </div>

            <div style={{
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              flex: 1
            }}>
              <p style={{
                color: "#374151",
                fontSize: "1.05rem",
                lineHeight: 1.6,
                margin: 0,
                flex: 1
              }}>
                {carrera.descripcion}
              </p>

              <button
                onClick={() => setSelectedCarrera(carrera)}
                style={{
                  background: "#D4AF37",
                  color: "#5A0C28",
                  padding: "14px 20px",
                  borderRadius: "12px",
                  border: "none",
                  fontWeight: "700",
                  fontSize: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  marginTop: "24px",
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                  width: "100%",
                  boxShadow: "0 8px 16px rgba(212, 175, 55, 0.25)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#C99B2E";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 12px 20px rgba(212, 175, 55, 0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#D4AF37";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(212, 175, 55, 0.25)";
                }}
              >
                <i className="fas fa-pencil-alt"></i>
                Inscribirme ahora
              </button>
            </div>
          </div>
        ))
      )}
    </div>

    <div style={{ textAlign: "center" }}>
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
          fontSize: "1.1rem",
          letterSpacing: "1px"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#9D2449";
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.boxShadow = "0 12px 24px rgba(90,12,40,0.25)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#5A0C28";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        Ver todas las carreras <i className="fas fa-arrow-right" style={{ marginLeft: "8px" }}></i>
      </Link>
    </div>
  </div>
</section>   
   {/* RUTA 286 SECTION */}

<section style={{
  padding: isMobile ? "50px 16px" : "80px 20px",
  background: "linear-gradient(145deg, #fafafc 0%, #ffffff 100%)",
  borderTop: "1px solid rgba(212,175,55,0.2)",
  borderBottom: "1px solid rgba(212,175,55,0.2)"
}}>
  <div style={{
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
    gap: isMobile ? "40px" : "50px",
    alignItems: "center"
  }}>
    
    <div>
      <h2 style={{
        fontSize: isMobile ? "clamp(1.8rem, 6vw, 2.2rem)" : "2.2rem",
        fontWeight: 800,
        color: "#5A0C28",
        marginBottom: "20px",
        lineHeight: 1.2,
        position: "relative",
        paddingBottom: "15px"
      }}>
        Ruta 286
        <span style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: isMobile ? "60px" : "80px",
          height: "4px",
          background: "#D4AF37",
          borderRadius: "4px"
        }}></span>
        <span style={{
          position: "absolute",
          bottom: "-4px",
          left: 0,
          width: isMobile ? "30px" : "40px",
          height: "8px",
          borderRadius: "4px"
        }}></span>
      </h2>
      
      <h3 style={{
        fontSize: isMobile ? "clamp(1.3rem, 5vw, 1.6rem)" : "1.6rem",
        fontWeight: 700,
        color: "#9D2449",
        marginBottom: "20px"
      }}>
        Acuerdo 286 SEP
      </h3>
      
      <p style={{
        fontSize: isMobile ? "1rem" : "1.1rem",
        lineHeight: 1.7,
        color: "#2d3748",
        marginBottom: "20px"
      }}>
        Es un ordenamiento de la Secretaría de Educación Pública (SEP) que establece los lineamientos para acreditar conocimientos adquiridos de forma autodidacta o a través de la experiencia laboral.
      </p>
      
      <p style={{
        fontSize: isMobile ? "0.95rem" : "1rem",
        lineHeight: 1.6,
        color: "#4a5568",
        marginBottom: "30px",
        borderLeft: "4px solid #D4AF37",
        paddingLeft: "20px",
        fontStyle: "italic"
      }}>
        Obtén tu certificado oficial sin necesidad de cursar estudios formales, demostrando tus competencias.
      </p>
      
      <Link
        to="/ruta286"
        style={{
          background: "#D4AF37",
          color: "#5A0C28",
          padding: isMobile ? "14px 24px" : "14px 32px",
          borderRadius: "40px",
          textDecoration: "none",
          fontWeight: "700",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: isMobile ? "center" : "flex-start",
          gap: "12px",
          transition: "all 0.3s",
          fontSize: isMobile ? "1rem" : "1.1rem",
          boxShadow: "0 8px 16px rgba(212,175,55,0.25)",
          border: "none",
          cursor: "pointer",
          width: isMobile ? "100%" : "auto"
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
        Conoce todos los detalles
        <i className="fas fa-arrow-right"></i>
      </Link>
    </div>
    
    <div style={{
      background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
      borderRadius: "30px",
      padding: isMobile ? "30px 20px" : "40px",
      color: "white",
      textAlign: "center",
      boxShadow: "0 25px 40px rgba(90,12,40,0.2)",
      position: "relative",
      overflow: "hidden",
      order: isMobile ? 2 : 1 
    }}>
      <div style={{
        position: "absolute",
        top: "-20px",
        right: "-20px",
        width: isMobile ? "150px" : "200px",
        height: isMobile ? "150px" : "200px",
        background: "rgba(212,175,55,0.1)",
        borderRadius: "50%",
        filter: "blur(60px)"
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "-30px",
        left: "-30px",
        width: isMobile ? "120px" : "150px",
        height: isMobile ? "120px" : "150px",
        background: "rgba(212,175,55,0.1)",
        borderRadius: "50%",
        filter: "blur(50px)"
      }}></div>
      
      <i className="fas fa-certificate" style={{
        fontSize: isMobile ? "3rem" : "4rem",
        color: "#D4AF37",
        marginBottom: "20px"
      }}></i>
      
      <h4 style={{
        fontSize: isMobile ? "1.5rem" : "1.8rem",
        fontWeight: 700,
        marginBottom: "15px",
        color: "white"
      }}>
        ¿Sabías que...?
      </h4>
      
      <div style={{
        fontSize: isMobile ? "2.5rem" : "3rem",
        fontWeight: 800,
        color: "#D4AF37",
        marginBottom: "10px"
      }}>
        +12,000
      </div>
      <p style={{
        fontSize: isMobile ? "1rem" : "1.1rem",
        color: "rgba(255,255,255,0.9)",
        opacity: 0.9,
        marginBottom: "20px"
      }}>
        personas se han certificado mediante esta vía en los últimos 2 años.
      </p>
      
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: isMobile ? "16px" : "20px",
        marginTop: "20px",
        flexWrap: "wrap"
      }}>
        <div>
          <div style={{ fontSize: isMobile ? "1.3rem" : "1.5rem", fontWeight: 700, color: "#D4AF37" }}>286</div>
          <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>Acuerdo</div>
        </div>
        <div>
          <div style={{ fontSize: isMobile ? "1.3rem" : "1.5rem", fontWeight: 700, color: "#D4AF37" }}>100%</div>
          <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>Válido SEP</div>
        </div>
      </div>
    </div>
  </div>
</section>


      {selectedCarrera && (
        <InscripcionModal
          carrera={selectedCarrera}
          onClose={() => setSelectedCarrera(null)}
        />
      )}

      <SharedFooter />
    </div>
  );
}
