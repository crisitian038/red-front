import { useState, useRef, useEffect } from "react";
import { enviarMensaje, enviarFeedback } from "../api/chatbot.api";

export default function ChatBot() {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [conversacion, setConversacion] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [primeraApertura, setPrimeraApertura] = useState(true);
  const [sugerencias, setSugerencias] = useState([]);
  const [mensajeFeedback, setMensajeFeedback] = useState(null);
  const [mostrarFeedback, setMostrarFeedback] = useState(false);
  const mensajesRef = useRef(null);

  // Auto-scroll al final
  useEffect(() => {
    if (mensajesRef.current) {
      setTimeout(() => {
        mensajesRef.current.scrollTop = mensajesRef.current.scrollHeight;
      }, 0);
    }
  }, [conversacion, cargando, sugerencias]);

  const handleEnviar = async (texto) => {
    const mensajeAEnviar = texto || mensaje;
    if (!mensajeAEnviar.trim()) return;

    const nuevoMensajeUsuario = { 
      tipo: "usuario", 
      texto: mensajeAEnviar,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setConversacion(prev => [...prev, nuevoMensajeUsuario]);
    setMensaje("");
    setCargando(true);
    setSugerencias([]);
    setMostrarFeedback(false);

    try {
      const respuesta = await enviarMensaje(mensajeAEnviar);
      
      const nuevoMensajeBot = {
        tipo: "bot",
        texto: respuesta.response || "Sin respuesta",
        confidence: respuesta.confidence || 0.5,
        intent: respuesta.intent,
        entity: respuesta.entity,
        suggestions: respuesta.suggestions || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setConversacion(prev => [...prev, nuevoMensajeBot]);
      setSugerencias(respuesta.suggestions || []);
      setMensajeFeedback(respuesta.response);
      setMostrarFeedback(true);
    } catch (error) {
      console.error(error);
      setConversacion(prev => [
        ...prev,
        { 
          tipo: "bot", 
          texto: "❌ Error al conectar con el servidor. Por favor, intenta de nuevo.",
          confidence: 0
        }
      ]);
    } finally {
      setCargando(false);
    }
  };

  const handleFeedback = async (isPositive) => {
    try {
      await enviarFeedback(mensajeFeedback, isPositive ? 1 : -1);
      setMostrarFeedback(false);
      // Opcional: mostrar confirmación visual
    } catch (error) {
      console.error("Error al enviar feedback:", error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleEnviar();
    }
  };

  const abrirChat = () => {
    setAbierto(true);
    if (primeraApertura) {
      setConversacion([
        { 
          tipo: "bot", 
          texto: "👋 ¡Hola! Soy tu asistente virtual de Red Educativa México.\n\n¿En qué puedo ayudarte hoy?",
          confidence: 1.0,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setSugerencias([
        "¿Qué programas ofrecen?",
        "¿Cuáles son los requisitos?",
        "¿Cuál es el costo?",
        "¿Cuál es el horario?"
      ]);
      setPrimeraApertura(false);
    }
  };

  return (
    <>
      {/* Botón flotante */}
      {!abierto && (
        <button
          onClick={abrirChat}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "65px",
            height: "65px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #D4AF37, #E5C158)",
            border: "3px solid white",
            boxShadow: "0 6px 25px rgba(212,175,55,0.4)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.3s ease",
            zIndex: 1000,
            animation: "pulse 2s infinite"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.15)";
            e.currentTarget.style.boxShadow = "0 8px 35px rgba(212,175,55,0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 6px 25px rgba(212,175,55,0.4)";
          }}
          title="Abrir chat"
        >
          <i className="fas fa-comment-dots" style={{ fontSize: "1.8rem", color: "#5A0C28" }}></i>
        </button>
      )}

      {/* Ventana de chat */}
      {abierto && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "380px",
            maxWidth: "calc(100vw - 40px)",
            height: "600px",
            maxHeight: "80vh",
            background: "white",
            borderRadius: "22px",
            boxShadow: "0 15px 50px rgba(0,0,0,0.25)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 1000,
            animation: "slideUp 0.3s ease-out"
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #5A0C28, #8c1d40)",
              color: "white",
              padding: "16px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ 
                background: "#D4AF37", 
                width: "36px", 
                height: "36px", 
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem"
              }}>
                🤖
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>Asistente Virtual</div>
                <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>En línea</div>
              </div>
            </div>
            <button
              onClick={() => setAbierto(false)}
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "none",
                color: "white",
                fontSize: "1.2rem",
                cursor: "pointer",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.3)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
              title="Cerrar"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Área de mensajes */}
          <div
            ref={mensajesRef}
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              background: "linear-gradient(180deg, #fafafc 0%, #f5f5f8 100%)"
            }}
          >
            {conversacion.length === 0 ? (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", opacity: 0.5 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "8px" }}>💬</div>
                  <div style={{ fontSize: "0.9rem", color: "#666" }}>Inicia una conversación</div>
                </div>
              </div>
            ) : (
              <>
                {conversacion.map((msg, index) => (
                  <div key={index}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: msg.tipo === "usuario" ? "flex-end" : "flex-start",
                        marginBottom: "4px"
                      }}
                    >
                      <div
                        style={{
                          maxWidth: "85%",
                          padding: msg.tipo === "usuario" ? "10px 14px" : "12px 14px",
                          borderRadius: "18px",
                          background: msg.tipo === "usuario" 
                            ? "linear-gradient(135deg, #5A0C28, #8c1d40)" 
                            : "#e9ecef",
                          color: msg.tipo === "usuario" ? "white" : "#1e1e1e",
                          wordWrap: "break-word",
                          fontSize: "0.95rem",
                          lineHeight: "1.4",
                          boxShadow: msg.tipo === "usuario" 
                            ? "0 2px 8px rgba(90,12,40,0.2)" 
                            : "0 1px 3px rgba(0,0,0,0.1)",
                          borderBottomRightRadius: msg.tipo === "usuario" ? "4px" : "18px",
                          borderBottomLeftRadius: msg.tipo === "usuario" ? "18px" : "4px",
                        }}
                      >
                        {msg.texto}
                      </div>
                    </div>
                    {msg.tipo === "bot" && msg.confidence && (
                      <div style={{ 
                        fontSize: "0.75rem", 
                        color: "#999", 
                        marginLeft: "8px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      }}>
                        <i className="fas fa-check-circle" style={{ 
                          color: msg.confidence > 0.7 ? "#28a745" : msg.confidence > 0.4 ? "#ffc107" : "#dc3545"
                        }}></i>
                        Confianza: {(msg.confidence * 100).toFixed(0)}%
                      </div>
                    )}
                  </div>
                ))}
                {cargando && (
                  <div style={{ display: "flex", justifyContent: "flex-start" }}>
                    <div
                      style={{
                        background: "#e9ecef",
                        padding: "12px 14px",
                        borderRadius: "18px",
                        borderBottomLeftRadius: "4px",
                        color: "#666",
                        display: "flex",
                        gap: "6px",
                        alignItems: "center"
                      }}
                    >
                      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <span style={{ width: "6px", height: "6px", background: "#999", borderRadius: "50%", animation: "bounce 1.4s infinite" }}></span>
                        <span style={{ width: "6px", height: "6px", background: "#999", borderRadius: "50%", animation: "bounce 1.4s infinite 0.2s" }}></span>
                        <span style={{ width: "6px", height: "6px", background: "#999", borderRadius: "50%", animation: "bounce 1.4s infinite 0.4s" }}></span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sugerencias */}
          {sugerencias.length > 0 && (
            <div style={{ padding: "12px 16px", borderTop: "1px solid #e9ecef", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "0.75rem", color: "#999", fontWeight: 600, textTransform: "uppercase" }}>💡 Preguntas sugeridas</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {sugerencias.slice(0, 2).map((sugerencia, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleEnviar(sugerencia.replace("¿", "").replace("?", ""))}
                    style={{
                      background: "#f0f0f0",
                      border: "1px solid #ddd",
                      borderRadius: "12px",
                      padding: "8px 12px",
                      fontSize: "0.85rem",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      textAlign: "left",
                      color: "#333"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#5A0C28";
                      e.currentTarget.style.color = "white";
                      e.currentTarget.style.borderColor = "#5A0C28";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#f0f0f0";
                      e.currentTarget.style.color = "#333";
                      e.currentTarget.style.borderColor = "#ddd";
                    }}
                  >
                    {sugerencia}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Feedback */}
          {mostrarFeedback && conversacion.length > 0 && (
            <div style={{ padding: "12px 16px", borderTop: "1px solid #e9ecef", background: "#f8f9fa", fontSize: "0.85rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#666" }}>¿Te fue útil esta respuesta?</span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => handleFeedback(true)}
                    style={{
                      background: "#e8f5e9",
                      border: "1px solid #c8e6c9",
                      borderRadius: "6px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontSize: "0.85rem",
                      transition: "all 0.2s",
                      color: "#2e7d32"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#c8e6c9";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#e8f5e9";
                    }}
                  >
                    👍 Sí
                  </button>
                  <button
                    onClick={() => handleFeedback(false)}
                    style={{
                      background: "#ffebee",
                      border: "1px solid #ffcdd2",
                      borderRadius: "6px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontSize: "0.85rem",
                      transition: "all 0.2s",
                      color: "#c62828"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#ffcdd2";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#ffebee";
                    }}
                  >
                    👎 No
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Input y botón */}
          <div style={{ padding: "14px 16px", borderTop: "1px solid #e9ecef", display: "flex", gap: "10px", background: "#fbfbfc" }}>
            <input
              type="text"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe tu pregunta..."
              disabled={cargando}
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: "24px",
                border: "1px solid #ddd",
                outline: "none",
                fontSize: "0.95rem",
                background: "#fff",
                transition: "border-color 0.2s",
                opacity: cargando ? 0.7 : 1
              }}
              onFocus={(e) => e.target.style.borderColor = "#D4AF37"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
            <button
              onClick={() => handleEnviar()}
              disabled={cargando}
              style={{
                background: cargando ? "#ddd" : "#D4AF37",
                border: "none",
                borderRadius: "50%",
                width: "42px",
                height: "42px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: cargando ? "default" : "pointer",
                opacity: cargando ? 0.6 : 1,
                transition: "all 0.2s",
                boxShadow: "0 2px 8px rgba(212,175,55,0.2)"
              }}
              onMouseEnter={(e) => {
                if (!cargando) {
                  e.currentTarget.style.background = "#C99B2E";
                  e.currentTarget.style.transform = "scale(1.08)";
                }
              }}
              onMouseLeave={(e) => {
                if (!cargando) {
                  e.currentTarget.style.background = "#D4AF37";
                  e.currentTarget.style.transform = "scale(1)";
                }
              }}
              title="Enviar mensaje"
            >
              <i className="fas fa-paper-plane" style={{ color: "#5A0C28", fontSize: "1.1rem" }}></i>
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 6px 25px rgba(212,175,55,0.4);
          }
          50% {
            box-shadow: 0 6px 35px rgba(212,175,55,0.6);
          }
        }
        
        @keyframes bounce {
          0%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-6px);
          }
        }
      `}</style>
    </>
  );
}