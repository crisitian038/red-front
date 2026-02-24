import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import { getNoticiasPublicadas } from "../../api/noticias.api";
import "../../assets/styles/global.css";
import "../../assets/styles/noticias.css";

export default function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [ordenFecha, setOrdenFecha] = useState("desc");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const loadNoticias = async () => {
      try {
        const data = await getNoticiasPublicadas();
        setNoticias(data || []);
      } catch (error) {
        console.error("Error cargando noticias:", error);
        setNoticias([]);
      } finally {
        setLoading(false);
      }
    };
    loadNoticias();
  }, []);

  const noticiasFiltradas = noticias
    .filter((n) => {
      const texto = search.toLowerCase();
      return (
        n.titulo.toLowerCase().includes(texto) ||
        n.descripcionCorta?.toLowerCase().includes(texto) ||
        n.contenido?.toLowerCase().includes(texto)
      );
    })
    .sort((a, b) => {
      const fa = new Date(a.fecha || 0);
      const fb = new Date(b.fecha || 0);
      return ordenFecha === "desc" ? fb - fa : fa - fb;
    });

  return (
    <div className="noticias-container">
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
            background: "rgba(255, 255, 255, 0.05)",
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
            Noticias Relevantes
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
            Descubre las últimas novedades, eventos y actualizaciones de Red
            Educativa México. Mantente informado sobre todo lo relacionado con
            nuestra plataforma y el sector educativo.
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
          {/* ===== BUSCADOR Y FILTROS ===== */}
          <div
            style={{
              background: "white",
              borderRadius: "50px",
              padding: isMobile ? "16px 20px" : "8px 8px 8px 24px",
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "stretch" : "center",
              gap: isMobile ? "16px" : "12px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
              border: "1px solid rgba(212,175,55,0.2)",
              marginBottom: "50px",
              transition: "box-shadow 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 20px 40px rgba(212,175,55,0.15)")}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)")}
          >
            {/* Búsqueda */}
            <div style={{ display: "flex", alignItems: "center", flex: 1, gap: "10px" }}>
              <i className="fas fa-search" style={{ color: "#8c1d40", fontSize: "1.1rem" }}></i>
              <input
                type="text"
                placeholder="Buscar noticia..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  flex: 1,
                  padding: isMobile ? "12px 0" : "16px 0",
                  border: "none",
                  outline: "none",
                  fontSize: "1rem",
                  background: "transparent",
                }}
              />
            </div>

            {/* Selector de orden */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", position: "relative" }}>
              <i className="fas fa-calendar-alt" style={{ color: "#8c1d40", fontSize: "1rem" }}></i>
              <select
                value={ordenFecha}
                onChange={(e) => setOrdenFecha(e.target.value)}
                style={{
                  padding: "12px 30px 12px 16px",
                  border: "1px solid #e0e0e0",
                  borderRadius: "40px",
                  background: "white",
                  fontSize: "0.95rem",
                  color: "#5A0C28",
                  fontWeight: 500,
                  outline: "none",
                  cursor: "pointer",
                  appearance: "none",
                  backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%235A0C28'><path d='M7 10l5 5 5-5z'/></svg>")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                  backgroundSize: "16px",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#D4AF37";
                  e.target.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#e0e0e0";
                  e.target.style.boxShadow = "none";
                }}
              >
                <option value="desc">Más recientes</option>
                <option value="asc">Más antiguas</option>
              </select>
            </div>

            {/* Contador de resultados */}
            <div
              style={{
                background: "rgba(212,175,55,0.1)",
                borderRadius: "40px",
                padding: "8px 20px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                border: "1px solid rgba(212,175,55,0.3)",
                whiteSpace: "nowrap",
              }}
            >
              <i className="fas fa-newspaper" style={{ color: "#D4AF37", fontSize: "0.9rem" }}></i>
              <span style={{ fontWeight: 600, color: "#5A0C28" }}>
                {noticiasFiltradas.length} resultado(s)
              </span>
            </div>
          </div>

          {/* ===== GRID DE NOTICIAS ===== */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "30px",
            }}
          >
            {loading ? (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "60px 20px",
                  background: "white",
                  borderRadius: "24px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
                  color: "#5A0C28",
                }}
              >
                <i
                  className="fas fa-spinner fa-spin"
                  style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}
                ></i>
                <span style={{ fontSize: "1.1rem" }}>Cargando noticias...</span>
              </div>
            ) : noticiasFiltradas.length === 0 ? (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "60px 20px",
                  background: "white",
                  borderRadius: "24px",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                }}
              >
                <i
                  className="fas fa-newspaper"
                  style={{ fontSize: "3rem", color: "#D4AF37", marginBottom: "20px", display: "block" }}
                ></i>
                <h3 style={{ fontSize: "1.5rem", color: "#5A0C28", marginBottom: "10px" }}>
                  No se encontraron noticias
                </h3>
                <p style={{ color: "#6b7280" }}>Intenta con otros términos de búsqueda</p>
              </div>
            ) : (
              noticiasFiltradas.map((noticia) => (
                <div
                  key={noticia.id}
                  style={{
                    background: "white",
                    borderRadius: "24px",
                    overflow: "hidden",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    display: "flex",
                    flexDirection: "column",
                    border: "1px solid rgba(212,175,55,0.1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow = "0 30px 50px rgba(90,12,40,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)";
                  }}
                >
                  {/* Imagen con zoom */}
                  {noticia.imagen && (
                    <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          backgroundImage: `url(${noticia.imagen})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          transition: "transform 0.5s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                    </div>
                  )}

                  {/* Contenido */}
                  <div style={{ padding: "25px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <h3
                      style={{
                        margin: "0 0 12px",
                        fontSize: "1.4rem",
                        fontWeight: 700,
                        color: "#5A0C28",
                        lineHeight: 1.3,
                      }}
                    >
                      {noticia.titulo}
                    </h3>

                    <p
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        color: "#8c1d40",
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        marginBottom: "15px",
                      }}
                    >
                      <i className="far fa-calendar-alt"></i>
                      {noticia.fecha || "Fecha no disponible"}
                    </p>

                    <p
                      style={{
                        color: "#4B5563",
                        fontSize: "0.98rem",
                        lineHeight: 1.6,
                        marginBottom: "20px",
                        flex: 1,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {noticia.descripcionCorta || noticia.contenido?.substring(0, 120) + "..."}
                    </p>

                    <Link
                      to={`/noticias/${noticia.id}`}
                      style={{
                        background: "#D4AF37",
                        color: "#5A0C28",
                        padding: "12px 24px",
                        borderRadius: "40px",
                        textDecoration: "none",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        transition: "all 0.2s",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 8px 16px rgba(212,175,55,0.25)",
                        marginTop: "auto",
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
                      <span>Leer más</span>
                      <i className="fas fa-arrow-right" style={{ fontSize: "0.85rem" }}></i>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}