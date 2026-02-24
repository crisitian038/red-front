import api from "./api";
import publicApi from "./publicApi";

export const getInscripciones = async () => {
  try {
    const res = await api.get(`/inscripciones?page=0&size=10000`);

    if (Array.isArray(res.data)) {
      return res.data;
    }

    if (res.data.content) {
      return res.data.content;
    }

    return [];
  } catch (error) {
    console.error("❌ Error al cargar inscripciones:", error);
    throw error;
  }
};


export const crearInscripcion = async (datos) => {
  try {
    const res = await publicApi.post("/inscripciones", datos);
    return res.data;
  } catch (error) {
    console.error("❌ Error en crearInscripcion:", error);
    console.error("📊 Response Status:", error.response?.status);
    console.error("📊 Response Data:", error.response?.data);
    console.error("📊 Response Headers:", error.response?.headers);
    throw error;
  }
};

export const aprobarInscripcion = async (id) => {
  await api.put(`/inscripciones/${id}/estado/INSCRITO`);
};

export const rechazarInscripcion = async (id) => {
  await api.put(`/inscripciones/${id}/estado/CANCELADA`);
};
