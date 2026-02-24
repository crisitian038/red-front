import api from "./api";
import publicApi from "./publicApi";

/**
 * 🔹 Obtener contactos (SIEMPRE devuelve array)
 */
export const getContactos = async (page = 0, size = 10) => {
  try {
    const res = await api.get("/contactos", {
      params: { page, size },
    });

    // 🔥 CLAVE: devolver SOLO content
    return res.data?.content || [];

  } catch (error) {
    console.error("❌ Error en getContactos:", error.response?.data || error);
    throw error;
  }
};

/**
 * 🔹 Crear contacto
 */
export const crearContacto = async (datos) => {
  const res = await publicApi.post("/contactos", datos);
  return res.data;
};

/**
 * 🔹 Cambiar estado dinámico
 */
export const cambiarEstadoContacto = async (id, estado) => {
  const res = await api.put(`/contactos/${id}/estado/${estado}`);
  return res.data;
};

export const marcarRevisado = (id) =>
  cambiarEstadoContacto(id, "REVISADA");

export const deshabilitarContacto = (id) =>
  cambiarEstadoContacto(id, "DESHABILITADA");
