import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../../components/SharedHeader";
import SharedFooter from "../../../components/SharedFooter";
import InscripcionModal from "../../../components/InscripcionModal";
import { getCarreras } from "../../../api/carreras.api";
import "../../../assets/styles/global.css";
import ChatBot from "../../../components/ChatBot";
import imagenPrueba from "../../../assets/images/prueba3.jpg";

export default function TitulacionExperienciaPage() {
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
        const data = await getCarreras();
        setCarreras(data);
      } catch (error) {
        console.error("Error cargando carreras:", error);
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

      {/* Botón fijo de volver */}
      <Link
        to="/oferta-educativa"
        style={{
          position: "fixed",
          top: isMobile ? "120px" : "140px",
          left: isMobile ? "10px" : "20px",
          zIndex: 999,
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(90, 12, 40, 0.9)",
          color: "white",
          padding: isMobile ? "8px 16px" : "10px 22px",
          borderRadius: "40px",
          textDecoration: "none",
          fontSize: isMobile ? "0.9rem" : "1rem",
          fontWeight: 600,
          backdropFilter: "blur(8px)",
          border: "1px solid #D4AF37",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#5A0C28";
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(90, 12, 40, 0.9)";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
        }}
      >
        <i className="fas fa-arrow-left"></i> Volver a Oferta Educativa
      </Link>

      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
          color: "white",
          padding: isMobile ? "60px 20px" : "80px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: isMobile ? "300px" : "500px",
            height: isMobile ? "300px" : "500px",
            background: "rgba(212,175,55,0.1)",
            borderRadius: "50%",
            top: "-150px",
            right: "-150px",
            filter: "blur(60px)",
          }}
        />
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
        />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: isMobile ? "2rem" : "3rem",
              fontWeight: 800,
              marginBottom: "1rem",
              textShadow: "0 4px 12px rgba(0,0,0,0.3)",
              color: "#ffffff",
            }}
          >
            Titulación por Experiencia Laboral
          </h1>
          <p
            style={{
              fontSize: isMobile ? "1rem" : "1.2rem",
              maxWidth: "700px",
              margin: "0 auto",
              opacity: 0.95,
              color: "#f0f0f0",
            }}
          >
            Obtén tu título profesional acreditando tus conocimientos adquiridos en el ámbito laboral.
          </p>
        </div>
      </section>

      {/* Contenido principal */}
      <section style={{ padding: isMobile ? "40px 20px" : "60px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div
            style={{
              background: "white",
              borderRadius: "32px",
              padding: isMobile ? "30px 20px" : "50px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
              marginBottom: "40px",
            }}
          >
            <h2
              style={{
                fontSize: isMobile ? "1.8rem" : "2rem",
                fontWeight: 700,
                color: "#5A0C28",
                marginBottom: "30px",
                textAlign: "center",
              }}
            >
              Modelo de Enseñanza
            </h2>

            {/* Tarjetas del modelo */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "30px",
                marginBottom: "40px",
              }}
            >
              <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
                <i className="fas fa-laptop" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px" }}></i>
                <h3 style={{ color: "#5A0C28", fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>Modalidad</h3>
                <p>100% virtual con acompañamiento docente.</p>
              </div>
              <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
                <i className="fas fa-project-diagram" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px" }}></i>
                <h3 style={{ color: "#5A0C28", fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>Aprendizaje</h3>
                <p>Basado en proyectos (caso práctico). Fortalecimiento teórico vinculado a la experiencia profesional.</p>
              </div>
              <div style={{ background: "#fafafc", padding: "25px", borderRadius: "24px" }}>
                <i className="fas fa-clock" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px" }}></i>
                <h3 style={{ color: "#5A0C28", fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>Duración</h3>
                <p>10 semanas: 8 semanas de taller de caso práctico + 2 semanas de taller de exposición profesional.</p>
              </div>
            </div>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <img 
              src={imagenPrueba}
              alt= "titulacion en dos años"
              style={{
                maxWidth: '100%', 
                borderRadius: '24px',
                boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
                border: '1px solid rgba(212,175,55,0.2)'
              }}
              />
              </div>


            
            {/* Cómo se aprende */}
            <div
              style={{
                background: "#fafafc",
                padding: isMobile ? "20px" : "30px",
                borderRadius: "24px",
                marginBottom: "40px",
              }}
            >
              <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" }}>
                📘 ¿Cómo se aprende?
              </h3>
   <ul style={{ listStyle: "none", padding: 0 }}>

  <li
    style={{
      marginBottom: "15px",
      display: "flex",
      alignItems: "flex-start",
      gap: "10px"
    }}
  >
    <i className="fas fa-check-circle"
      style={{ color: "#D4AF37", fontSize: "1.2rem", flexShrink: 0, marginTop: "3px" }}
    ></i>
    <span style={{ lineHeight: "1.5" }}>
      Sesión virtual de 2 horas por semana.
    </span>
  </li>

  <li
    style={{
      marginBottom: "15px",
      display: "flex",
      alignItems: "flex-start",
      gap: "10px"
    }}
  >
    <i className="fas fa-check-circle"
      style={{ color: "#D4AF37", fontSize: "1.2rem", flexShrink: 0, marginTop: "3px" }}
    ></i>
    <span style={{ lineHeight: "1.5" }}>
      Participación activa para recibir retroalimentación.
    </span>
  </li>

  <li
    style={{
      marginBottom: "15px",
      display: "flex",
      alignItems: "flex-start",
      gap: "10px"
    }}
  >
    <i className="fas fa-check-circle"
      style={{ color: "#D4AF37", fontSize: "1.2rem", flexShrink: 0, marginTop: "3px" }}
    ></i>
    <span style={{ lineHeight: "1.5" }}>
      Trabajo semanal orientado a la construcción del caso práctico.
    </span>
  </li>

  <li
    style={{
      marginBottom: "15px",
      display: "flex",
      alignItems: "flex-start",
      gap: "10px"
    }}
  >
    <i className="fas fa-check-circle"
      style={{ color: "#D4AF37", fontSize: "1.2rem", flexShrink: 0, marginTop: "3px" }}
    ></i>
    <span style={{ lineHeight: "1.5" }}>
      Acompañamiento académico durante todo el proceso.
    </span>
  </li>

</ul>
            </div>

            {/* Plataforma educativa */}
            <div
              style={{
                background: "#fafafc",
                padding: isMobile ? "20px" : "30px",
                borderRadius: "24px",
                marginBottom: "40px",
              }}
            >
              <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" }}>
                🖥️ Plataforma educativa "u.impevirtual.mx"
              </h3>
              <p style={{ color: "#374151", marginBottom: "20px" }}>Acceso con usuario y contraseña que permite:</p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  columns: isMobile ? "1" : "2",
                  columnGap: "30px",
                }}
              >
                <li style={{ marginBottom: "10px", breakInside: "avoid" }}>
                  <i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Consultar materiales y presentaciones guía.
                </li>
                <li style={{ marginBottom: "10px", breakInside: "avoid" }}>
                  <i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Conectarse a sesiones en vivo.
                </li>
                <li style={{ marginBottom: "10px", breakInside: "avoid" }}>
                  <i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Cargar avances semanales.
                </li>
                <li style={{ marginBottom: "10px", breakInside: "avoid" }}>
                  <i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Recibir retroalimentación docente.
                </li>
                <li style={{ marginBottom: "10px", breakInside: "avoid" }}>
                  <i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Acceder a contenidos de fortalecimiento y autoevaluaciones.
                </li>
                <li style={{ marginBottom: "10px", breakInside: "avoid" }}>
                  <i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Acceder a la biblioteca virtual.
                </li>
              </ul>
            </div>

            {/* Evaluación y cierre */}
            <div
              style={{
                background: "#fafafc",
                padding: isMobile ? "20px" : "30px",
                borderRadius: "24px",
                marginBottom: "40px",
              }}
            >
              <h3 style={{ color: "#5A0C28", fontSize: "1.5rem", fontWeight: 700, marginBottom: "20px" }}>
                📝 Evaluación y Cierre del Proceso
              </h3>
              <p style={{ fontWeight: 600, color: "#5A0C28", marginBottom: "10px" }}>Requisitos para pase a evaluación:</p>
              <ul style={{ listStyle: "none", padding: 0, marginBottom: "20px" }}>
                <li><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Documentos completos.</li>
                <li><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Pagos cubiertos.</li>
                <li><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Caso práctico finalizado.</li>
              </ul>
              <p style={{ fontWeight: 600, color: "#5A0C28", marginBottom: "10px" }}>Evaluaciones oficiales:</p>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Teórica: Escrita / Digital conforme a los contenidos del fortalecimiento teórico disponible en plataforma.</li>
                <li><i className="fas fa-check-circle" style={{ color: "#D4AF37", marginRight: "8px" }}></i> Oral: Defensa del caso práctico.</li>
              </ul>
            </div>

            {/* Requisitos */}
            <div
              style={{
                backgroundColor: "rgba(212,175,55,0.06)",
                borderRadius: "16px",
                padding: isMobile ? "20px" : "28px 24px",
                marginTop: "40px",
                borderLeft: "5px solid #d4af37",
              }}
            >
              <p
                style={{
                  fontSize: isMobile ? "1.1rem" : "1.22rem",
                  lineHeight: 1.6,
                  color: "#2c2c2c",
                  marginBottom: "28px",
                  textAlign: "center",
                  fontWeight: 500,
                  fontStyle: "italic",
                }}
              >
                Recuerda que para aplicar debes cumplir con los requisitos establecidos.
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "16px",
                }}
              >
                {[
                  "Mayor a 25 años",
                  "Mínimo 3 años de experiencia ejerciendo",
                  "Portafolio de evidencias",
                  "Certificado de bachillerato",
                ].map((req, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      background: "white",
                      padding: "10px 16px",
                      borderRadius: "50px",
                      boxShadow: "0 3px 10px rgba(140,29,64,0.05)",
                      border: "1px solid rgba(212,175,55,0.25)",
                      fontSize: "0.95rem",
                      fontWeight: 500,
                      textAlign: "center",
                    }}
                  >
                    <i className="fas fa-check-circle" style={{ color: "#8c1d40", fontSize: "1.1rem", flexShrink: 0 }}></i>
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Espacio para botón (si se desea) */}
            <div style={{ textAlign: "center", marginTop: "40px" }} />
          </div>

          {/* Listado de carreras con buscador */}
          <div style={{ marginTop: "60px" }}>
            <h2
              style={{
                fontSize: isMobile ? "1.8rem" : "2rem",
                fontWeight: 700,
                color: "#5A0C28",
                marginBottom: "30px",
                textAlign: "center",
              }}
            >
              Carreras disponibles
            </h2>

            {/* Buscador */}
            <div
              style={{
                background: "white",
                borderRadius: "50px",
                padding: "4px 4px 4px 20px",
                display: "flex",
                alignItems: "center",
                boxShadow: "0 5px 15px rgba(0,0,0,0.03)",
                border: "1px solid rgba(212,175,55,0.2)",
                maxWidth: "500px",
                margin: "0 auto 30px",
              }}
            >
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
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                    gap: "30px",
                  }}
                >
                  {filteredCarreras.map((carrera) => (
                    <div
                      key={carrera.id}
                      style={{
                        background: "white",
                        borderRadius: "24px",
                        overflow: "hidden",
                        boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                        transition: "transform 0.3s",
                        display: "flex",
                        flexDirection: "column",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-10px)";
                        e.currentTarget.style.boxShadow = "0 30px 50px rgba(90,12,40,0.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)";
                      }}
                    >
                      <div
                        style={{
                          height: "180px",
                          background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            bottom: "20px",
                            left: "20px",
                            right: "20px",
                            zIndex: 2,
                          }}
                        >
                          <h3
                            style={{
                              margin: 0,
                              color: "white",
                              fontSize: "1.5rem",
                              fontWeight: 700,
                              textShadow: "0 4px 12px rgba(0,0,0,0.3)",
                            }}
                          >
                            {carrera.nombre}
                          </h3>
                          <span
                            style={{
                              display: "inline-block",
                              marginTop: "8px",
                              background: "#D4AF37",
                              color: "#5A0C28",
                              padding: "4px 12px",
                              borderRadius: "40px",
                              fontSize: "0.8rem",
                              fontWeight: 700,
                              textTransform: "uppercase",
                            }}
                          >
                            <i className="fas fa-graduation-cap" style={{ marginRight: "6px" }}></i> {carrera.modalidad}
                          </span>
                        </div>
                        <i
                          className="fas fa-book-open"
                          style={{
                            position: "absolute",
                            bottom: "-15px",
                            right: "-15px",
                            fontSize: "6rem",
                            color: "rgba(255,255,255,0.08)",
                            transform: "rotate(5deg)",
                          }}
                        ></i>
                      </div>
                      <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
                        <p
                          style={{
                            color: "#374151",
                            fontSize: "0.95rem",
                            lineHeight: 1.6,
                            marginBottom: "20px",
                            flex: 1,
                          }}
                        >
                          {carrera.descripcion}
                        </p>
                        <button
                          onClick={() => setSelectedCarrera(carrera)}
                          style={{
                            background: "#D4AF37",
                            color: "#5A0C28",
                            padding: "10px 20px",
                            borderRadius: "40px",
                            border: "none",
                            fontWeight: "700",
                            cursor: "pointer",
                            transition: "all 0.2s",
                            width: "100%",
                            fontSize: "0.95rem",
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

      {/* Modales */}
      {selectedCarrera && (
        <InscripcionModal
          carrera={selectedCarrera}
          programaTipo="titulacion_experiencia"
          minAge={25}
          onClose={() => setSelectedCarrera(null)}
        />
      )}

      {modalOpen && (
        <InscripcionModal
          carrera={{ titulo: "Titulación por Experiencia Laboral" }}
          programaTipo="titulacion_experiencia"
          minAge={25}
          onClose={() => setModalOpen(false)}
        />
      )}

      <ChatBot />
      <SharedFooter />
    </div>
  );
}