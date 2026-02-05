import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { crearBachillerato } from "../api/bachillerato.api";

export default function BachilleratoModal({ onClose }) {
  const [form, setForm] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    curp: "",
    fechaNacimiento: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Efecto para bloquear scroll
  useEffect(() => {
    console.log("✅ Modal de Bachillerato MONTADO");
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = '15px'; // Para evitar el salto del scrollbar
    
    return () => {
      console.log("❌ Modal de Bachillerato DESMONTADO");
      document.body.style.overflow = 'auto';
      document.body.style.paddingRight = '0';
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!form.nombreCompleto.trim()) {
      setError("El nombre completo es requerido");
      return;
    }
    
    if (!form.email.trim()) {
      setError("El email es requerido");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Por favor ingresa un email válido");
      return;
    }
    
    if (!form.telefono.trim()) {
      setError("El teléfono es requerido");
      return;
    }
    
    if (!form.curp.trim()) {
      setError("La CURP es requerida");
      return;
    }
    
    if (!form.fechaNacimiento) {
      setError("La fecha de nacimiento es requerida");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      console.log("📤 Enviando datos:", form);
      await crearBachillerato(form);

      setSuccess("¡Inscripción enviada exitosamente! Te contactaremos pronto.");
      
      // Limpiar formulario
      setForm({
        nombreCompleto: "",
        email: "",
        telefono: "",
        curp: "",
        fechaNacimiento: ""
      });
      
      // Cerrar modal después de 2 segundos
      setTimeout(() => {
        onClose();
      }, 2000);

    } catch (err) {
      console.error("❌ Error:", err);
      setError(err.response?.data?.message || "Error al enviar. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  // Calcular fecha mínima (18 años)
  const today = new Date();
  const minDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
  const minDateStr = minDate.toISOString().split('T')[0];

  // Crear portal para renderizar fuera del árbol normal
  return createPortal(
    <div 
      className="modal-overlay"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        opacity: 1,
        visibility: 'visible'
      }}
      onClick={(e) => {
        // Cerrar solo si se hace clic en el overlay, no en el modal
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="modal"
        style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '30px',
          width: '90%',
          maxWidth: '500px',
          maxHeight: '85vh',
          overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón de cerrar */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            color: '#666',
            cursor: 'pointer',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f5f5f5';
            e.currentTarget.style.color = '#ff4444';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#666';
          }}
        >
          ×
        </button>

        <h2 style={{ 
          color: '#1a237e', 
          marginTop: 0, 
          marginBottom: '25px', 
          fontSize: '24px', 
          textAlign: 'center' 
        }}>
          📝 Inscripción a Bachillerato
        </h2>
        
        {/* Mensajes de error/éxito */}
        {error && (
          <div style={{
            backgroundColor: '#ffebee',
            borderLeft: '4px solid #f44336',
            color: '#c62828',
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '20px',
            fontSize: '15px'
          }}>
            <strong>⚠️ Error:</strong> {error}
          </div>
        )}
        
        {success && (
          <div style={{
            backgroundColor: '#e8f5e9',
            borderLeft: '4px solid #4CAF50',
            color: '#2e7d32',
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '20px',
            fontSize: '15px'
          }}>
            <strong>✅ Éxito:</strong> {success}
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          {/* Nombre completo */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600', 
              color: '#333' 
            }}>
              Nombre completo *
            </label>
            <input
              type="text"
              name="nombreCompleto"
              placeholder="Ej: Juan Pérez López"
              value={form.nombreCompleto}
              onChange={handleChange}
              required
              disabled={loading || success}
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600', 
              color: '#333' 
            }}>
              Correo electrónico *
            </label>
            <input
              type="email"
              name="email"
              placeholder="Ej: juan@correo.com"
              value={form.email}
              onChange={handleChange}
              required
              disabled={loading || success}
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Teléfono */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600', 
              color: '#333' 
            }}>
              Teléfono *
            </label>
            <input
              type="tel"
              name="telefono"
              placeholder="Ej: 5551234567"
              value={form.telefono}
              onChange={handleChange}
              required
              disabled={loading || success}
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* CURP */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600', 
              color: '#333' 
            }}>
              CURP *
            </label>
            <input
              type="text"
              name="curp"
              placeholder="Ej: PEFJ800101HDFLRN01"
              value={form.curp}
              onChange={handleChange}
              required
              disabled={loading || success}
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Fecha de nacimiento */}
          <div style={{ marginBottom: '30px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600', 
              color: '#333' 
            }}>
              Fecha de nacimiento *
            </label>
            <input
              type="date"
              name="fechaNacimiento"
              value={form.fechaNacimiento}
              onChange={handleChange}
              required
              disabled={loading || success}
              max={minDateStr}
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
            <div style={{ 
              fontSize: '14px', 
              color: '#666', 
              marginTop: '5px' 
            }}>
              Debes tener al menos 18 años para inscribirte
            </div>
          </div>

          {/* Botones */}
          <div style={{ 
            display: 'flex', 
            gap: '10px', 
            justifyContent: 'flex-end' 
          }}>
            <button 
              type="button" 
              onClick={onClose}
              disabled={loading}
              style={{
                background: '#999',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                opacity: loading ? 0.6 : 1
              }}
            >
              Cancelar
            </button>
            
            <button 
              type="submit" 
              disabled={loading || success}
              style={{
                background: loading || success ? '#4CAF50' : '#1a237e',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: (loading || success) ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                opacity: (loading || success) ? 0.8 : 1,
                transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => {
                if (!loading && !success) {
                  e.currentTarget.style.background = '#283593';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading && !success) {
                  e.currentTarget.style.background = '#1a237e';
                }
              }}
            >
              {loading ? (
                <>
                  <span style={{ marginRight: '8px' }}>⏳</span>
                  Enviando...
                </>
              ) : success ? (
                <>
                  <span style={{ marginRight: '8px' }}>✅</span>
                  ¡Enviado!
                </>
              ) : (
                <>
                  <span style={{ marginRight: '8px' }}>📨</span>
                  Enviar inscripción
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}