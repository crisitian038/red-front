import axios from "axios";

const API_URL = "http://localhost:8081/api/chat";

export const enviarMensaje = async (mensaje) => {
  try {
    const response = await axios.post(API_URL, {
      message: mensaje,
      advanced: true
    });
    return response.data;
  } catch (error) {
    console.error("Error al enviar mensaje:", error);
    throw error;
  }
};

export const enviarFeedback = async (mensaje, feedback) => {
  try {
    const response = await axios.post(`${API_URL}/feedback`, {
      message: mensaje,
      feedback: feedback
    });
    return response.data;
  } catch (error) {
    console.error("Error al enviar feedback:", error);
    throw error;
  }
};

export const obtenerEstadisticas = async () => {
  try {
    const response = await axios.get(`${API_URL}/stats`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener estadísticas:", error);
    throw error;
  }
};