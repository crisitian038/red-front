// Archivo: src/utils/imageUtils.js

/**
 * Convertir ruta de imagen local a URL completa del backend
 * @param {string} imagenPath - Ruta guardada en BD: /uploads/noticias/uuid.jpg
 * @returns {string} - URL completa: http://localhost:8080/uploads/noticias/uuid.jpg
 */
export const getImageUrl = (imagenPath) => {
  if (!imagenPath) return "";

  // Si es URL externa (http, https), dejarla tal cual
  if (imagenPath.startsWith("http://") || imagenPath.startsWith("https://")) {
    return imagenPath;
  }

  // Si es ruta local (/uploads/...), agregar baseURL del backend
  if (imagenPath.startsWith("/uploads/")) {
    return `http://localhost:8080${imagenPath}`;
  }

  // Por defecto
  return imagenPath;
};
