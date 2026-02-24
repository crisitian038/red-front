import api from "./api";
import publicApi from "./publicApi";

export const crearInglesInscripcion = async (datos) => {
  const res = await publicApi.post("/ingles-inscripciones", datos);
  return res.data;
};

export const listarInglesInscripciones = async () => {
  const res = await api.get("/ingles-inscripciones");
  return Array.isArray(res.data) ? res.data : [];
};

export const obtenerInglesInscripcion = async (id) => {
  const res = await api.get(`/ingles-inscripciones/${id}`);
  return res.data;
};

export const cambiarEstadoIngles = async (id, estado) => {
  await api.put(`/ingles-inscripciones/${id}/estado/${estado}`);
};

export const eliminarInglesInscripcion = async (id) => {
  await api.delete(`/ingles-inscripciones/${id}`);
};
