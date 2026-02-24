import api from "./api";
import publicApi from "./publicApi";

// Crear carrera ejecutiva (admin)
export const crearCarreraEjecutiva = async (datos) => {
  const res = await api.post("/carreras-ejecutivas", datos);
  return res.data;
};

// Obtener todas las carreras ejecutivas (admin)
export const listarCarrerasEjecutivasAdmin = async () => {
  const res = await api.get("/carreras-ejecutivas/admin");
  return Array.isArray(res.data) ? res.data : [];
};

// Obtener carreras ejecutivas activas (público)
export const listarCarrerasEjecutivasPublicas = async () => {
  const res = await publicApi.get("/carreras-ejecutivas");
  return Array.isArray(res.data) ? res.data : [];
};

// Obtener top 3 carreras ejecutivas
export const getTop3CarrerasEjecutivas = async () => {
  const res = await publicApi.get("/carreras-ejecutivas/top");
  return Array.isArray(res.data) ? res.data : [];
};

// Actualizar carrera ejecutiva (admin)
export const actualizarCarreraEjecutiva = async (id, datos) => {
  const res = await api.put(`/carreras-ejecutivas/${id}`, datos);
  return res.data;
};

// Cambiar estado de carrera ejecutiva (admin)
export const cambiarEstadoCarreraEjecutiva = async (id, activa) => {
  await api.patch(`/carreras-ejecutivas/${id}/estado?activa=${activa}`);
};

// Eliminar carrera ejecutiva (admin)
export const eliminarCarreraEjecutiva = async (id) => {
  await api.delete(`/carreras-ejecutivas/${id}`);
};
