import { useState, useEffect } from "react";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import { crearContacto } from "../../api/contactos.service";
import "../../assets/styles/global.css";
import "../../assets/styles/contacto.css";
import ChatBot from "../../components/ChatBot";

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    motivo: "", // nuevo campo
    mensaje: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;
    if (name === "telefono") {
      newValue = value.replace(/[^0-9]/g, "");
    }
    setFormData({ ...formData, [name]: newValue });
  };

  const validateForm = () => {
    if (!formData.nombreCompleto.trim()) return "El nombre completo es requerido";
    if (!formData.email.trim()) return "El correo electrónico es requerido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Email inválido";
    if (!formData.telefono.trim()) return "El teléfono es requerido";
    if (!/^\d{7,15}$/.test(formData.telefono)) return "Teléfono inválido (7-15 dígitos)";
    if (!formData.motivo) return "Debes seleccionar un motivo";

    // Si el motivo es "Otros", el mensaje es obligatorio
    if (formData.motivo === "Otros" && !formData.mensaje.trim()) {
      return "El mensaje es requerido para la opción 'Otros'";
    }
    if (formData.motivo === "Otros" && formData.mensaje.length < 10) {
      return "El mensaje debe tener al menos 10 caracteres";
    }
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

    // Preparar datos para enviar: si el motivo no es "Otros", asignamos mensaje por defecto
    const datosEnvio = {
      ...formData,
      asunto: formData.motivo, // enviamos el motivo como asunto
      mensaje: formData.motivo === "Otros" ? formData.mensaje : "No aplica (mensaje automático)"
    };

    try {
      await crearContacto(datosEnvio);
      setSuccess(true);
      setFormData({
        nombreCompleto: "",
        email: "",
        telefono: "",
        motivo: "",
        mensaje: ""
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError("Error al enviar el mensaje. Por favor, inténtalo nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  // Lista de opciones para el motivo
  const motivos = [
    "Selecciona el motivo de tu mensaje",
    "Información general",
    "Información sobre servicios",
    "Información sobre Ruta 286",
    "Soporte técnico",
    "Sugerencias o comentarios",
    "Otros"
  ];

  return (
    <div className="contacto-container">
      <SharedHeader />

      {/* HERO SECTION */}
      <section
        style={{
          background: "linear-gradient(135deg,  #5A0C28, #8c1d40)",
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
        <div style={{ position: "absolute", width: isMobile ? "300px" : "500px", height: isMobile ? "300px" : "500px", background: "rgba(212,175,55,0.1)", borderRadius: "50%", top: "-150px", right: "-150px", filter: "blur(60px)" }}></div>
        <div style={{ position: "absolute", width: isMobile ? "250px" : "400px", height: isMobile ? "250px" : "400px", background: "rgba(255,255,255,0.05)", borderRadius: "50%", bottom: "-100px", left: "-100px", filter: "blur(50px)" }}></div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: "1150px", margin: "0 auto" }}>
          <h1 style={{ fontSize: isMobile ? "clamp(2rem, 8vw, 2.6rem)" : "2.8rem", lineHeight: 1.1, marginBottom: "18px", fontWeight: 800, color: "#e8fbfa", textShadow: "0 4px 12px rgba(0,0,0,0.2)", letterSpacing: "-0.02em" }}>
            Contacto - Estamos para Ayudarte
          </h1>
          <p style={{ fontSize: isMobile ? "1rem" : "1.25rem", marginBottom: "30px", opacity: 0.95, color: "rgba(232, 251, 250, 0.95)", maxWidth: "800px", marginLeft: "auto", marginRight: "auto" }}>
            Estamos aquí para ayudarte. Si tienes preguntas sobre nuestros programas, necesitas asesoría académica o deseas más información, no dudes en escribirnos.
          </p>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section style={{ padding: isMobile ? "60px 20px" : "80px 20px", background: "#fafafc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "40px" }}>
            
            {/* COLUMNA IZQUIERDA - INFORMACIÓN DE CONTACTO */}
            <div>
              <h2 style={{ fontSize: isMobile ? "1.8rem" : "2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "30px", position: "relative", paddingBottom: "15px" }}>
                <i className="fas fa-info-circle" style={{ marginRight: "10px", color: "#D4AF37" }}></i>
                Información de Contacto
                <span style={{ position: "absolute", bottom: 0, left: 0, width: "80px", height: "4px", background: "#D4AF37", borderRadius: "4px" }}></span>
              </h2>

              <div style={{ display: "grid", gap: "20px", marginBottom: "30px" }}>
                {/* Tarjeta Teléfono */}
                <div style={{ background: "white", borderRadius: "24px", padding: "25px", boxShadow: "0 10px 25px rgba(0,0,0,0.03)", border: "1px solid rgba(212,175,55,0.1)", display: "flex", alignItems: "center", gap: "20px", transition: "transform 0.3s" }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <div style={{ width: "60px", height: "60px", background: "linear-gradient(145deg, #5A0C28, #8c1d40)", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 16px rgba(140,29,64,0.2)" }}>
                    <i className="fas fa-phone" style={{ fontSize: "1.8rem", color: "#D4AF37" }}></i>
                  </div>
                  <div>
                    <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem", fontWeight: 600, color: "#5A0C28" }}>Teléfono</h3>
                    <p style={{ margin: 0, color: "#374151", fontSize: "1.1rem", fontWeight: 500 }}>800 0440 189</p>
                    <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: "0.85rem" }}>Línea gratuita nacional</p>
                  </div>
                </div>

                {/* Tarjeta Correo */}
                <div style={{ background: "white", borderRadius: "24px", padding: "25px", boxShadow: "0 10px 25px rgba(0,0,0,0.03)", border: "1px solid rgba(212,175,55,0.1)", display: "flex", alignItems: "center", gap: "20px", transition: "transform 0.3s" }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <div style={{ width: "60px", height: "60px", background: "linear-gradient(145deg, #5A0C28, #8c1d40)", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 16px rgba(140,29,64,0.2)" }}>
                    <i className="fas fa-envelope" style={{ fontSize: "1.8rem", color: "#D4AF37" }}></i>
                  </div>
                  <div>
                    <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem", fontWeight: 600, color: "#5A0C28" }}>Correo Electrónico</h3>
                    <p style={{ margin: 0, color: "#374151", fontSize: "1rem" }}>admin@rededucativamexico.org</p>
                    <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: "0.85rem" }}>Atención de lunes a viernes</p>
                  </div>
                </div>

                {/* Tarjeta Oficina */}
                <div style={{ background: "white", borderRadius: "24px", padding: "25px", boxShadow: "0 10px 25px rgba(0,0,0,0.03)", border: "1px solid rgba(212,175,55,0.1)", display: "flex", alignItems: "center", gap: "20px", transition: "transform 0.3s" }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <div style={{ width: "60px", height: "60px", background: "linear-gradient(145deg, #5A0C28, #8c1d40)", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 16px rgba(140,29,64,0.2)" }}>
                    <i className="fas fa-map-marker-alt" style={{ fontSize: "1.8rem", color: "#D4AF37" }}></i>
                  </div>
                  <div>
                    <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem", fontWeight: 600, color: "#5A0C28" }}>Oficina Central</h3>
                    <p style={{ margin: 0, color: "#374151", fontSize: "1rem" }}>Cuernavaca, MOR</p>
                    <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: "0.85rem" }}>Horario de atención: 9:00 - 18:00 hrs</p>
                  </div>
                </div>
              </div>

              {/* Horarios */}
              <div style={{ background: "white", borderRadius: "24px", padding: "25px", boxShadow: "0 10px 25px rgba(0,0,0,0.03)", border: "1px solid rgba(212,175,55,0.1)" }}>
                <h4 style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "1.2rem", fontWeight: 600, color: "#5A0C28", marginBottom: "20px" }}>
                  <i className="fas fa-clock" style={{ color: "#D4AF37" }}></i>
                  Horarios de Atención
                </h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  <li style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(212,175,55,0.2)" }}>
                    <span style={{ fontWeight: 600, color: "#5A0C28" }}>Lunes a Viernes</span>
                    <span style={{ color: "#374151" }}>9:00 - 18:00 hrs</span>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(212,175,55,0.2)" }}>
                    <span style={{ fontWeight: 600, color: "#5A0C28" }}>Sábados</span>
                    <span style={{ color: "#374151" }}>9:00 - 14:00 hrs</span>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
                    <span style={{ fontWeight: 600, color: "#5A0C28" }}>Domingos</span>
                    <span style={{ color: "#374151" }}>Cerrado</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* COLUMNA DERECHA - FORMULARIO */}
            <div>
              <h2 style={{ fontSize: isMobile ? "1.8rem" : "2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "30px", position: "relative", paddingBottom: "15px" }}>
                <i className="fas fa-paper-plane" style={{ marginRight: "10px", color: "#D4AF37" }}></i>
                Envíanos un Mensaje
                <span style={{ position: "absolute", bottom: 0, left: 0, width: "80px", height: "4px", background: "#D4AF37", borderRadius: "4px" }}></span>
              </h2>

              {success && (
                <div style={{ background: "#e6f7e6", borderLeft: "6px solid #2e7d32", borderRadius: "16px", padding: "16px 20px", marginBottom: "25px", display: "flex", alignItems: "center", gap: "12px", color: "#1e3a1e" }}>
                  <i className="fas fa-check-circle" style={{ fontSize: "1.5rem", color: "#2e7d32" }}></i>
                  <span style={{ fontWeight: 500 }}>¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.</span>
                </div>
              )}

              {error && (
                <div style={{ background: "#ffe9e9", borderLeft: "6px solid #c62828", borderRadius: "16px", padding: "16px 20px", marginBottom: "25px", display: "flex", alignItems: "center", gap: "12px", color: "#8b1e1e" }}>
                  <i className="fas fa-exclamation-circle" style={{ fontSize: "1.5rem", color: "#c62828" }}></i>
                  <span style={{ fontWeight: 500 }}>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ background: "white", borderRadius: "32px", padding: isMobile ? "30px 25px" : "40px 35px", boxShadow: "0 20px 40px rgba(0,0,0,0.05)", border: "1px solid rgba(212,175,55,0.1)" }}>
                {/* Nombre */}
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>Nombre Completo *</label>
                  <input type="text" name="nombreCompleto" value={formData.nombreCompleto} onChange={handleChange} required disabled={loading} placeholder="Ingresa tu nombre completo"
                    style={{ width: "100%", padding: "14px 16px", fontSize: "1rem", border: "1px solid #e0e0e0", borderRadius: "16px", outline: "none", transition: "border 0.2s, box-shadow 0.2s", backgroundColor: loading ? "#f5f5f5" : "white" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Email */}
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>Correo Electrónico *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required disabled={loading} placeholder="ejemplo@correo.com"
                    style={{ width: "100%", padding: "14px 16px", fontSize: "1rem", border: "1px solid #e0e0e0", borderRadius: "16px", outline: "none", transition: "border 0.2s, box-shadow 0.2s" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Teléfono */}
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>Teléfono *</label>
                  <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} required disabled={loading} placeholder="10 dígitos" maxLength="10"
                    style={{ width: "100%", padding: "14px 16px", fontSize: "1rem", border: "1px solid #e0e0e0", borderRadius: "16px", outline: "none", transition: "border 0.2s, box-shadow 0.2s" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Motivo (select) */}
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>Motivo *</label>
                  <select name="motivo" value={formData.motivo} onChange={handleChange} required disabled={loading}
                    style={{ width: "100%", padding: "14px 16px", fontSize: "1rem", border: "1px solid #e0e0e0", borderRadius: "16px", outline: "none", transition: "border 0.2s, box-shadow 0.2s", backgroundColor: "white" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    {motivos.map((motivo, index) => (
                      <option key={index} value={index === 0 ? "" : motivo} disabled={index === 0}>
                        {motivo}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mensaje (solo si motivo es "Otros") */}
                {formData.motivo === "Otros" && (
                  <div style={{ marginBottom: "30px" }}>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>Mensaje *</label>
                    <textarea name="mensaje" value={formData.mensaje} onChange={handleChange} required disabled={loading} placeholder="Describe tu consulta, duda o solicitud..." rows="5"
                      style={{ width: "100%", padding: "14px 16px", fontSize: "1rem", border: "1px solid #e0e0e0", borderRadius: "16px", outline: "none", transition: "border 0.2s, box-shadow 0.2s", resize: "vertical" }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
                    />
                  </div>
                )}

                {/* Botón */}
                <button type="submit" disabled={loading}
                  style={{ background: loading ? "#ccc" : "#D4AF37", border: "none", color: "#5A0C28", padding: "16px 24px", fontSize: "1rem", fontWeight: 700, borderRadius: "40px", cursor: loading ? "default" : "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", width: "100%", boxShadow: loading ? "none" : "0 8px 16px rgba(212,175,55,0.25)" }}
                  onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.background = "#C99B2E"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)"; } }}
                  onMouseLeave={(e) => { if (!loading) { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)"; } }}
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

          {/* MAPA */}
          <div style={{ marginTop: "60px" }}>
            <h2 style={{ fontSize: isMobile ? "1.8rem" : "2rem", fontWeight: 700, color: "#5A0C28", marginBottom: "30px", position: "relative", paddingBottom: "15px", textAlign: "center" }}>
              <i className="fas fa-map-marked-alt" style={{ marginRight: "10px", color: "#D4AF37" }}></i>
              Nuestra Ubicación
              <span style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "80px", height: "4px", background: "#D4AF37", borderRadius: "4px" }}></span>
            </h2>
            <p style={{ textAlign: "center", color: "#6b7280", marginBottom: "25px" }}>Visítanos en nuestra oficina en Morelos</p>
            <div style={{ borderRadius: "24px", overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.1)", border: "1px solid rgba(212,175,55,0.2)" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d482999.754823665!2d-99.23670900000002!3d18.956361!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cdde2a85e2657b%3A0x49e80332cb30641a!2sAv.%20Domingo%20Diez%201520%2C%20Lomas%20de%20la%20Selva%2C%2062270%20Cuernavaca%2C%20Mor.%2C%20M%C3%A9xico!5e0!3m2!1ses-419!2sus!4v1770739904005!5m2!1ses-419!2sus"
                width="100%"
                height={isMobile ? "300px" : "400px"}
                loading="lazy"
                title="Ubicación de Red Educativa México"
                allowFullScreen
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </section>

<ChatBot />

      <SharedFooter />
    </div>
  );
}