import { useState, useEffect } from "react";

export default function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowReconnected(true);
      // Mostrar el mensaje de reconexión por 3 segundos y luego desaparecer
      setTimeout(() => {
        setShowReconnected(false);
      }, 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowReconnected(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <>
      {/* Indicador offline - persiste mientras no hay conexión */}
      {!isOnline && !showReconnected && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            background: "linear-gradient(135deg, #8c1d40 0%, #5A0C28 100%)",
            color: "white",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            fontWeight: 600,
            fontSize: "1rem",
            zIndex: 9999,
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            animation: "slideDown 0.3s ease-out",
          }}
        >
          <i
            className="fas fa-wifi-slash"
            style={{
              fontSize: "1.2rem",
              animation: "pulse 2s infinite",
            }}
          ></i>
          <span>Sin conexión a internet :(</span>
        </div>
      )}

      {/* Indicador reconectado - muestra confirmación */}
      {showReconnected && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
            color: "white",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            fontWeight: 600,
            fontSize: "1rem",
            zIndex: 9999,
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            animation: "slideDown 0.3s ease-out, slideUp 0.3s ease-out 2.7s forwards",
          }}
        >
          <i
            className="fas fa-check-circle"
            style={{
              fontSize: "1.2rem",
              animation: "bounce 0.6s ease-out",
            }}
          ></i>
          <span>Conexión restablecida :D</span>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(-100%);
            opacity: 0;
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }

        @keyframes bounce {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
