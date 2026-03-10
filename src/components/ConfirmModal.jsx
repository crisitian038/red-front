import React from 'react';
import { useState, useEffect } from 'react';
import useOnline from '../hooks/useOnline';
import ReactDOM from 'react-dom';

export default function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirmar', cancelText = 'Cancelar', type = 'danger' }) {
  const isOnline = useOnline();
  if (!isOpen) return null;

  const getButtonStyle = () => {
    switch(type) {
      case 'danger':
        return { background: '#f44336', hover: '#d32f2f' };
      case 'warning':
        return { background: '#ff9800', hover: '#fb8c00' };
      case 'success':
        return { background: '#4CAF50', hover: '#43a047' };
      default:
        return { background: '#f44336', hover: '#d32f2f' };
    }
  };

  const buttonStyle = getButtonStyle();

  return ReactDOM.createPortal(
    <div style={{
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
      padding: '20px'
    }} onClick={onClose}>
      <div style={{
        background: 'white',
        borderRadius: '24px',
        maxWidth: '400px',
        width: '100%',
        padding: '30px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
        position: 'relative'
      }} onClick={(e) => e.stopPropagation()}>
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
            color: '#999'
          }}
        >
          &times;
        </button>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#5A0C28', marginBottom: '15px' }}>{title}</h3>
        <p style={{ color: '#374151', marginBottom: '25px', lineHeight: 1.6 }}>{message}</p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
          {!isOnline && (
            <span style={{ color: '#b91c1c', alignSelf: 'center' }}>
              Sin conexión: la acción no se ejecutará
            </span>
          )}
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
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => { e.target.style.background = '#5A0C28'; e.target.style.color = 'white'; }}
            onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#5A0C28'; }}
          >
            {cancelText}
          </button>
          <button
            onClick={() => { if (isOnline) { onConfirm(); onClose(); } }}
            disabled={!isOnline}
            style={{
              background: buttonStyle.background,
              border: 'none',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '40px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = buttonStyle.hover; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = buttonStyle.background; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}