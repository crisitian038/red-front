import { useState } from "react";
import useOnline from "../hooks/useOnline";
import { createPortal } from "react-dom";
import { crearInscripcion } from "../api/inscripciones.service.js";
import { crearInglesInscripcion } from "../api/ingles.api.js";
import { crearBachillerato286Inscripcion } from "../api/bachillerato286.api.js";
import { crearCarrerasEjecutivasInscripcion } from "../api/carrerasEjecutivas.api.js";

export default function InscripcionModal({ carrera, onClose, programaTipo = "general", minAge = 25 }) {
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    curp: "",
    fechaNacimiento: "",
    carrera: carrera?.nombre || carrera?.titulo || carrera || "",
    aceptaEdad: false,
    programaTipo: programaTipo
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const isOnline = useOnline();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = type === "checkbox" ? checked : value;

    if (name === "telefono") {
      newValue = value.replace(/[^0-9]/g, "");
    }
    if (name === "curp") {
      newValue = value.toUpperCase();
    }

    setFormData({ ...formData, [name]: newValue });
  };

  const validateForm = () => {
    if (!formData.nombreCompleto.trim()) return "El nombre completo es requerido";
    if (!formData.email.trim()) return "El correo electrónico es requerido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Correo electrónico inválido";
    if (!formData.telefono.trim()) return "El teléfono es requerido";
    if (!/^\d{7,15}$/.test(formData.telefono)) return "Teléfono inválido (7-15 dígitos)";
    if (!formData.curp.trim()) return "El CURP es requerido";
    if (!/^[A-Z]{4}\d{6}[HM][A-Z]{5}[0-9A-Z]\d$/.test(formData.curp)) return "CURP inválido";
    if (!formData.fechaNacimiento) return "La fecha de nacimiento es requerida";

    const hoy = new Date();
    const fechaNac = new Date(formData.fechaNacimiento);
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mesActual = hoy.getMonth();
    const mesNac = fechaNac.getMonth();
    if (mesActual < mesNac || (mesActual === mesNac && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }
    if (edad < minAge) return `Debes tener al menos ${minAge} años (tienes ${edad} años)`;
    if (!formData.aceptaEdad) return "Debes aceptar el requisito de edad mínima";

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    if (!isOnline) {
      setError("No hay conexión a internet. No se puede enviar el formulario.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      // Seleccionar la función correcta basada en el programaTipo
      let createFunction;
      switch (formData.programaTipo) {
        case "ingles":
          createFunction = crearInglesInscripcion;
          break;
        case "bachillerato_286":
          createFunction = crearBachillerato286Inscripcion;
          break;
        case "carreras_ejecutivas":
          createFunction = crearCarrerasEjecutivasInscripcion;
          break;
        default:
          createFunction = crearInscripcion;
      }

      await createFunction(formData);
      setSuccess(true);
      setTimeout(() => onClose(), 2000);
    } catch (err) {
      setError("Error al procesar la inscripción. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const today = new Date();
  const maxDate = new Date(today.getFullYear() - 25, today.getMonth(), today.getDate());
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 99999,
        padding: "20px"
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "32px",
          maxWidth: "550px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
          animation: "fadeInUp 0.3s ease",
          position: "relative",
          zIndex: 100000
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER CON GRADIENTE */}
        <div
          style={{
            background: "linear-gradient(145deg, #5A0C28, #8c1d40)",
            padding: "30px 30px 20px",
            borderTopLeftRadius: "32px",
            borderTopRightRadius: "32px",
            position: "relative",
            color: "white"
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "rgba(255,255,255,0.2)",
              border: "none",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              fontSize: "1.8rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              cursor: "pointer",
              transition: "all 0.2s",
              backdropFilter: "blur(4px)"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.3)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
          >
            ×
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <i className="fas fa-pencil-alt" style={{ fontSize: "2.2rem", color: "#D4AF37" }}></i>
            <div>
              <h2 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 700, letterSpacing: "-0.02em", color:"white" }}>
                Inscribirse
              </h2>
              <p style={{ margin: "5px 0 0", opacity: 0.9, fontSize: "1rem", color:"white" }}>
                {carrera?.titulo || carrera?.nombre || carrera}
              </p>
            </div>
          </div>
        </div>

        {/* CONTENIDO DEL FORMULARIO */}
        <div style={{ padding: "30px" }}>
          {/* mensaje cuando no hay conexión */}
          {!isOnline && (
            <div
              style={{
                backgroundColor: "#fee2e2",
                borderLeft: "6px solid #b91c1c",
                borderRadius: "12px",
                padding: "16px 20px",
                marginBottom: "25px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#991b1b"
              }}
            >
              <i className="fas fa-exclamation-triangle" style={{ fontSize: "1.5rem", color: "#b91c1c" }}></i>
              <span style={{ fontWeight: 500 }}>No hay conexión a internet. No se puede enviar la información.</span>
            </div>
          )}

          {success && (
            <div
              style={{
                backgroundColor: "#e6f7e6",
                borderLeft: "6px solid #2e7d32",
                borderRadius: "12px",
                padding: "16px 20px",
                marginBottom: "25px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#1e3a1e"
              }}
            >
              <i className="fas fa-check-circle" style={{ fontSize: "1.5rem", color: "#2e7d32" }}></i>
              <span style={{ fontWeight: 500 }}>¡Inscripción exitosa! Te contactaremos pronto.</span>
            </div>
          )}

          {error && !success && (
            <div
              style={{
                backgroundColor: "#ffe9e9",
                borderLeft: "6px solid #c62828",
                borderRadius: "12px",
                padding: "16px 20px",
                marginBottom: "25px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#8b1e1e"
              }}
            >
              <i className="fas fa-exclamation-circle" style={{ fontSize: "1.5rem", color: "#c62828" }}></i>
              <span style={{ fontWeight: 500 }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Nombre completo */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Nombre completo <span style={{ color: "#c62828" }}>*</span>
              </label>
              <input
                type="text"
                name="nombreCompleto"
                value={formData.nombreCompleto}
                onChange={handleChange}
                required
                disabled={loading || success}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s",
                  backgroundColor: loading || success ? "#f5f5f5" : "white"
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#D4AF37";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Correo electrónico */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Correo electrónico <span style={{ color: "#c62828" }}>*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading || success}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s"
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#D4AF37";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Teléfono */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Teléfono <span style={{ color: "#c62828" }}>*</span>
              </label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="7-15 dígitos"
                required
                disabled={loading || success}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s"
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#D4AF37";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            {/* CURP */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                CURP <span style={{ color: "#c62828" }}>*</span>
              </label>
              <input
                type="text"
                name="curp"
                value={formData.curp}
                onChange={handleChange}
                placeholder="Ej: ABC123456HDFXYZ01"
                maxLength="18"
                required
                disabled={loading || success}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s",
                  textTransform: "uppercase"
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#D4AF37";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Fecha de nacimiento */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Fecha de nacimiento <span style={{ color: "#c62828" }}>*</span>
              </label>
              <input
                type="date"
                name="fechaNacimiento"
                value={formData.fechaNacimiento}
                onChange={handleChange}
                required
                disabled={loading || success}
                max={maxDateStr}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s"
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#D4AF37";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            {/* CHECKBOX DE ACEPTACIÓN (requisito 25 años) */}
            <div style={{ marginBottom: "30px" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  cursor: "pointer",
                  background: "rgba(212,175,55,0.05)",
                  padding: "12px 16px",
                  borderRadius: "16px",
                  border: "1px solid rgba(212,175,55,0.2)"
                }}
              >
                <input
                  type="checkbox"
                  name="aceptaEdad"
                  checked={formData.aceptaEdad}
                  onChange={handleChange}
                  disabled={loading || success}
                  style={{
                    width: "20px",
                    height: "20px",
                    accentColor: "#D4AF37",
                    cursor: "pointer"
                  }}
                />
                <span style={{ color: "#5A0C28", fontWeight: 500 }}>
                  Declaro que tengo al menos 25 años y cumplo con los requisitos establecidos
                </span>
              </label>
            </div>

            {/* BOTONES */}
            <div style={{ display: "flex", gap: "16px", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={onClose}
                disabled={loading || success}
                style={{
                  background: "transparent",
                  border: "1px solid #5A0C28",
                  color: "#5A0C28",
                  padding: "14px 24px",
                  borderRadius: "40px",
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(90,12,40,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading || success || !isOnline}
                style={{
                  background: loading || success ? "#ccc" : "#D4AF37",
                  border: "none",
                  color: "#5A0C28",
                  padding: "14px 32px",
                  borderRadius: "40px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: loading || success ? "default" : "pointer",
                  transition: "all 0.2s",
                  boxShadow: loading || success ? "none" : "0 8px 16px rgba(212,175,55,0.25)"
                }}
                onMouseEnter={(e) => {
                  if (!loading && !success) {
                    e.currentTarget.style.background = "#C99B2E";
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading && !success) {
                    e.currentTarget.style.background = "#D4AF37";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)";
                  }
                }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Procesando...
                  </>
                ) : success ? (
                  <>
                    <i className="fas fa-check"></i> ¡Listo!
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Inscribirse
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}