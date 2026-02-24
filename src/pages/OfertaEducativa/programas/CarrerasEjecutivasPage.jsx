import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../../components/SharedHeader";
import SharedFooter from "../../../components/SharedFooter";
import InscripcionModal from "../../../components/InscripcionModal";
import { listarCarrerasEjecutivasPublicas } from "../../../api/carrerasEjecutivas.carrera.api";
import "../../../assets/styles/global.css";

export default function CarrerasEjecutivasPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [carreras, setCarreras] = useState([]);
  const [loadingCarreras, setLoadingCarreras] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const loadCarreras = async () => {
      try {
        const data = await listarCarrerasEjecutivasPublicas();
        setCarreras(data);
      } catch (error) {
        console.error("Error cargando carreras ejecutivas:", error);
        setCarreras([]);
      } finally {
        setLoadingCarreras(false);
      }
    };
    loadCarreras();
  }, []);

  const filteredCarreras = carreras.filter(carrera =>
    carrera.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    carrera.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      <section style={{
        background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
        color: "white",
        padding: "80px 20px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <Link
          to="/oferta-educativa"
          style={{
            position: "absolute",
            top: isMobile ? "10px" : "20px",
            left: isMobile ? "10px" : "20px",
            zIndex: 10,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "rgba(90, 12, 40, 0.8)",
            color: "white",
            padding: isMobile ? "6px 12px" : "10px 20px",
            borderRadius: "40px",
            textDecoration: "none",
            fontSize: isMobile ? "0.85rem" : "1rem",
            fontWeight: 600,
            backdropFilter: "blur(4px)",
            border: "1px solid #D4AF37",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#5A0C28";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(90, 12, 40, 0.8)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
          }}
        >
          <i className="fas fa-arrow-left"></i> Volver a Oferta Educativa
        </Link>

        <div style={{ position: "absolute", width: "500px", height: "500px", background: "rgba(212,175,55,0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", width: "400px", height: "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ fontSize: isMobile ? "2.2rem" : "3rem", fontWeight: 800, marginBottom: "1rem", textShadow: "0 4px 12px rgba(0,0,0,0.3)", color: "#ffffff" }}>
            Carreras Ejecutivas
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.2rem", maxWidth: "700px", margin: "0 auto", opacity: 0.95, color: "#f0f0f0" }}>
            Programas diseñados para profesionales en ejercicio que buscan actualizar y complementar sus conocimientos.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ background: "white", borderRadius: "32px", padding: "50px", boxShadow: "0 20px 40px rgba(0,0,0,0.05)", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "30px", textAlign: "center" }}>Modelo de Enseñanza</h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px", marginBottom: "40px" }}>
              <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
                <i className="fas fa-laptop" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px" }}></i>
                <h3 style={{ color: "#5A0C28", fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>Modalidad</h3>
                <p>100% en línea con sesiones síncronas que permiten interacción directa con docentes y compañeros.</p>
              </div>
              <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
                <i className="fas fa-calendar-alt" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px" }}></i>
                <h3 style={{ color: "#5A0C28", fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>Duración</h3>
                <p>2 años y medio. Estructura cuatrimestral que permite fluidez académica.</p>
              </div>
              <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
                <i className="fas fa-clock" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px" }}></i>
                <h3 style={{ color: "#5A0C28", fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>Horario</h3>
                <p>Sesiones sabatinas de 9:00 a.m. a 1:30 p.m. (Hora Centro).</p>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "40px" }}>
            </div>
          </div>

          <div style={{ marginTop: "60px" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "30px", textAlign: "center" }}>
              Carreras disponibles
            </h2>

            <div style={{
              background: "white",
              borderRadius: "50px",
              padding: "4px 4px 4px 20px",
              display: "flex",
              alignItems: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.03)",
              border: "1px solid rgba(212,175,55,0.2)",
              maxWidth: "500px",
              margin: "0 auto 30px",
            }}>
              <i className="fas fa-search" style={{ color: "#8c1d40", fontSize: "1rem", marginRight: "10px" }}></i>
              <input
                type="text"
                placeholder="Buscar carrera por nombre o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px 0",
                  border: "none",
                  outline: "none",
                  fontSize: "0.95rem",
                  background: "transparent",
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  style={{
                    background: "none",
                    border: "none",
                    padding: "8px 12px",
                    color: "#999",
                    cursor: "pointer",
                    fontSize: "1rem",
                  }}
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>

            {loadingCarreras ? (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37" }}></i>
                <p style={{ color: "#5A0C28", marginTop: "15px" }}>Cargando carreras...</p>
              </div>
            ) : filteredCarreras.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <i className="fas fa-graduation-cap" style={{ fontSize: "3rem", color: "#D4AF37" }}></i>
                <h3 style={{ fontSize: "1.5rem", color: "#5A0C28", marginTop: "15px" }}>
                  {searchTerm ? "No se encontraron carreras" : "No hay carreras disponibles"}
                </h3>
                <p style={{ color: "#6b7280" }}>
                  {searchTerm ? "Intenta con otros términos" : "Pronto actualizaremos nuestra oferta educativa."}
                </p>
              </div>
            ) : (
              <>
                <p style={{ textAlign: "center", color: "#6b7280", marginBottom: "20px" }}>
                  Mostrando {filteredCarreras.length} de {carreras.length} carreras
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "30px" }}>
                  {filteredCarreras.map((carrera) => (
                    <div
                      key={carrera.id}
                      style={{ background: "white", borderRadius: "24px", overflow: "hidden", boxShadow: "0 15px 35px rgba(0,0,0,0.05)", transition: "transform 0.3s", display: "flex", flexDirection: "column" }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-10px)"; e.currentTarget.style.boxShadow = "0 30px 50px rgba(90,12,40,0.15)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)"; }}
                    >
                      <div style={{ height: "180px", background: "linear-gradient(145deg, #5A0C28, #8c1d40)", position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", bottom: "20px", left: "20px", right: "20px", zIndex: 2 }}>
                          <h3 style={{ margin: 0, color: "white", fontSize: "1.9rem", fontWeight: 700, textShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>{carrera.nombre}</h3>
                          <span style={{ display: "inline-block", marginTop: "8px", background: "#D4AF37", color: "#5A0C28", padding: "6px 16px", borderRadius: "40px", fontSize: "0.85rem", fontWeight: 700, textTransform: "uppercase" }}>
                            <i className="fas fa-graduation-cap" style={{ marginRight: "6px" }}></i> {carrera.modalidad}
                          </span>
                        </div>
                        <i className="fas fa-book-open" style={{ position: "absolute", bottom: "-15px", right: "-15px", fontSize: "8rem", color: "rgba(255,255,255,0.08)", transform: "rotate(5deg)" }}></i>
                      </div>
                      <div style={{ padding: "25px", display: "flex", flexDirection: "column", flex: 1 }}>
                        <p style={{ color: "#374151", fontSize: "1rem", lineHeight: 1.6, marginBottom: "20px", flex: 1 }}>{carrera.descripcion}</p>
                        <button
                          onClick={() => setSelectedCarrera(carrera)}
                          style={{ background: "#D4AF37", color: "#5A0C28", padding: "12px 20px", borderRadius: "40px", border: "none", fontWeight: "700", cursor: "pointer", transition: "all 0.2s", width: "100%" }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "#C99B2E"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.transform = "translateY(0)"; }}
                        >
                          <i className="fas fa-pencil-alt"></i> Inscribirme
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {selectedCarrera && (
        <InscripcionModal
          carrera={selectedCarrera}
          programaTipo="carreras_ejecutivas"
          minAge={25}
          onClose={() => setSelectedCarrera(null)}
        />
      )}

      {modalOpen && (
        <InscripcionModal
          carrera={{ titulo: "Carreras Ejecutivas" }}
          programaTipo="carreras_ejecutivas"
          minAge={25}
          onClose={() => setModalOpen(false)}
        />
      )}

      <SharedFooter />
    </div>
  );
}