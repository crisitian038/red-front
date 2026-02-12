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
          }}>
            <div style={{ position: "absolute", width: "500px", height: "500px", background: "rgba(212, 175, 55, 0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }}></div>
          <div style={{ position: "absolute", width: "400px", height: "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }}></div>

          <div style={{ position: "relative", zIndex: 1, maxWidth: "1150px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "2.6rem", lineHeight: 1.05, marginBottom: "18px", fontWeight: 800, color: "#e8fbfa" }}>
              Noticias Relevantes
            </h1> 
            <p style={{ fontSize: "1.125rem", marginBottom: "30px", opacity: 0.9, color: "rgba(232, 251, 250, 0.9)" }}>
              Descubre las últimas novedades, eventos y actualizaciones de Red Educativa México. Mantente informado sobre todo lo relacionado con nuestra plataforma y el sector educativo. 
            </p>
            </div>
          </section>
        {/* CONTENIDO */}
        <section className="noticias-section">
          <div className="noticias-content">


            <div className="filtros-container">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder=" Buscar noticia..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />

              <select
                value={ordenFecha}
                onChange={(e) => setOrdenFecha(e.target.value)}
                className="select-orden"
              >
                <option value="desc">Más recientes</option>
                <option value="asc">Más antiguas</option>
              </select>

              <span className="result-count">
                {noticiasFiltradas.length} resultado(s)
              </span>
            </div>

            <div className="noticias-grid">
              {loading ? (
                <div className="loading-state">
                  <i className="fas fa-spinner fa-spin loading-icon"></i> 
                  Cargando noticias...
                </div>
              ) : noticiasFiltradas.length === 0 ? (
                <div className="empty-state">
                  No se encontraron noticias
                </div>
              ) : (
                noticiasFiltradas.map((noticia) => (
                  <div
                    key={noticia.id}
                    className="noticia-card"
                  >
                    {noticia.imagen && (
                      <img
                        src={noticia.imagen}
                        alt={noticia.titulo}
                        className="noticia-imagen"
                      />
                    )}

                    <h3 className="noticia-titulo">
                      {noticia.titulo}
                    </h3>

                    <p className="noticia-fecha">
                      <i className="far fa-calendar"></i>{" "}
                      {noticia.fecha || "Fecha no disponible"}
                    </p>

                    <p className="noticia-descripcion">
                      {noticia.descripcionCorta ||
                        noticia.contenido?.substring(0, 120) + "..."}
                    </p>

                    <Link
                      to={`/noticias/${noticia.id}`}
                      className="leer-mas-button"
                    >
                      Leer más →
                    </Link>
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