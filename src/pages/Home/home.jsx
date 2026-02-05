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

  const NOTICIAS_POR_PAGINA = 2;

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

        setNoticias(ordenadas.slice(0, 5));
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

  /* =========================
     TEMA
  ========================= */
  useEffect(() => {
    const saved = localStorage.getItem("rem-dark");
    setIsDarkTheme(saved === "1");
    if (saved === "1") document.body.classList.add("dark-theme");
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

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2.6rem", lineHeight: 1.05, marginBottom: "18px", fontWeight: 800, color: "#e8fbfa" }}>
            Titulación por Experiencia Laboral en México.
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
      <section style={{ padding: "60px 20px", background: "#f6f8fb" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: "2rem",
              color: "#5A0C28",
              marginBottom: "40px",
            }}
          >
            Nuestras Noticias
          </h2>

          {/* CARDS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "30px",
            }}
          >
            {noticiasVisibles.map((noticia) => (
              <div
                key={noticia.id}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,.1)",
                }}
              >
                <div
                  style={{
                    height: "200px",
                    backgroundImage: `url(${noticia.imagen})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />

                <div style={{ padding: "20px" }}>
                  <h3 style={{ color: "#5A0C28" }}>
                    {noticia.titulo}
                  </h3>

                  <p style={{ color: "#6b7280", fontSize: ".95rem" }}>
                    {noticia.descripcionCorta}
                  </p>

                  <div style={{ textAlign: "right", marginTop: "20px" }}>
                    <Link
                      to={`/noticias/${noticia.id}`}
                      style={{
                        color: "#9D2449",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      Leer más →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CONTROLES */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              marginTop: "30px",
            }}
          >
            <button
              onClick={anteriorNoticias}
              style={{
                background: "#5A0C28",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              ← Anterior
            </button>

            <button
              onClick={siguienteNoticias}
              style={{
                background: "#D4AF37",
                color: "#5A0C28",
                border: "none",
                padding: "10px 18px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Siguiente →
            </button>
          </div>
        </div>
      </section>


      {/* CARRERAS PREVIEW */}
      <section style={{ padding: "60px 20px", background: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: "2rem", color: "#5A0C28", marginBottom: "40px", position: "relative", paddingBottom: "10px" }}>
            Oferta Educativa Destacada
            <span style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "60px", height: "3px", background: "#D4AF37" }}></span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "25px", marginBottom: "40px" }}>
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
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
                    transition: "all 0.3s",
                    border: "1px solid #e0e0e0",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.12)";
                    e.currentTarget.style.borderColor = "#D4AF37";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
                    e.currentTarget.style.borderColor = "#e0e0e0";
                  }}
                >
                  <div style={{ height: "180px", overflow: "hidden", position: "relative", background: "linear-gradient(135deg, #5A0C28, #9D2449)" }}>
                    <i
                      className="fas fa-book"
                      style={{
                        fontSize: "4rem",
                        color: "rgba(255,255,255,0.3)",
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                      }}
                    ></i>
                  </div>
                  <div style={{ padding: "20px", display: "flex", flexDirection: "column" }}>
                    <h3 style={{ margin: "0 0 10px", fontSize: "1.25rem", color: "#5A0C28" }}>{carrera.nombre}</h3>
                    <p style={{ color: "#6b7280", fontSize: "0.95rem", flex: 1 }}>{carrera.descripcion}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "15px", paddingTop: "15px", borderTop: "1px solid #e0e0e0" }}>
                      <span style={{ color: "#9D2449", fontSize: "0.9rem", fontWeight: 500 }}>
                        <i className="fas fa-map-marker-alt" style={{ marginRight: "5px" }}></i> {carrera.modalidad}
                      </span>
                      <button
                        onClick={() => setSelectedCarrera(carrera)}
                        style={{
                          background: "#D4AF37",
                          color: "#5A0C28",
                          padding: "8px 16px",
                          borderRadius: "6px",
                          border: "none",
                          fontWeight: "600",
                          fontSize: "0.9rem",
                          display: "inline-block",
                          transition: "all 0.3s",
                          cursor: "pointer"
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
                        Inscribirse
                      </button>
                    </div>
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
                padding: "12px 30px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "700",
                display: "inline-block",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#9D2449";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#5A0C28";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Ver todas las carreras <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* RUTA 286 SECTION */}
      <section style={{ padding: "60px 20px", background: "#f6f8fb" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", color: "#5A0C28", marginBottom: "20px", position: "relative", paddingBottom: "10px", display: "inline-block" }}>
            Ruta 286 — Acuerdo 286
            <span style={{ position: "absolute", bottom: 0, left: 0, width: "60px", height: "3px", background: "#D4AF37" }}></span>
          </h2>
          <p style={{ maxWidth: "700px", margin: "20px auto 40px", color: "#6b7280", lineHeight: "1.6" }}>
            Es un ordenamiento de la Secretaría de Educación Pública (SEP) que establece lineamientos para la acreditación de conocimientos adquiridos de forma autodidacta o a través de la experiencia laboral.
          </p>
          <Link
            to="/ruta286"
            style={{
              background: "#D4AF37",
              color: "#5A0C28",
              padding: "12px 30px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
              display: "inline-block",
              transition: "all 0.3s",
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
            Más sobre Ruta 286
          </Link>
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
