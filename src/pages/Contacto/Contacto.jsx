import { useState } from "react";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import { crearContacto } from "../../api/contactos.service";
import "../../assets/styles/global.css";
import "../../assets/styles/contacto.css"; // Importa el nuevo CSS

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Validaciones especiales
    if (name === "telefono") {
      newValue = value.replace(/[^0-9]/g, "");
    }

    setFormData({
      ...formData,
      [name]: newValue
    });
  };

  const validateForm = () => {
    if (!formData.nombreCompleto.trim()) return "El nombre completo es requerido";
    if (!formData.email.trim()) return "El correo electrónico es requerido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Email inválido";
    if (!formData.telefono.trim()) return "El teléfono es requerido";
    if (!/^\d{7,15}$/.test(formData.telefono)) return "Teléfono inválido (7-15 dígitos)";
    if (!formData.asunto.trim()) return "El asunto es requerido";
    if (!formData.mensaje.trim()) return "El mensaje es requerido";
    if (formData.mensaje.length < 10) return "El mensaje debe tener al menos 10 caracteres";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await crearContacto(formData);
      setSuccess(true);
      setFormData({ 
        nombreCompleto: "", 
        email: "", 
        telefono: "", 
        asunto: "", 
        mensaje: "" 
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError("Error al enviar el mensaje. Por favor, inténtalo nuevamente.");
      console.error("Error al enviar contacto:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contacto-container">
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
            Contacto - Estamos para Ayudarte
          </h1> 
          <p style={{ fontSize: "1.125rem", marginBottom: "30px", opacity: 0.9, color: "rgba(232, 251, 250, 0.9)" }}>
Estamos aquí para ayudarte. Si tienes preguntas sobre nuestros programas, 
            necesitas asesoría académica o deseas más información, no dudes en escribirnos.          </p>
          </div>
        </section>


      {/* CONTENIDO PRINCIPAL */}
      <section style={{ padding: "3.75rem 1.25rem", background: "#f6f8fb", flex: 1 }}>
        <div className="contacto-content">
          <div className="contacto-grid">
            {/* INFORMACIÓN DE CONTACTO */}
            <div className="info-section">
              <h2 className="section-title">
                <i className="fas fa-info-circle"></i>
                Información de Contacto
              </h2>
              
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="info-content">
                    <h3>Teléfono</h3>
                    <p>800 0440 189</p>
                    <p style={{ fontSize: "0.85rem", color: "#999", marginTop: "0.25rem" }}>
                      Línea gratuita nacional
                    </p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="info-content">
                    <h3>Correo Electrónico</h3>
                    <p>admin@rededucativamexico.org</p>
                    <p style={{ fontSize: "0.85rem", color: "#999", marginTop: "0.25rem" }}>
                      Atención de lunes a viernes
                    </p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="info-content">
                    <h3>Oficina Central</h3>
                    <p>Ciudad de México, CDMX</p>
                    <p style={{ fontSize: "0.85rem", color: "#999", marginTop: "0.25rem" }}>
                      Horario de atención: 9:00 - 18:00 hrs
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="horarios-container">
                <h4>
                  <i className="fas fa-clock"></i>
                  Horarios de Atención
                </h4>
                <ul className="horarios-list">
                  <li>
                    <span className="dia">Lunes a Viernes</span>
                    <span>9:00 - 18:00 hrs</span>
                  </li>
                  <li>
                    <span className="dia">Sábados</span>
                    <span>9:00 - 14:00 hrs</span>
                  </li>
                  <li>
                    <span className="dia">Domingos</span>
                    <span>Cerrado</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* FORMULARIO */}
            <div className="form-section">
              <h2 className="section-title">
                <i className="fas fa-paper-plane"></i>
                Envíanos un Mensaje
              </h2>
              
              {success && (
                <div className="message-success">
                  <i className="fas fa-check-circle"></i>
                  ¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.
                </div>
              )}

              {error && (
                <div className="message-error">
                  <i className="fas fa-exclamation-circle"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    name="nombreCompleto"
                    value={formData.nombreCompleto}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Ingresa tu nombre completo"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="ejemplo@correo.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="10 dígitos"
                    maxLength="10"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Asunto *
                  </label>
                  <input
                    type="text"
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="¿Sobre qué deseas contactarnos?"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    className="form-textarea"
                    placeholder="Describe tu consulta, duda o solicitud..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="submit-button"
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Enviar Mensaje
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* MAPA DE UBICACIÓN */}
          <div className="ubicacion-section">
            <h2 className="section-title">
              <i className="fas fa-map-marked-alt"></i>
              Nuestra Ubicación
            </h2>
            <p style={{ color: "#666", marginBottom: "1rem" }}>
              Visítanos en nuestra oficina en Morelos
            </p>
            <div className="mapa-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d482999.754823665!2d-99.23670900000002!3d18.956361!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cdde2a85e2657b%3A0x49e80332cb30641a!2sAv.%20Domingo%20Diez%201520%2C%20Lomas%20de%20la%20Selva%2C%2062270%20Cuernavaca%2C%20Mor.%2C%20M%C3%A9xico!5e0!3m2!1ses-419!2sus!4v1770739904005!5m2!1ses-419!2sus"
                loading="lazy"
                title="Ubicación de Red Educativa México"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}