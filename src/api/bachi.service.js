import api from "./api";
import publicApi from "./publicApi";

// 🔓 CREAR INSCRIPCIÓN BACHILLERATO (PÚBLICO - sin token)
export const crearBachillerato = async (datos) => {
  try {
    console.log("📤 POST /api/bachillerato (público):", datos);
    
    // IMPORTANTE: No enviar el campo 'usuario' para inscripciones públicas
    const datosLimpios = { ...datos };
    delete datosLimpios.usuario; // Asegurar que no se envíe
    
    console.log("📝 Datos limpios enviados:", datosLimpios);
    
    // Usar publicApi (sin token) para inscripciones públicas
    const res = await publicApi.post("/api/bachillerato", datosLimpios);
    
    console.log("✅ Inscripción bachillerato creada exitosamente:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error en crearBachillerato (público):", {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
    });
    throw error;
  }
};

// 🔐 OBTENER BACHILLERATOS (ADMIN - con token)
export const getBachilleratos = async () => {
  const token = localStorage.getItem("token");
  console.log("🔑 Token en localStorage:", token ? "✅ Presente" : "❌ NO PRESENTE");
  
  try {
    console.log("📡 GET /api/bachillerato (admin)");
    const res = await api.get("/api/bachillerato");

    if (Array.isArray(res.data)) {
      console.log(`📋 Bachilleratos obtenidos: ${res.data.length}`);
      return res.data;
    }

    if (res.data.content) {
      console.log(`📋 Bachilleratos obtenidos (paginated): ${res.data.content.length}`);
      return res.data.content;
    }

    console.log("📭 No hay bachilleratos");
    return [];
  } catch (error) {
    console.error("❌ Error en getBachilleratos (admin):", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
    });
    throw error;
  }
};

// 🔐 MARCAR COMO INSCRITO (ADMIN)
export const marcarInscrito = async (id) => {
  try {
    console.log(`🔄 PATCH /api/bachillerato/${id}/estado?estado=INSCRITO`);
    const response = await api.patch(`/api/bachillerato/${id}/estado?estado=INSCRITO`);
    console.log("✅ Estado cambiado exitosamente:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Error en marcarInscrito:", error);
    throw error;
  }
};

// 🔐 CANCELAR BACHILLERATO (ADMIN)
export const cancelarBachillerato = async (id) => {
  try {
    console.log(`🔄 PATCH /api/bachillerato/${id}/estado?estado=CANCELADO`);
    const response = await api.patch(`/api/bachillerato/${id}/estado?estado=CANCELADO`);
    console.log("✅ Estado cambiado exitosamente:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Error en cancelarBachillerato:", error);
    throw error;
  }
};