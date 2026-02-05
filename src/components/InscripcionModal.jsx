import { useState } from "react";
import { crearInscripcion } from "../api/inscripciones.service.js";

export default function InscripcionModal({ carrera, onClose }) {
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    curp: "",
    fechaNacimiento: "",
    carrera: carrera.nombre || carrera.titulo
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "telefono") {
      newValue = value.replace(/[^0-9]/g, "");
    }

    setFormData({
      ...formData,
      [name]: newValue
    });
  };

  const validateForm = () => {
    if (!formData.nombreCompleto.trim()) return "El nombre es requerido";
    if (!formData.email.trim()) return "El email es requerido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Email inválido";
    if (!formData.telefono.trim()) return "El teléfono es requerido";
    if (!/^\d{7,15}$/.test(formData.telefono)) return "Teléfono inválido (7-15 dígitos)";
    if (!formData.curp.trim()) return "El CURP es requerido";
    if (!/^[A-Z]{4}\d{6}[HM][A-Z]{5}[0-9A-Z]\d$/.test(formData.curp)) return "CURP inválido";
    if (!formData.fechaNacimiento) return "La fecha de nacimiento es requerida";
    
    // Validar edad
    const hoy = new Date();
    const fechaNac = new Date(formData.fechaNacimiento);
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mesActual = hoy.getMonth();
    const mesNac = fechaNac.getMonth();
    
    if (mesActual < mesNac || (mesActual === mesNac && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }
    
    if (edad < 25) return `Debes tener al menos 25 años para inscribirse. Tienes ${edad} años.`;
    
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

    try {
      await crearInscripcion(formData);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      setError("Error al procesar inscripción. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 2000,
      padding: "20px"
    }}>
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "40px",
        maxWidth: "500px",
        width: "100%",
        maxHeight: "90vh",
        overflowY: "auto",
        boxShadow: "0 10px 40px rgba(0,0,0,0.2)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h2 style={{ color: "var(--azul-oscuro)", margin: 0 }}>Inscribirse en {carrera.titulo || carrera.nombre}</h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "24px",
              cursor: "pointer",
              color: "#999"
            }}
          >
            ×
          </button>
        </div>

        {success && (
          <div style={{
            background: "rgba(76, 175, 80, 0.1)",
            border: "2px solid #4CAF50",
            color: "#2e7d32",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "20px",
            textAlign: "center",
            fontWeight: "600"
          }}>
            <i className="fas fa-check-circle"></i> ¡Inscripción exitosa! Nos contactaremos pronto.
          </div>
        )}

        {error && (
          <div style={{
            background: "rgba(244, 67, 54, 0.1)",
            border: "2px solid #f44336",
            color: "#c62828",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "20px",
            textAlign: "center",
            fontWeight: "600"
          }}>
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
              Nombre Completo *
            </label>
            <input
              type="text"
              name="nombreCompleto"
              value={formData.nombreCompleto}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                boxSizing: "border-box",
                transition: "border-color 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
              Correo Electrónico *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                boxSizing: "border-box"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
              Teléfono *
            </label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="7-15 dígitos"
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                boxSizing: "border-box"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
              CURP *
            </label>
            <input
              type="text"
              name="curp"
              value={formData.curp}
              onChange={handleChange}
              placeholder="Ej: ABC123456HDFXYZ01"
              required
              maxLength="18"
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                boxSizing: "border-box",
                textTransform: "uppercase"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
              Fecha de Nacimiento *
            </label>
            <input
              type="date"
              name="fechaNacimiento"
              value={formData.fechaNacimiento}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                boxSizing: "border-box"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <button
            type="submit"
            disabled={loading || success}
            style={{
              width: "100%",
              background: "var(--azul-oscuro)",
              color: "white",
              padding: "14px",
              fontSize: "1rem",
              fontWeight: "700",
              border: "none",
              borderRadius: "6px",
              cursor: loading || success ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              opacity: loading || success ? 0.6 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading && !success) e.currentTarget.style.background = "var(--naranja)";
            }}
            onMouseLeave={(e) => {
              if (!loading && !success) e.currentTarget.style.background = "var(--azul-oscuro)";
            }}
          >
            {loading ? "Procesando..." : success ? "¡Listo!" : "Inscribirse"}
          </button>
        </form>
      </div>
    </div>
  );
}
