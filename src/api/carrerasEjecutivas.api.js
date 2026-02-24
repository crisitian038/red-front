import api from "./api";
import publicApi from "./publicApi";

export const crearCarrerasEjecutivasInscripcion = async (datos) => {
  const res = await publicApi.post("/carreras-ejecutivas-inscripciones", datos);
  return res.data;
};

export const listarCarrerasEjecutivasInscripciones = async () => {
  const res = await api.get("/carreras-ejecutivas-inscripciones");
  return Array.isArray(res.data) ? res.data : [];
};

export const obtenerCarrerasEjecutivasInscripcion = async (id) => {
  const res = await api.get(`/carreras-ejecutivas-inscripciones/${id}`);
  return res.data;
};

export const cambiarEstadoCarrerasEjecutivas = async (id, estado) => {
  await api.put(`/carreras-ejecutivas-inscripciones/${id}/estado/${estado}`);
};

export const eliminarCarrerasEjecutivasInscripcion = async (id) => {
  await api.delete(`/carreras-ejecutivas-inscripciones/${id}`);
};
