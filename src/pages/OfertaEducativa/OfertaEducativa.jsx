import { useState, useEffect } from "react";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import InscripcionModal from "../../components/InscripcionModal";
import { getCarreras } from "../../api/carreras.api";
import "../../assets/styles/global.css";
import "../../assets/styles/oferta-educativa.css";
import "../../assets/styles/modals.css"; 
import BachilleratoModal from "../../components/BachilleratoModal";

export default function OfertaEducativa() {
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [carreras, setCarreras] = useState([]);
  const [loadingCarreras, setLoadingCarreras] = useState(true);
  const [openBachilleratoModal, setOpenBachilleratoModal] = useState(false);

  // Cargar carreras
  useEffect(() => {
    const loadCarreras = async () => {
      try {
        console.log("📚 Cargando carreras públicas...");
        const data = await getCarreras();
        console.log(`✅ Carreras cargadas: ${data.length}`);
        setCarreras(data);
      } catch (error) {
        console.error("❌ Error cargando carreras:", error);
        setCarreras([]);
      } finally {
        setLoadingCarreras(false);
      }
    };

    loadCarreras();
  }, []);

  return (
    <div className="oferta-container">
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
            Oferta Educativa - Programas Académicos Disponibles
          </h1> 
          <p style={{ fontSize: "1.125rem", marginBottom: "30px", opacity: 0.9, color: "rgba(232, 251, 250, 0.9)" }}>
            Descubre nuestra amplia oferta educativa con programas de bachillerato, licenciaturas e ingenierías diseñados para impulsar tu desarrollo académico y profesional.
          </p>
          </div>
        </section>
      <section className="oferta-section">
        <div className="oferta-content">

          
          {/* ===== BACHILLERATO ===== */}
          <section className="bachillerato-section" style={{ marginBottom: '3rem' }}>


  <div 
    className="bachillerato-card" 
    style={{
      backgroundColor: '#ffffff',
      borderRadius: '24px',
      padding: '32px 36px',
      boxShadow: '0 12px 28px rgba(0, 0, 0, 0.06)',
      borderLeft: '8px solid #8c1d40',
      transition: 'box-shadow 0.2s ease'
    }}
  >
    <h3 className="bachillerato-card-title" style={{
      fontSize: '2.2rem',       
      color: '#8c1d40',
      marginBottom: '16px',
      fontWeight: 700,
      lineHeight: 1.2
    }}>
      Bachillerato General
      
    </h3>
    

    <p className="bachillerato-description" style={{
      fontSize: '1.25rem',      
      lineHeight: 1.6,
      color: '#2e2e2e',
      marginBottom: '28px'
    }}>
      Forma tu futuro académico con nuestro bachillerato. 
      Inscripciones abiertas para el próximo ciclo escolar.
    </p>

    <button
      onClick={() => setOpenBachilleratoModal(true)}
      className="inscribirme-btn"
      style={{ marginTop: '8px' }}
    >
      <i className="fas fa-user-plus"></i>
      Inscribirme
    </button>
  </div>

  {openBachilleratoModal && (
    <BachilleratoModal onClose={() => setOpenBachilleratoModal(false)} />
  )}
</section>
<section style={{ marginBottom: '2.5rem' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
    <h2 className="carreras-header">
      Licenciaturas e Ingenierías
      
    </h2>
    

    <div style={{
      backgroundColor: 'rgba(212, 175, 55, 0.06)',
      borderRadius: '16px',
      padding: '28px 24px',
      marginTop: '12px',
      borderLeft: '5px solid #d4af37',
      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)'
    }}>
      <p style={{
        fontSize: '1.22rem',
        lineHeight: 1.6,
        color: '#2c2c2c',
        marginBottom: '28px',
        textAlign: 'center',
        fontWeight: 500,
        fontStyle: 'italic'
      }}>
        Forma tu futuro académico con nuestras licenciaturas e ingenierías. 
        Recuerda que para aplicar debes cumplir con los requisitos establecidos.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        {[
          'Mayor a 25 años',
          'Mínimo 3 años de experiencia ejerciendo',
          'Portafolio de evidencias',
          'Certificado de bachillerato'
        ].map((req, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              backgroundColor: 'white',
              padding: '10px 16px',
              borderRadius: '50px',
              boxShadow: '0 3px 10px rgba(140, 29, 64, 0.05)',
              border: '1px solid rgba(212, 175, 55, 0.25)',
              fontSize: '0.95rem',
              color: '#1e1e1e',
              fontWeight: 500,
              textAlign: 'center',
              height: '100%',
              minHeight: '52px'
            }}
          >
            <i className="fas fa-check-circle" style={{ color: '#8c1d40', fontSize: '1.1rem', flexShrink: 0 }}></i>
            <span style={{ lineHeight: 1.3 }}>{req}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
<div className="carreras-grid" style={{
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
  gap: "30px",
  marginTop: "40px"
}}>
  {loadingCarreras ? (
    <div style={{
      gridColumn: "1 / -1",
      textAlign: "center",
      padding: "60px 20px",
      background: "white",
      borderRadius: "24px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
      color: "#5A0C28",
      fontSize: "1.2rem"
    }}>
      <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
      Cargando carreras...
    </div>
  ) : carreras.length === 0 ? (
    <div style={{
      gridColumn: "1 / -1",
      textAlign: "center",
      padding: "60px 20px",
      background: "white",
      borderRadius: "24px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
      color: "#5A0C28"
    }}>
      <i className="fas fa-graduation-cap" style={{ fontSize: "3rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
      <h3 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>No hay carreras disponibles</h3>
      <p style={{ color: "#6b7280" }}>Pronto actualizaremos nuestra oferta educativa.</p>
    </div>
  ) : (
    carreras.map((carrera) => (
      <div
        key={carrera.id}
        className="carrera-card"
        onClick={() => setSelectedCarrera(carrera)}
        style={{
          background: "white",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
          transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          display: "flex",
          flexDirection: "column",
          cursor: "pointer",
          border: "none"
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
        {/* HEADER CON GRADIENTE INSTITUCIONAL */}
        <div style={{
          height: "180px",
          background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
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

          <i className="fas fa-book-open" style={{
            position: "absolute",
            bottom: "-15px",
            right: "-15px",
            fontSize: "8rem",
            color: "rgba(255,255,255,0.08)",
            transform: "rotate(5deg)"
          }}></i>

          <div style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            right: "20px",
            zIndex: 2
          }}>
            <h3 className="carrera-nombre" style={{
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
              marginTop: "10px",
              background: "#D4AF37",
              color: "#5A0C28",
              padding: "6px 16px",
              borderRadius: "40px",
              fontSize: "0.85rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
            }}>
              <i className="fas fa-graduation-cap" style={{ marginRight: "6px" }}></i>
              {carrera.modalidad}
            </span>
          </div>
        </div>

        <div style={{
          padding: "25px",
          display: "flex",
          flexDirection: "column",
          flex: 1
        }}>
          <p className="carrera-descripcion" style={{
            color: "#374151",
            fontSize: "1.05rem",
            lineHeight: 1.6,
            marginBottom: "25px",
            flex: 1
          }}>
            {carrera.descripcion}
          </p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCarrera(carrera);
            }}
            className="inscribirme-btn"
            style={{
              background: "#D4AF37",
              color: "#5A0C28",
              padding: "14px 20px",
              borderRadius: "40px",
              border: "none",
              fontWeight: "700",
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              transition: "all 0.2s ease",
              cursor: "pointer",
              width: "100%",
              boxShadow: "0 8px 16px rgba(212,175,55,0.25)",
              marginTop: "auto"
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
            <i className="fas fa-pencil-alt"></i>
            Inscribirme
          </button>
        </div>
      </div>
    ))
  )}
</div>
        </div>
      </section>

      {/* MODAL PARA CARRERAS */}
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