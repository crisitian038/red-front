import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import { getNoticiasPublicadas } from "../../api/noticias.api";
import "../../assets/styles/global.css";

export default function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔍 filtros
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

  // 🔹 aplicar búsqueda + orden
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
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* CONTENIDO */}
      <section style={{ padding: "60px 20px", background: "#f6f8fb", flex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "2.5rem",
              color: "var(--azul-oscuro)",
              marginBottom: "30px",
              textAlign: "center",
            }}
          >
            Noticias Relevantes
          </h1>

          {/* ================= BUSCADOR ================= */}
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "40px",
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
              alignItems: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <input
              type="text"
              placeholder="🔍 Buscar noticia..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                minWidth: "240px",
                padding: "12px",
                borderRadius: "8px",
                border: "2px solid #ddd",
                fontSize: "1rem",
              }}
            />

            <select
              value={ordenFecha}
              onChange={(e) => setOrdenFecha(e.target.value)}
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "2px solid #ddd",
                fontSize: "1rem",
              }}
            >
              <option value="desc">Más recientes</option>
              <option value="asc">Más antiguas</option>
            </select>

            <span style={{ color: "#666", fontSize: "0.9rem" }}>
              {noticiasFiltradas.length} resultado(s)
            </span>
          </div>

          {/* ================= GRID ================= */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "30px",
            }}
          >
            {loading ? (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "40px",
                  color: "#666",
                }}
              >
                <i className="fas fa-spinner fa-spin"></i> Cargando noticias...
              </div>
            ) : noticiasFiltradas.length === 0 ? (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "40px",
                  color: "#666",
                }}
              >
                No se encontraron noticias
              </div>
            ) : (
              noticiasFiltradas.map((noticia) => (
                <div
                  key={noticia.id}
                  style={{
                    background: "white",
                    padding: "30px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                    transition: "all 0.3s",
                    border: "2px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow =
                      "0 10px 30px rgba(90, 12, 40, 0.18)";
                    e.currentTarget.style.borderColor = "var(--naranja)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 15px rgba(0,0,0,0.1)";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  {/* Imagen */}
                  {noticia.imagen && (
                    <img
                      src={noticia.imagen}
                      alt={noticia.titulo}
                      style={{
                        width: "100%",
                        height: "180px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        marginBottom: "15px",
                      }}
                    />
                  )}

                  <h3
                    style={{
                      color: "var(--azul-oscuro)",
                      marginBottom: "10px",
                      fontSize: "1.4rem",
                    }}
                  >
                    {noticia.titulo}
                  </h3>

                  <p
                    style={{
                      color: "#777",
                      fontSize: "0.9rem",
                      marginBottom: "10px",
                    }}
                  >
                    <i className="far fa-calendar"></i>{" "}
                    {noticia.fecha || "Fecha no disponible"}
                  </p>

                  <p
                    style={{
                      color: "#555",
                      lineHeight: 1.6,
                      marginBottom: "20px",
                    }}
                  >
                    {noticia.descripcionCorta ||
                      noticia.contenido?.substring(0, 120) + "..."}
                  </p>

                  <Link
                    to={`/noticias/${noticia.id}`}
                    style={{
                      display: "inline-block",
                      background: "var(--azul-oscuro)",
                      color: "white",
                      padding: "10px 22px",
                      borderRadius: "6px",
                      textDecoration: "none",
                      fontWeight: "600",
                      transition: "all 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--naranja)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "var(--azul-oscuro)";
                    }}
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
