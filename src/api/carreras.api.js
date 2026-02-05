import api from "./api";
import publicApi from "./publicApi";

// Obtener TODAS las carreras (ADMIN) - ¡IMPORTANTE!
export const getCarrerasAdmin = async () => {
  try {
    console.log("📡 GET /carreras/admin - Solicitando TODAS las carreras");
    const res = await api.get("/carreras/admin");
    console.log("✅ Carreras obtenidas (admin):", res.data.length);
    
    if (Array.isArray(res.data)) {
      return res.data;
    }
    return [];
  } catch (error) {
    console.error("❌ Error en getCarrerasAdmin:", error);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 Data:", error.response?.data);
    throw error;
  }
};

// Obtener carreras ACTIVAS (PÚBLICO) - para estudiantes
export const getCarreras = async () => {
  try {
    const res = await publicApi.get("/carreras");
    if (Array.isArray(res.data)) {
      return res.data;
    }
    return [];
  } catch (error) {
    console.error("❌ Error en getCarreras:", error);
    throw error;
  }
};

// Obtener top 3 carreras (público)
export const getCarrerasTop = async () => {
  try {
    const res = await publicApi.get("/carreras/top");
    if (Array.isArray(res.data)) {
      return res.data;
    }
    return [];
  } catch (error) {
    console.error("❌ Error en getCarrerasTop:", error);
    throw error;
  }
};

// Obtener carrera por ID (público)
export const getCarreraById = async (id) => {
  try {
    const res = await publicApi.get(`/carreras/${id}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error en getCarreraById:", error);
    throw error;
  }
};

// Crear carrera (admin)
export const crearCarrera = async (datos) => {
  try {
    console.log("📤 POST /carreras - Creando carrera:", datos);
    const res = await api.post("/carreras", datos);
    console.log("✅ Carrera creada:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error en crearCarrera:", error);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 Data:", error.response?.data);
    console.error("📊 Message:", error.message);
    throw error;
  }
};

// Actualizar carrera (admin) - CON LOGS DETALLADOS
export const actualizarCarrera = async (id, datos) => {
  try {
    console.log("📤 PUT /carreras/" + id + " - Actualizando carrera");
    console.log("📊 Datos enviados:", datos);
    console.log("📍 Campo 'activa':", datos.activa);
    
    const res = await api.put(`/carreras/${id}`, datos);
    
    console.log("✅ Carrera actualizada:", res.data);
    console.log("📍 Nuevo estado 'activa':", res.data.activa);
    
    return res.data;
  } catch (error) {
    console.error("❌ Error en actualizarCarrera:", error);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 Data:", error.response?.data);
    console.error("📊 Headers:", error.response?.headers);
    throw error;
  }
};

// Eliminar carrera (admin)
export const eliminarCarrera = async (id) => {
  try {
    console.log("🗑️ DELETE /carreras/" + id);
    await api.delete(`/carreras/${id}`);
    console.log("✅ Carrera eliminada");
  } catch (error) {
    console.error("❌ Error en eliminarCarrera:", error);
    throw error;
  }
};

// Cambiar solo el estado (admin) - Opcional
export const cambiarEstadoCarrera = async (id, activa) => {
  try {
    console.log(`🔄 PATCH /carreras/${id}/estado?activa=${activa}`);
    const res = await api.patch(`/carreras/${id}/estado?activa=${activa}`);
    console.log("✅ Estado cambiado:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error en cambiarEstadoCarrera:", error);
    throw error;
  }
};