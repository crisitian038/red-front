import React from 'react';
import ReactDOM from 'react-dom';

export default function LogoutModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '24px',
          maxWidth: '400px',
          width: '100%',
          padding: '30px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: '#999',
          }}
        >
          &times;
        </button>
        <h3
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#5A0C28',
            marginBottom: '15px',
          }}
        >
          Cerrar sesión
        </h3>
        <p
          style={{
            color: '#374151',
            marginBottom: '25px',
            lineHeight: 1.6,
          }}
        >
          ¿Estás seguro de que deseas cerrar la sesión actual?
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '2px solid #5A0C28',
              color: '#5A0C28',
              padding: '10px 20px',
              borderRadius: '40px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#5A0C28';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#5A0C28';
            }}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            style={{
              background: '#D4AF37',
              border: 'none',
              color: '#5A0C28',
              padding: '10px 20px',
              borderRadius: '40px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 8px 16px rgba(212,175,55,0.25)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#C99B2E';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 12px 20px rgba(212,175,55,0.35)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#D4AF37';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 16px rgba(212,175,55,0.25)';
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}