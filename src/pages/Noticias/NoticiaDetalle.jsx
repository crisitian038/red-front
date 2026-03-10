  import { useEffect, useState } from "react";
  import { useParams, Link } from "react-router-dom";
  import SharedHeader from "../../components/SharedHeader";
  import SharedFooter from "../../components/SharedFooter";
  import { getNoticiaById } from "../../api/noticias.api";
  import "../../assets/styles/noticia-detalle.css";
  import ChatBot from "../../components/ChatBot";
  
  export default function NoticiaDetalle() {
    const { id } = useParams();
    const [noticia, setNoticia] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
      const handleResize = () => setIsMobile(window.innerWidth <= 768);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
      const loadNoticia = async () => {
        try {
          const data = await getNoticiaById(id);
          setNoticia(data);
          setError(null);
        } catch (error) {
          console.error("Error cargando noticia", error);
          setError("No se pudo cargar la noticia");
        } finally {
          setLoading(false);
        }
      };
      loadNoticia();
    }, [id]);

    const formatFecha = (fecha) => {
      if (!fecha) return "";
      return new Date(fecha).toLocaleDateString("es-MX", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    };

    if (loading) {
      return (
        <div className="noticia-detalle-container">
          <SharedHeader />
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <i className="fas fa-spinner fa-spin" style={{ fontSize: "3rem", color: "#D4AF37" }}></i>
            <p style={{ color: "#5A0C28", marginTop: "20px", fontSize: "1.2rem" }}>Cargando noticia...</p>
          </div>
          <SharedFooter />
        </div>
      );
    }

    if (error || !noticia) {
      return (
        <div className="noticia-detalle-container">
          <SharedHeader />
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <i className="fas fa-exclamation-circle" style={{ fontSize: "4rem", color: "#8c1d40", marginBottom: "20px" }}></i>
            <h2 style={{ color: "#5A0C28", fontSize: "2rem", marginBottom: "10px" }}>{error || "No se encontró la noticia"}</h2>
            <Link
              to="/noticias"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "20px",
                background: "#D4AF37",
                color: "#5A0C28",
                padding: "12px 30px",
                borderRadius: "40px",
                textDecoration: "none",
                fontWeight: 600,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C99B2E";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#D4AF37";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <i className="fas fa-arrow-left"></i>
              Volver a noticias
            </Link>
          </div>
          <SharedFooter />
        </div>
      );
    }

    return (
      <div className="noticia-detalle-container">
        <SharedHeader />

        {/* Contenido principal - sin hero, todo dentro de tarjeta */}
        <section style={{ padding: isMobile ? "40px 20px" : "60px 20px", background: "#fafafc" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            {/* Tarjeta blanca */}
            <div
              style={{
                background: "white",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
                border: "1px solid rgba(212,175,55,0.1)",
              }}
            >
              {/* Imagen */}
              {noticia.imagen && (
                <div
                  style={{
                    height: isMobile ? "250px" : "400px",
                    backgroundImage: `url(${noticia.imagen})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                />
              )}

              {/* Cuerpo */}
              <div style={{ padding: isMobile ? "30px" : "50px" }}>
                {/* Título con línea decorativa (ahora dentro de la tarjeta) */}
                <h1
                  style={{
                    fontSize: isMobile ? "2rem" : "2.6rem",
                    fontWeight: 800,
                    color: "#5A0C28",
                    margin: "0 0 20px",
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                    position: "relative",
                    paddingBottom: "20px",
                  }}
                >
                  {noticia.titulo}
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
                  ></span>
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: 0,
                      width: "40px",
                      height: "8px",
                      borderRadius: "4px",
                    }}
                  ></span>
                </h1>

                {/* Fecha destacada */}
                {noticia.fecha && (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      background: "rgba(212,175,55,0.1)",
                      padding: "8px 20px",
                      borderRadius: "40px",
                      color: "#5A0C28",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      marginBottom: "30px",
                      border: "1px solid rgba(212,175,55,0.3)",
                    }}
                  >
                    <i className="far fa-calendar-alt" style={{ color: "#D4AF37" }}></i>
                    {formatFecha(noticia.fecha)}
                  </div>
                )}

                {/* Descripción corta */}
                {noticia.descripcionCorta && (
                  <div
                    style={{
                      backgroundColor: "rgba(212,175,55,0.03)",
                      borderLeft: "6px solid #D4AF37",
                      borderRadius: "0 16px 16px 0",
                      padding: "20px 25px",
                      marginBottom: "30px",
                      fontStyle: "italic",
                      color: "#374151",
                      fontSize: "1.1rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {noticia.descripcionCorta}
                  </div>
                )}

                {/* Contenido completo */}
                <div
                  style={{
                    fontSize: "1.05rem",
                    lineHeight: 1.8,
                    color: "#2d3748",
                    marginBottom: "40px",
                  }}
                  className="noticia-contenido"
                >
                  {noticia.contenido}
                </div>

                {/* Botones de navegación */}
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(212,175,55,0.2)",
                    paddingTop: "30px",
                  }}
                >
                  <Link
                    to="/"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "transparent",
                      color: "#5A0C28",
                      padding: "12px 24px",
                      borderRadius: "40px",
                      textDecoration: "none",
                      fontWeight: 600,
                      border: "2px solid #5A0C28",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#5A0C28";
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#5A0C28";
                    }}
                  >
                    <i className="fas fa-home"></i>
                    Inicio
                  </Link>

                  <Link
                    to="/noticias"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "#D4AF37",
                      color: "#5A0C28",
                      padding: "12px 30px",
                      borderRadius: "40px",
                      textDecoration: "none",
                      fontWeight: 700,
                      transition: "all 0.2s",
                      boxShadow: "0 8px 16px rgba(212,175,55,0.25)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#C99B2E";
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#D4AF37";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)";
                    }}
                  >
                    <i className="fas fa-arrow-left"></i>
                    Ver más noticias
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
  <ChatBot />

        <SharedFooter />
      </div>
    );
  }