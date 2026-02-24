import api from "./api";
import publicApi from "./publicApi";

export const crearBachillerato286Inscripcion = async (datos) => {
  const res = await publicApi.post("/bachillerato-286-inscripciones", datos);
  return res.data;
};

export const listarBachillerato286Inscripciones = async () => {
  const res = await api.get("/bachillerato-286-inscripciones");
  return Array.isArray(res.data) ? res.data : [];
};

export const obtenerBachillerato286Inscripcion = async (id) => {
  const res = await api.get(`/bachillerato-286-inscripciones/${id}`);
  return res.data;
};

export const cambiarEstadoBachillerato286 = async (id, estado) => {
  await api.put(`/bachillerato-286-inscripciones/${id}/estado/${estado}`);
};

export const eliminarBachillerato286Inscripcion = async (id) => {
  await api.delete(`/bachillerato-286-inscripciones/${id}`);
};
