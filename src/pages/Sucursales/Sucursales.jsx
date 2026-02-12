import { useState, useEffect } from "react";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import "../../assets/styles/sucursales.css";

export default function Sucursales() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sucursales = [
    {
      id: 1,
      nombre: "Av. Insurgentes Sur 1006",
      direccion: "Av. Insurgentes Sur 1006, Insurgentes San Borja, Benito Juárez, 03100 Ciudad de México, CDMX, México",
      telefono: "??",
      email: "??",
      horario: "??",
      servicios: ["Asesoría académica", "Inscripciones", "Trámites de homologación"],
      mapa: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d481749.82959198713!2d-99.17577!3d19.383413!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff9d84707483%3A0xe5b3d3b24d3fb095!2sAv.%20Insurgentes%20Sur%201006%2C%20Insurgentes%20San%20Borja%2C%20Benito%20Ju%C3%A1rez%2C%2003100%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX%2C%20M%C3%A9xico!5e0!3m2!1ses-419!2sus!4v1770740005363!5m2!1ses-419!2sus"
    },
    {
      id: 2,
      nombre: "Av. Domingo Diez 1520",
      direccion: "Av. Domingo Diez 1520, Lomas de la Selva, 62270 Cuernavaca, Mor., México",
      telefono: "800 0440 189",
      email: "admin@rededucativamexico.org",
      horario: "Lun-Vie: 9:00 - 18:00",
      servicios: ["Asesoría académica", "Inscripciones", "Talleres presenciales"],
      mapa: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d482999.754823665!2d-99.23670900000002!3d18.956361!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cdde2a85e2657b%3A0x49e80332cb30641a!2sAv.%20Domingo%20Diez%201520%2C%20Lomas%20de%20la%20Selva%2C%2062270%20Cuernavaca%2C%20Mor.%2C%20M%C3%A9xico!5e0!3m2!1ses-419!2sus!4v1770739904005!5m2!1ses-419!2sus"
    },
    {
      id: 3,
      nombre: "Calle Ojinaga 300",
      direccion: "Calle Ojinaga 300, Zona Centro, 31000 Chihuahua, Chih., México",
      telefono: "??",
      email: "??",
      horario: "??",
      servicios: ["Asesoría académica", "Inscripciones", "Certificaciones"],
      mapa: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d448227.63925193803!2d-106.073984!3d28.636402!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea435240c5abf9%3A0xe460b8f29fb4dbfd!2sCalle%20Ojinaga%20300%2C%20Zona%20Centro%2C%2031000%20Chihuahua%2C%20Chih.%2C%20M%C3%A9xico!5e0!3m2!1ses-419!2sus!4v1770740081184!5m2!1ses-419!2sus"
    },
    {
      id: 4,
      nombre: "Santiago de Querétaro",
      direccion: "Av. Adolfo López Mateos 25, Centro, 57000 Nezahualcóyotl, Estado de México",
      telefono: "??",
      email: "??",
      horario: "??",
      servicios: ["Asesoría académica", "Inscripciones", "Orientación laboral"],
      mapa: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d477990.78968339774!2d-100.425238!3d20.616501!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d35b8fdc5b9255%3A0x97b094aa561b832f!2sSantiago%20de%20Quer%C3%A9taro%2C%20Qro.%2C%20M%C3%A9xico!5e0!3m2!1ses-419!2sus!4v1770740155363!5m2!1ses-419!2sus"
    },
  ];

  const filteredSucursales = sucursales.filter(sucursal => {
    return sucursal.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
           sucursal.direccion.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="sucursales-container">
      <SharedHeader />

      {/* HERO SECTION*/}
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
        <div style={{ position: "absolute", width: isMobile ? "300px" : "500px", height: isMobile ? "300px" : "500px", background: "rgba(212, 175, 55, 0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }}></div>
        <div style={{ position: "absolute", width: isMobile ? "250px" : "400px", height: isMobile ? "250px" : "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }}></div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: "1150px", margin: "0 auto" }}>
          <h1 style={{ fontSize: isMobile ? "clamp(2rem, 8vw, 2.6rem)" : "2.8rem", lineHeight: 1.1, marginBottom: "18px", fontWeight: 800, color: "#e8fbfa", textShadow: "0 4px 12px rgba(0,0,0,0.2)", letterSpacing: "-0.02em" }}>
            Nuestras sucursales
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.25rem", marginBottom: "30px", opacity: 0.95, color: "rgba(232, 251, 250, 0.95)", maxWidth: "800px", marginLeft: "auto", marginRight: "auto" }}>
            Contamos con una red de sucursales estratégicamente ubicadas para brindarte atención personalizada y acompañamiento en tu camino educativo.
          </p>
        </div>
      </section>

      {/* SUCURSALES SECTION */}
      <section style={{ padding: isMobile ? "60px 20px" : "80px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          
          <div style={{ maxWidth: "700px", margin: "0 auto 60px", textAlign: "center" }}>
            <div style={{
              background: "white",
              borderRadius: "50px",
              padding: "6px 6px 6px 20px",
              display: "flex",
              alignItems: "center",
              boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
              border: "1px solid rgba(212,175,55,0.2)",
              transition: "box-shadow 0.3s"
            }}>
              <i className="fas fa-search" style={{ color: "#8c1d40", fontSize: "1.2rem", marginRight: "10px" }}></i>
              <input
                type="text"
                placeholder="Buscar sucursal por nombre o dirección..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  flex: 1,
                  padding: "18px 0",
                  border: "none",
                  outline: "none",
                  fontSize: "1rem",
                  background: "transparent"
                }}
                onFocus={(e) => e.currentTarget.parentElement.style.boxShadow = "0 20px 40px rgba(212,175,55,0.15)"}
                onBlur={(e) => e.currentTarget.parentElement.style.boxShadow = "0 15px 35px rgba(0,0,0,0.05)"}
              />
              <button style={{
                background: "#D4AF37",
                border: "none",
                padding: "14px 28px",
                borderRadius: "40px",
                color: "#5A0C28",
                fontWeight: 700,
                fontSize: "0.95rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#C99B2E"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Buscar
              </button>
            </div>
            <p style={{ marginTop: "16px", color: "#6b7280", fontSize: "0.95rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <i className="fas fa-map-marker-alt" style={{ color: "#D4AF37" }}></i>
              Encuentra tu sucursal más cercana
            </p>
          </div>

          {/* ===== LISTA DE SUCURSALES ===== */}
          {filteredSucursales.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", background: "white", borderRadius: "24px", boxShadow: "0 15px 35px rgba(0,0,0,0.05)" }}>
              <i className="fas fa-map-marker-alt" style={{ fontSize: "3rem", color: "#D4AF37", marginBottom: "20px" }}></i>
              <h3 style={{ fontSize: "1.5rem", color: "#5A0C28", marginBottom: "10px" }}>No se encontraron sucursales</h3>
              <p style={{ color: "#6b7280" }}>Intenta con otros términos de búsqueda</p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "40px" }}>
              {filteredSucursales.map((sucursal) => (
                <div
                  key={sucursal.id}
                  style={{
                    background: "white",
                    borderRadius: "32px",
                    overflow: "hidden",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.03)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    border: "1px solid rgba(212,175,55,0.1)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow = "0 30px 60px rgba(90,12,40,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.03)";
                  }}
                >
                  {/* HEADER CON GRADIENTE */}
                  <div style={{
                    background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
                    padding: "25px 30px",
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    flexWrap: isMobile ? "wrap" : "nowrap"
                  }}>
                    <div style={{
                      width: "60px",
                      height: "60px",
                      background: "rgba(212,175,55,0.2)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <i className="fas fa-map-marker-alt" style={{ fontSize: "1.8rem", color: "#D4AF37" }}></i>
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{
                        background: "#D4AF37",
                        color: "#5A0C28",
                        padding: "6px 16px",
                        borderRadius: "40px",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        display: "inline-block",
                        marginBottom: "8px"
                      }}>
                        SUCURSAL
                      </span>
                      <h2 style={{
                        margin: 0,
                        color: "white",
                        fontSize: isMobile ? "1.6rem" : "1.9rem",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        textShadow: "0 2px 8px rgba(0,0,0,0.2)"
                      }}>
                        {sucursal.nombre}
                      </h2>
                    </div>
                  </div>

                  <div style={{ padding: isMobile ? "25px" : "30px" }}>
                    <div style={{
                      display: "grid",
                      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                      gap: "30px"
                    }}>
                      <div>
                        <div style={{ display: "grid", gap: "20px" }}>
                          <div style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                            <div style={{
                              width: "40px",
                              height: "40px",
                              background: "rgba(140,29,64,0.1)",
                              borderRadius: "12px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0
                            }}>
                              <i className="fas fa-map-marker-alt" style={{ color: "#8c1d40", fontSize: "1.1rem" }}></i>
                            </div>
                            <div>
                              <h4 style={{ margin: "0 0 6px", fontSize: "1rem", fontWeight: 600, color: "#5A0C28" }}>Dirección</h4>
                              <p style={{ margin: 0, color: "#4B5563", lineHeight: 1.6, fontSize: "0.95rem" }}>{sucursal.direccion}</p>
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                            <div style={{
                              width: "40px",
                              height: "40px",
                              background: "rgba(140,29,64,0.1)",
                              borderRadius: "12px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0
                            }}>
                              <i className="fas fa-phone" style={{ color: "#8c1d40", fontSize: "1.1rem" }}></i>
                            </div>
                            <div>
                              <h4 style={{ margin: "0 0 6px", fontSize: "1rem", fontWeight: 600, color: "#5A0C28" }}>Teléfono</h4>
                              <p style={{ margin: 0, color: "#4B5563", fontSize: "0.95rem" }}>{sucursal.telefono || "Próximamente"}</p>
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                            <div style={{
                              width: "40px",
                              height: "40px",
                              background: "rgba(140,29,64,0.1)",
                              borderRadius: "12px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0
                            }}>
                              <i className="fas fa-envelope" style={{ color: "#8c1d40", fontSize: "1.1rem" }}></i>
                            </div>
                            <div>
                              <h4 style={{ margin: "0 0 6px", fontSize: "1rem", fontWeight: 600, color: "#5A0C28" }}>Email</h4>
                              <p style={{ margin: 0, color: "#4B5563", fontSize: "0.95rem" }}>{sucursal.email || "Próximamente"}</p>
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                            <div style={{
                              width: "40px",
                              height: "40px",
                              background: "rgba(140,29,64,0.1)",
                              borderRadius: "12px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0
                            }}>
                              <i className="fas fa-clock" style={{ color: "#8c1d40", fontSize: "1.1rem" }}></i>
                            </div>
                            <div>
                              <h4 style={{ margin: "0 0 6px", fontSize: "1rem", fontWeight: 600, color: "#5A0C28" }}>Horario</h4>
                              <p style={{ margin: 0, color: "#4B5563", fontSize: "0.95rem" }}>{sucursal.horario || "Próximamente"}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div style={{
                          borderRadius: "20px",
                          overflow: "hidden",
                          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                          height: "250px",
                          border: "1px solid rgba(212,175,55,0.2)"
                        }}>
                          <iframe
                            src={sucursal.mapa}
                            width="100%"
                            height="100%"
                            loading="lazy"
                            title={`Mapa de ${sucursal.nombre}`}
                            allowFullScreen
                            style={{ border: 'none' }}
                          />
                        </div>
                      </div>
                    </div>

                    <div style={{
                      display: "flex",
                      gap: isMobile ? "12px" : "20px",
                      marginTop: "30px",
                      paddingTop: "25px",
                      borderTop: "1px solid rgba(212,175,55,0.2)",
                      flexWrap: isMobile ? "wrap" : "nowrap"
                    }}>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sucursal.direccion)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: "#D4AF37",
                          color: "#5A0C28",
                          padding: isMobile ? "12px 20px" : "14px 28px",
                          borderRadius: "40px",
                          textDecoration: "none",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "10px",
                          transition: "all 0.2s",
                          boxShadow: "0 8px 16px rgba(212,175,55,0.25)",
                          border: "none",
                          cursor: "pointer",
                          flex: isMobile ? "1 1 auto" : "0 1 auto"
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
                        <i className="fas fa-directions"></i>
                        {isMobile ? "Ver mapa" : "Ver en Google Maps"}
                      </a>

                      <a
                        href={`tel:${sucursal.telefono.replace(/\s/g, '')}`}
                        style={{
                          background: "#5A0C28",
                          color: "white",
                          padding: isMobile ? "12px 20px" : "14px 28px",
                          borderRadius: "40px",
                          textDecoration: "none",
                          fontWeight: 600,
                          fontSize: "0.95rem",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "10px",
                          transition: "all 0.2s",
                          border: "none",
                          cursor: "pointer",
                          flex: isMobile ? "1 1 auto" : "0 1 auto"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#9D2449";
                          e.currentTarget.style.transform = "translateY(-3px)";
                          e.currentTarget.style.boxShadow = "0 12px 20px rgba(90,12,40,0.2)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#5A0C28";
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <i className="fas fa-phone"></i>
                        Llamar
                      </a>

                      <a
                        href={`mailto:${sucursal.email}`}
                        style={{
                          background: "transparent",
                          color: "#5A0C28",
                          padding: isMobile ? "12px 20px" : "14px 28px",
                          borderRadius: "40px",
                          textDecoration: "none",
                          fontWeight: 600,
                          fontSize: "0.95rem",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "10px",
                          transition: "all 0.2s",
                          border: "1px solid #5A0C28",
                          cursor: "pointer",
                          flex: isMobile ? "1 1 auto" : "0 1 auto"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "rgba(90,12,40,0.05)";
                          e.currentTarget.style.transform = "translateY(-3px)";
                          e.currentTarget.style.boxShadow = "0 8px 16px rgba(90,12,40,0.05)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <i className="fas fa-envelope"></i>
                        Email
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* INFORMACIÓN ADICIONAL */}
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
            gap: "30px",
            marginTop: "60px"
          }}>
            <div style={{
              background: "white",
              borderRadius: "24px",
              padding: "30px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.03)",
              border: "1px solid rgba(212,175,55,0.1)",
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}>
              <div style={{
                width: "60px",
                height: "60px",
                background: "rgba(212,175,55,0.1)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}>
                <i className="fas fa-info-circle" style={{ fontSize: "1.8rem", color: "#D4AF37" }}></i>
              </div>
              <div>
                <h4 style={{ margin: "0 0 8px", fontSize: "1.2rem", fontWeight: 700, color: "#5A0C28" }}>Horarios de atención</h4>
                <p style={{ margin: 0, color: "#4B5563", lineHeight: 1.6 }}>Todas nuestras sucursales atienden de lunes a viernes. Algunas cuentan con horario extendido los sábados.</p>
              </div>
            </div>
            <div style={{
              background: "white",
              borderRadius: "24px",
              padding: "30px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.03)",
              border: "1px solid rgba(212,175,55,0.1)",
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}>
              <div style={{
                width: "60px",
                height: "60px",
                background: "rgba(212,175,55,0.1)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}>
                <i className="fas fa-calendar-check" style={{ fontSize: "1.8rem", color: "#D4AF37" }}></i>
              </div>
              <div>
                <h4 style={{ margin: "0 0 8px", fontSize: "1.2rem", fontWeight: 700, color: "#5A0C28" }}>Agendar cita</h4>
                <p style={{ margin: 0, color: "#4B5563", lineHeight: 1.6 }}>Te recomendamos agendar una cita previa para recibir atención personalizada y evitar tiempos de espera.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}