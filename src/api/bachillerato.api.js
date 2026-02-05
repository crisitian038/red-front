import axios from "axios";

const API_URL = "http://localhost:8080/api/bachillerato";

export const crearBachillerato = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const obtenerBachillerato = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const obtenerBachilleratoPorEstado = async (estado) => {
  const response = await axios.get(
    `${API_URL}?estado=${estado}`
  );
  return response.data;
};

