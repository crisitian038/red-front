import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import { getNoticiaById } from "../../api/noticias.api";
import "../../assets/styles/noticia-detalle.css";

export default function NoticiaDetalle() {
  const { id } = useParams();
  const [noticia, setNoticia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
        <div className="loading-state">
          <i className="fas fa-spinner fa-spin loading-icon"></i>
          Cargando noticia...
        </div>
        <SharedFooter />
      </div>
    );
  }

  if (error || !noticia) {
    return (
      <div className="noticia-detalle-container">
        <SharedHeader />
        <div className="error-state">
          <i className="fas fa-exclamation-circle" style={{ fontSize: "3rem", marginBottom: "1rem", color: "#f44336" }}></i>
          <h2>{error || "No se encontró la noticia"}</h2>
          <Link to="/noticias" className="volver-link" style={{ marginTop: "1rem" }}>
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

      <section className="noticia-detalle-section">
        <div className="noticia-detalle-content">
          {/* IMAGEN */}
          {noticia.imagen && (
            <div 
              className="noticia-imagen-container"
              style={{ backgroundImage: `url(${noticia.imagen})` }}
            />
          )}

          {/* CONTENIDO */}
          <div className="noticia-cuerpo">
            <h1 className="noticia-titulo">
              {noticia.titulo}
            </h1>

            {/* FECHA */}
            {noticia.fecha && (
              <p style={{ 
                color: "#777", 
                fontSize: "0.9rem", 
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <i className="far fa-calendar"></i>
                {formatFecha(noticia.fecha)}
              </p>
            )}

            {/* RESUMEN */}
            {noticia.descripcionCorta && (
              <p className="noticia-resumen">
                {noticia.descripcionCorta}
              </p>
            )}

            {/* CONTENIDO COMPLETO */}
            <div className="noticia-contenido">
              {noticia.contenido}
            </div>

            {/* VOLVER */}
            <Link to="/" className="volver-home-link">
            <i className="fas fa-arrow-left"></i>
            volver a inicio
            </Link>
            <div className="noticia-volver">
              <Link to="/noticias" className="volver-link">
                <i className="fas fa-arrow-left"></i>
                Volver a noticias
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}