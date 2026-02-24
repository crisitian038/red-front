// 🧪 RED-MX/SRC/TEST-UPLOAD.JS - PRUEBA RÁPIDA DE CARGA
// Este archivo es solo para TEST - puede ser eliminado después

import api from "./api/api";

/**
 * Prueba la funcionalidad de carga de imágenes
 * Abre console (F12) para ver los logs
 */
export async function testImageUpload() {
  console.log("🧪 Iniciando prueba de carga de imágenes...");

  try {
    // 1. Crear un archivo de prueba (imagen pequeña en base64)
    const base64Image = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
    const byteCharacters = atob(base64Image);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const testFile = new File([byteArray], "test-imagen.png", { type: "image/png" });

    console.log("✅ Archivo de prueba creado:", {
      nombre: testFile.name,
      tipo: testFile.type,
      tamaño: testFile.size
    });

    // 2. Crear FormData
    const formData = new FormData();
    formData.append("titulo", "Noticia de Prueba");
    formData.append("descripcionCorta", "Esta es una noticia de prueba para verificar carga de imágenes");
    formData.append("introduccion", "Prueba de introducción");
    formData.append("contenido", "Este es el contenido completo de la noticia de prueba");
    formData.append("imagenFile", testFile);
    formData.append("publicada", true);

    console.log("✅ FormData preparado");

    // 3. Enviar al servidor
    console.log("📤 Enviando POST a /api/noticias...");
    const response = await api.post("/api/noticias", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    console.log("✅ Éxito! Respuesta del servidor:", response.data);
    console.log("   - ID:", response.data.id);
    console.log("   - Título:", response.data.titulo);
    console.log("   - Imagen:", response.data.imagen);

    alert("✅ Prueba exitosa! Verifica la consola (F12) para más detalles");
    return response.data;

  } catch (error) {
    console.error("❌ Error en la prueba:", error);
    
    if (error.response) {
      console.error("   Status:", error.response.status);
      console.error("   Datos:", error.response.data);
    } else if (error.request) {
      console.error("   No hay respuesta del servidor");
    } else {
      console.error("   Mensaje:", error.message);
    }

    alert("❌ Prueba fallida. Verifica la consola (F12) para más detalles");
    throw error;
  }
}

// 🧪 USO:
// En la consola (F12):
// import { testImageUpload } from './test-upload.js';
// await testImageUpload();
